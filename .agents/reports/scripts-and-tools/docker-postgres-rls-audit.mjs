#!/usr/bin/env node

import crypto from "node:crypto";
import fs from "node:fs";
import net from "node:net";

const DEFAULT_CONFIG = {
  host: process.env.PGHOST ?? "127.0.0.1",
  port: Number(process.env.PGPORT ?? "5432"),
  database: process.env.PGDATABASE ?? "wa_aas",
  user: process.env.PGUSER ?? "postgres",
  password: process.env.PGPASSWORD ?? "postgres",
};

const SCOPE_COLUMNS = [
  "organization_id",
  "workspace_id",
  "user_id",
  "owner_user_id",
  "created_by_user_id",
  "actor_user_id",
];

function parseArgs(argv) {
  const config = { ...DEFAULT_CONFIG };
  for (const arg of argv.slice(2)) {
    const [name, value] = arg.split("=", 2);
    if (name === "--host") config.host = value;
    if (name === "--port") config.port = Number(value);
    if (name === "--database") config.database = value;
    if (name === "--user") config.user = value;
    if (name === "--output") config.output = value;
  }
  return config;
}

function cstring(value) {
  return Buffer.from(`${value}\0`, "utf8");
}

function int16(value) {
  const buffer = Buffer.alloc(2);
  buffer.writeInt16BE(value);
  return buffer;
}

function int32(value) {
  const buffer = Buffer.alloc(4);
  buffer.writeInt32BE(value);
  return buffer;
}

function message(type, payload = Buffer.alloc(0)) {
  return Buffer.concat([Buffer.from(type), int32(payload.length + 4), payload]);
}

function quoteIdent(value) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

function md5Hex(value) {
  return crypto.createHash("md5").update(value).digest("hex");
}

function hmac(key, value) {
  return crypto.createHmac("sha256", key).update(value).digest();
}

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest();
}

function xor(left, right) {
  return Buffer.from(left.map((byte, index) => byte ^ right[index]));
}

function parseCStringList(buffer) {
  return buffer
    .toString("utf8")
    .split("\0")
    .filter(Boolean);
}

function parseErrorFields(payload) {
  const fields = {};
  let offset = 0;
  while (offset < payload.length) {
    const code = payload[offset++];
    if (code === 0) break;
    const end = payload.indexOf(0, offset);
    const value = payload.slice(offset, end).toString("utf8");
    fields[String.fromCharCode(code)] = value;
    offset = end + 1;
  }
  return fields;
}

class PgClient {
  constructor(config) {
    this.config = config;
    this.socket = null;
    this.buffer = Buffer.alloc(0);
    this.waiters = [];
    this.scram = null;
  }

  async connect() {
    this.socket = net.createConnection({
      host: this.config.host,
      port: this.config.port,
    });
    this.socket.on("data", (chunk) => this.push(chunk));
    this.socket.on("error", (error) => this.rejectWaiters(error));
    await new Promise((resolve, reject) => {
      this.socket.once("connect", resolve);
      this.socket.once("error", reject);
    });

    this.sendStartup();
    while (true) {
      const msg = await this.readMessage();
      if (msg.type === "R") {
        await this.handleAuthentication(msg.payload);
        continue;
      }
      if (msg.type === "E") {
        const fields = parseErrorFields(msg.payload);
        throw new Error(fields.M ?? "Postgres authentication failed");
      }
      if (msg.type === "Z") return;
    }
  }

  end() {
    if (this.socket) {
      this.socket.write(message("X"));
      this.socket.end();
    }
  }

  sendStartup() {
    const params = [
      cstring("user"),
      cstring(this.config.user),
      cstring("database"),
      cstring(this.config.database),
      cstring("client_encoding"),
      cstring("UTF8"),
      Buffer.from([0]),
    ];
    const payload = Buffer.concat([int32(196608), ...params]);
    this.socket.write(Buffer.concat([int32(payload.length + 4), payload]));
  }

