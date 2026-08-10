# Product App Local Data Proof

Use this runbook to prove the Product app has local Postgres tables and seed rows for backend/runtime smoke work.

## Apply Product Schema

```bash
docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas < services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V113__create_product_runtime_tables.sql
```

## Apply Local Seed Rows

```bash
docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas < apps/product-app/schema_product/postgres/020_product_local_seed.sql
```

To seed rows for a specific authenticated smoke-test account, set `wa_aas.product_seed_email` in the same psql session:

```bash
{ printf "SET wa_aas.product_seed_email = 'product-proof@example.com';\n"; cat apps/product-app/schema_product/postgres/020_product_local_seed.sql; } | docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas -v ON_ERROR_STOP=1
```

## Verify Product Tables

```bash
docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas -Atqc "SELECT relname FROM pg_class WHERE relkind='r' AND relname LIKE 'product_%' ORDER BY relname;"
```

Expected core tables include:

- `product_catalogs`
- `product_skus`
- `product_inventory_nodes`
- `product_shipments`
- `product_reviews`

## Verify Core Row Counts

```bash
docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas -Atqc "SELECT 'product_catalogs=' || COUNT(*) FROM product_catalogs UNION ALL SELECT 'product_skus=' || COUNT(*) FROM product_skus UNION ALL SELECT 'product_inventory_nodes=' || COUNT(*) FROM product_inventory_nodes UNION ALL SELECT 'product_shipments=' || COUNT(*) FROM product_shipments UNION ALL SELECT 'product_reviews=' || COUNT(*) FROM product_reviews ORDER BY 1;"
```

Expected local proof output after seed apply:

```text
product_catalogs=2
product_inventory_nodes=2
product_reviews=2
product_shipments=2
product_skus=2
```

For an authenticated smoke-test account, scope the count query through that user's organization/workspace memberships.
