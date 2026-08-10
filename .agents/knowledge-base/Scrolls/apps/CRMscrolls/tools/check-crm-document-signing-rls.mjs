#!/usr/bin/env node

import process from "node:process";

import {
  analyzeRlsCoverage,
  consumeSkippedDirectories,
} from "../../../../../../apps/app-shell-app/platform-ops/scripts/quality/rls-policy-analysis.mjs";

const TARGET_TABLES = Object.freeze([
  "crm_documents",
  "crm_document_recipients",
  "crm_document_events",
  "crm_document_signing_sessions",
  "crm_document_signing_deliveries",
  "crm_document_signing_completions",
  "asset_records",
]);

const result = analyzeRlsCoverage({
  root: process.cwd(),
  today: "2026-08-01",
});
const skippedDirectories = consumeSkippedDirectories();
const rowsByTable = new Map(result.tenantTables.map((row) => [row.table, row]));
const findingTables = new Set(result.findings.map((row) => row.table));

const failures = [];
for (const skipped of skippedDirectories) {
  failures.push(
    `${skipped.directory}: RLS scanner skipped directory (${skipped.code})`,
  );
}
for (const table of TARGET_TABLES) {
  const row = rowsByTable.get(table);
  if (!row) {
    failures.push(`${table}: missing from authoritative tenant-table replay`);
    continue;
  }
  if (!row.rlsEnabled) {
    failures.push(`${table}: row-level security is not enabled`);
  }
  if (row.missingOperations.length > 0) {
    failures.push(
      `${table}: missing ${row.missingOperations.join(",")} policy coverage`,
    );
  }
  if (findingTables.has(table)) {
    failures.push(`${table}: present in authoritative RLS findings`);
  }
}

for (const table of TARGET_TABLES) {
  const row = rowsByTable.get(table);
  if (!row) continue;
  console.log(
    [
      table,
      `rls=${row.rlsEnabled ? "enabled" : "missing"}`,
      `missing=${row.missingOperations.join(",") || "none"}`,
      `tenant=${row.tenantColumns.join(",")}`,
      `policy=${row.policyTenantColumns.join(",")}`,
      `created=${row.createdIn}`,
      `changed=${row.lastChangedIn}`,
    ].join(" | "),
  );
}

if (failures.length > 0) {
  console.error("\nCRM document signing RLS proof failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `CRM document signing RLS proof passed for ${TARGET_TABLES.length} table(s); ` +
    `authoritative tenant tables=${result.tenantScopedTables}; ` +
    `scanned SQL files=${result.scannedSqlFiles}.`,
);