  async handleAuthentication(payload) {
    const code = payload.readInt32BE(0);
    if (code === 0) return;
    if (code === 3) {
      this.socket.write(message("p", cstring(this.config.password)));
      return;
    }
    if (code === 5) {
      const salt = payload.slice(4, 8);
      const inner = md5Hex(`${this.config.password}${this.config.user}`);
      const outer = md5Hex(Buffer.concat([Buffer.from(inner), salt]));
      this.socket.write(message("p", cstring(`md5${outer}`)));
      return;
    }
    if (code === 10) {
      const mechanisms = parseCStringList(payload.slice(4));
      if (!mechanisms.includes("SCRAM-SHA-256")) {
        throw new Error(`Unsupported SASL mechanisms: ${mechanisms.join(", ")}`);
      }
      const nonce = crypto.randomBytes(18).toString("base64");
      const clientFirstBare = `n=${this.config.user},r=${nonce}`;
      const clientFirst = `n,,${clientFirstBare}`;
      this.scram = { nonce, clientFirstBare };
      const mechanism = cstring("SCRAM-SHA-256");
      const response = Buffer.from(clientFirst, "utf8");
      this.socket.write(
        message("p", Buffer.concat([mechanism, int32(response.length), response])),
      );
      return;
    }
    if (code === 11) {
      this.socket.write(message("p", this.buildScramFinal(payload.slice(4))));
      return;
    }
    if (code === 12) return;
    throw new Error(`Unsupported Postgres authentication code ${code}`);
  }

  buildScramFinal(serverFirstPayload) {
    const serverFirst = serverFirstPayload.toString("utf8");
    const parts = Object.fromEntries(
      serverFirst.split(",").map((part) => [part.slice(0, 1), part.slice(2)]),
    );
    if (!parts.r?.startsWith(this.scram.nonce)) {
      throw new Error("SCRAM server nonce did not extend client nonce");
    }
    const salt = Buffer.from(parts.s, "base64");
    const iterations = Number(parts.i);
    const saltedPassword = crypto.pbkdf2Sync(
      this.config.password,
      salt,
      iterations,
      32,
      "sha256",
    );
    const clientKey = hmac(saltedPassword, "Client Key");
    const storedKey = sha256(clientKey);
    const clientFinalWithoutProof = `c=biws,r=${parts.r}`;
    const authMessage = `${this.scram.clientFirstBare},${serverFirst},${clientFinalWithoutProof}`;
    const clientSignature = hmac(storedKey, authMessage);
    const clientProof = xor(clientKey, clientSignature).toString("base64");
    return Buffer.from(`${clientFinalWithoutProof},p=${clientProof}`, "utf8");
  }

  async query(sql) {
    this.socket.write(message("Q", cstring(sql)));
    let fields = [];
    const rows = [];
    while (true) {
      const msg = await this.readMessage();
      if (msg.type === "T") {
        fields = this.parseRowDescription(msg.payload);
        continue;
      }
      if (msg.type === "D") {
        rows.push(this.parseDataRow(msg.payload, fields));
        continue;
      }
      if (msg.type === "E") {
        const errorFields = parseErrorFields(msg.payload);
        throw new Error(errorFields.M ?? "Postgres query failed");
      }
      if (msg.type === "Z") return rows;
    }
  }

  parseRowDescription(payload) {
    const count = payload.readInt16BE(0);
    const fields = [];
    let offset = 2;
    for (let index = 0; index < count; index += 1) {
      const end = payload.indexOf(0, offset);
      const name = payload.slice(offset, end).toString("utf8");
      offset = end + 19;
      fields.push(name);
    }
    return fields;
  }

  parseDataRow(payload, fields) {
    const count = payload.readInt16BE(0);
    const row = {};
    let offset = 2;
    for (let index = 0; index < count; index += 1) {
      const length = payload.readInt32BE(offset);
      offset += 4;
      if (length === -1) {
        row[fields[index]] = null;
        continue;
      }
      row[fields[index]] = payload.slice(offset, offset + length).toString("utf8");
      offset += length;
    }
    return row;
  }

  push(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    this.resolveWaiters();
  }

  rejectWaiters(error) {
    for (const waiter of this.waiters.splice(0)) {
      waiter.reject(error);
    }
  }

  resolveWaiters() {
    for (let index = 0; index < this.waiters.length; index += 1) {
      const waiter = this.waiters[index];
      if (this.buffer.length < waiter.length) continue;
      const chunk = this.buffer.slice(0, waiter.length);
      this.buffer = this.buffer.slice(waiter.length);
      this.waiters.splice(index, 1);
      waiter.resolve(chunk);
      index -= 1;
    }
  }

  readBytes(length) {
    if (this.buffer.length >= length) {
      const chunk = this.buffer.slice(0, length);
      this.buffer = this.buffer.slice(length);
      return Promise.resolve(chunk);
    }
    return new Promise((resolve, reject) => {
      this.waiters.push({ length, resolve, reject });
    });
  }

  async readMessage() {
    const type = (await this.readBytes(1)).toString("utf8");
    const length = (await this.readBytes(4)).readInt32BE(0);
    const payload = await this.readBytes(length - 4);
    return { type, payload };
  }
}

async function optionalQuery(client, sql) {
  try {
    return await client.query(sql);
  } catch (error) {
    return { error: error.message };
  }
}

async function countRows(client, table) {
  const qualified = `${quoteIdent(table.schema)}.${quoteIdent(table.table)}`;
  const columns = table.scope_columns ? table.scope_columns.split(",") : [];
  const pieces = ["COUNT(*)::text AS row_count"];
  if (columns.includes("organization_id")) {
    pieces.push("COUNT(*) FILTER (WHERE organization_id IS NULL)::text AS null_organization_id");
  }
  if (columns.includes("workspace_id")) {
    pieces.push("COUNT(*) FILTER (WHERE workspace_id IS NULL)::text AS null_workspace_id");
  }
  const [row] = await client.query(`SELECT ${pieces.join(", ")} FROM ${qualified}`);
  return {
    ...table,
    row_count: Number(row.row_count),
    null_organization_id: Number(row.null_organization_id ?? 0),
    null_workspace_id: Number(row.null_workspace_id ?? 0),
  };
}

async function main() {
  const config = parseArgs(process.argv);
  const client = new PgClient(config);
  await client.connect();
  try {
    const [session] = await client.query(`
      SELECT
        current_database() AS database,
        current_user AS current_user,
        (
          SELECT rolbypassrls::text
          FROM pg_roles
          WHERE rolname = current_user
        ) AS current_user_bypassrls
    `);
    const tables = await client.query(`
      SELECT
        n.nspname AS schema,
        c.relname AS table,
        pg_get_userbyid(c.relowner) AS owner,
        c.relrowsecurity::text AS rls_enabled,
        c.relforcerowsecurity::text AS rls_forced,
        COALESCE(policy_counts.policy_count, 0)::text AS policy_count,
        COALESCE(scope_columns.scope_columns, '') AS scope_columns
      FROM pg_class c
      JOIN pg_namespace n ON n.oid = c.relnamespace
      LEFT JOIN (
        SELECT polrelid, COUNT(*) AS policy_count
        FROM pg_policy
        GROUP BY polrelid
      ) policy_counts ON policy_counts.polrelid = c.oid
      LEFT JOIN (
        SELECT
          table_schema,
          table_name,
          string_agg(column_name, ',' ORDER BY ordinal_position) AS scope_columns
        FROM information_schema.columns
        WHERE column_name = ANY (ARRAY[${SCOPE_COLUMNS.map((column) => `'${column}'`).join(", ")}])
        GROUP BY table_schema, table_name
      ) scope_columns
        ON scope_columns.table_schema = n.nspname
       AND scope_columns.table_name = c.relname
      WHERE c.relkind = 'r'
        AND n.nspname NOT IN ('pg_catalog', 'information_schema')
        AND n.nspname NOT LIKE 'pg_toast%'
      ORDER BY n.nspname, c.relname
    `);
    const tableCounts = [];
    for (const table of tables) {
      tableCounts.push(await countRows(client, table));
    }
    const policies = await client.query(`
      SELECT
        n.nspname AS schema,
        c.relname AS table,
        p.polname AS policy,
        CASE p.polcmd
          WHEN '*' THEN 'all'
          WHEN 'r' THEN 'select'
          WHEN 'a' THEN 'insert'
          WHEN 'w' THEN 'update'
          WHEN 'd' THEN 'delete'
          ELSE p.polcmd::text
        END AS command,
        COALESCE(pg_get_expr(p.polqual, p.polrelid), '') AS using_expr,
        COALESCE(pg_get_expr(p.polwithcheck, p.polrelid), '') AS with_check_expr
      FROM pg_policy p
      JOIN pg_class c ON c.oid = p.polrelid
      JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname NOT IN ('pg_catalog', 'information_schema')
      ORDER BY n.nspname, c.relname, p.polname
    `);
    const migrations = await optionalQuery(client, `
      SELECT version, description, success::text, installed_on::text
      FROM flyway_schema_history
      ORDER BY installed_rank DESC
      LIMIT 12
    `);

    const tenantTables = tableCounts.filter((table) => table.scope_columns);
    const tenantTablesWithRows = tenantTables.filter((table) => table.row_count > 0);
    const allMissingRls = tableCounts.filter((table) => table.rls_enabled !== "true");
    const allRowBearingMissingRls = allMissingRls.filter((table) => table.row_count > 0);
    const missingRls = tenantTables.filter((table) => table.rls_enabled !== "true");
    const withRowsMissingRls = missingRls.filter((table) => table.row_count > 0);
    const rlsWithoutPolicy = tenantTables.filter(
      (table) => table.rls_enabled === "true" && Number(table.policy_count) === 0,
    );
    const nullOrganizationRows = tenantTables.filter(
      (table) => table.scope_columns.split(",").includes("organization_id") && table.null_organization_id > 0,
    );

    const result = {
      config: {
        host: config.host,
        port: config.port,
        database: config.database,
        user: config.user,
      },
      session,
      summary: {
        totalTables: tableCounts.length,
        tenantScopedTables: tenantTables.length,
        tenantScopedTablesWithRows: tenantTablesWithRows.length,
        tenantScopedTablesMissingRls: missingRls.length,
        tenantScopedTablesWithRowsMissingRls: withRowsMissingRls.length,
        tenantScopedTablesWithRlsAndNoPolicy: rlsWithoutPolicy.length,
        tenantScopedTablesWithNullOrganizationRows: nullOrganizationRows.length,
        tablesMissingRls: allMissingRls.length,
        rowBearingTablesMissingRls: allRowBearingMissingRls.length,
        totalTenantRows: tenantTables.reduce((sum, table) => sum + table.row_count, 0),
      },
      findings: {
        allMissingRls,
        allRowBearingMissingRls,
        missingRls,
        withRowsMissingRls,
        rlsWithoutPolicy,
        nullOrganizationRows,
      },
      latestMigrations: migrations,
      policies,
      tables: tableCounts,
    };
    const json = JSON.stringify(result, null, 2);
    if (config.output) {
      fs.writeFileSync(config.output, `${json}\n`);
      console.log(JSON.stringify({
        output: config.output,
        session,
        summary: result.summary,
        latestMigration: Array.isArray(migrations) ? migrations[0] ?? null : migrations,
      }, null, 2));
    } else {
      console.log(json);
    }
  } finally {
    client.end();
  }
}

main().catch((error) => {
  console.error(error.stack ?? error.message);
  process.exit(1);
});
