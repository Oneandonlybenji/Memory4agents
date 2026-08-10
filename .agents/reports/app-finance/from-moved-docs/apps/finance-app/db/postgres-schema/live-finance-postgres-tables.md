# Live Finance Postgres Table Catalog

Generated: 2026-04-27T19:40:35Z

Source: local Docker Postgres container `wa-aas-postgres`, database `wa_aas_db`.

Scope: finance-related Postgres tables from `public.finance_*` plus the local `finance_airtable_raw` schema.

## finance_airtable_raw.account_payables

- Columns: 20

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `name` | `text` | yes |  |
| 5 | `reporting` | `text` | yes |  |
| 6 | `entity` | `jsonb` | yes |  |
| 7 | `ledger` | `jsonb` | yes |  |
| 8 | `bank_accounts` | `jsonb` | yes |  |
| 9 | `cards` | `jsonb` | yes |  |
| 10 | `payment_processors` | `jsonb` | yes |  |
| 11 | `expense_source` | `jsonb` | yes |  |
| 12 | `expense_log` | `jsonb` | yes |  |
| 13 | `done` | `boolean` | yes |  |
| 14 | `done_2` | `boolean` | yes |  |
| 15 | `done_3` | `boolean` | yes |  |
| 16 | `done_4` | `boolean` | yes |  |
| 17 | `done_5` | `boolean` | yes |  |
| 18 | `done_6` | `boolean` | yes |  |
| 19 | `done_7` | `boolean` | yes |  |
| 20 | `linked_fields` | `boolean` | yes |  |

## finance_airtable_raw.account_recivables

- Columns: 19

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `name` | `text` | yes |  |
| 5 | `reporting` | `text` | yes |  |
| 6 | `entity` | `jsonb` | yes |  |
| 7 | `ledger` | `jsonb` | yes |  |
| 8 | `bank_accounts` | `jsonb` | yes |  |
| 9 | `cards` | `jsonb` | yes |  |
| 10 | `payment_processors` | `jsonb` | yes |  |
| 11 | `income_source` | `jsonb` | yes |  |
| 12 | `done` | `boolean` | yes |  |
| 13 | `done_2` | `boolean` | yes |  |
| 14 | `done_3` | `boolean` | yes |  |
| 15 | `done_4` | `boolean` | yes |  |
| 16 | `done_5` | `boolean` | yes |  |
| 17 | `done_6` | `boolean` | yes |  |
| 18 | `done_7` | `boolean` | yes |  |
| 19 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.bank_accounts

- Columns: 50

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `bank_account_id` | `text` | yes |  |
| 5 | `account_type` | `text` | yes |  |
| 6 | `current_balence` | `numeric` | yes |  |
| 7 | `status` | `text` | yes |  |
| 8 | `payment_processer` | `text` | yes |  |
| 9 | `account_number` | `text` | yes |  |
| 10 | `routing_number` | `text` | yes |  |
| 11 | `branch_location` | `text` | yes |  |
| 12 | `account_nickname` | `text` | yes |  |
| 13 | `min_balanace_required` | `numeric` | yes |  |
| 14 | `intrest_rate` | `numeric` | yes |  |
| 15 | `monthly_fee` | `numeric` | yes |  |
| 16 | `date_opened` | `date` | yes |  |
| 17 | `primary_account_holder` | `text` | yes |  |
| 18 | `joint_account_holder` | `text` | yes |  |
| 19 | `online_bank_enabled` | `text` | yes |  |
| 20 | `mobile_app_access` | `text` | yes |  |
| 21 | `last_reconciled_date` | `date` | yes |  |
| 22 | `opening_balance` | `numeric` | yes |  |
| 23 | `view_standard_fields` | `boolean` | yes |  |
| 24 | `view_date_fields` | `boolean` | yes |  |
| 25 | `view_kpi_fields` | `boolean` | yes |  |
| 26 | `view_formula_fields` | `boolean` | yes |  |
| 27 | `view_agentic_fields` | `boolean` | yes |  |
| 28 | `view_id_fields` | `boolean` | yes |  |
| 29 | `view_linked_fields` | `boolean` | yes |  |
| 30 | `reporting` | `text` | yes |  |
| 31 | `entity` | `jsonb` | yes |  |
| 32 | `ledger` | `jsonb` | yes |  |
| 33 | `cards_2` | `jsonb` | yes |  |
| 34 | `payment_processors` | `jsonb` | yes |  |
| 35 | `income_source` | `jsonb` | yes |  |
| 36 | `expense_source` | `jsonb` | yes |  |
| 37 | `income_log` | `jsonb` | yes |  |
| 38 | `expense_log` | `jsonb` | yes |  |
| 39 | `payment_issues` | `jsonb` | yes |  |
| 40 | `commissons` | `jsonb` | yes |  |
| 41 | `account_payables` | `jsonb` | yes |  |
| 42 | `account_recivables` | `jsonb` | yes |  |
| 43 | `done` | `boolean` | yes |  |
| 44 | `done_2` | `boolean` | yes |  |
| 45 | `done_3` | `boolean` | yes |  |
| 46 | `done_4` | `boolean` | yes |  |
| 47 | `done_5` | `boolean` | yes |  |
| 48 | `done_6` | `boolean` | yes |  |
| 49 | `done_7` | `boolean` | yes |  |
| 50 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.base_fields

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `table_id` | `text` | no |  |
| 2 | `field_id` | `text` | no |  |
| 3 | `field_name` | `text` | no |  |
| 4 | `field_name_slug` | `text` | no |  |
| 5 | `pg_column_name` | `text` | no |  |
| 6 | `field_order` | `integer` | no |  |
| 7 | `field_type` | `text` | no |  |
| 8 | `pg_type` | `text` | no |  |
| 9 | `options` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |

## finance_airtable_raw.base_tables

- Columns: 8

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `table_id` | `text` | no |  |
| 2 | `table_name` | `text` | no |  |
| 3 | `table_name_slug` | `text` | no |  |
| 4 | `pg_table_name` | `text` | no |  |
| 5 | `primary_field_id` | `text` | yes |  |
| 6 | `total_field_count` | `integer` | no |  |
| 7 | `total_record_count` | `integer` | no |  |
| 8 | `created_at` | `timestamp with time zone` | no | `now()` |

## finance_airtable_raw.cards

- Columns: 44

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `card_id` | `text` | yes |  |
| 5 | `type` | `text` | yes |  |
| 6 | `credit_limit` | `numeric` | yes |  |
| 7 | `card_balence` | `numeric` | yes |  |
| 8 | `last_update_date` | `date` | yes |  |
| 9 | `credit_reporting_date` | `date` | yes |  |
| 10 | `payment_due_date` | `date` | yes |  |
| 11 | `min_ammount` | `numeric` | yes |  |
| 12 | `name_on_card` | `text` | yes |  |
| 13 | `card_numbers` | `text` | yes |  |
| 14 | `billing_address` | `text` | yes |  |
| 15 | `expiration_date` | `text` | yes |  |
| 16 | `cvv` | `text` | yes |  |
| 17 | `view_standard_fields` | `boolean` | yes |  |
| 18 | `view_date_fields` | `boolean` | yes |  |
| 19 | `view_kpi_fields` | `boolean` | yes |  |
| 20 | `view_formula_fields` | `boolean` | yes |  |
| 21 | `view_agentic_fields` | `boolean` | yes |  |
| 22 | `view_id_fields` | `boolean` | yes |  |
| 23 | `view_linked_fields` | `boolean` | yes |  |
| 24 | `reporting` | `text` | yes |  |
| 25 | `entity` | `jsonb` | yes |  |
| 26 | `ledger` | `jsonb` | yes |  |
| 27 | `bank_accounts` | `jsonb` | yes |  |
| 28 | `payment_processors` | `jsonb` | yes |  |
| 29 | `income_source` | `jsonb` | yes |  |
| 30 | `expense_source` | `jsonb` | yes |  |
| 31 | `income_log` | `jsonb` | yes |  |
| 32 | `expense_log` | `jsonb` | yes |  |
| 33 | `payment_issues` | `jsonb` | yes |  |
| 34 | `commissons` | `jsonb` | yes |  |
| 35 | `account_payables` | `jsonb` | yes |  |
| 36 | `account_recivables` | `jsonb` | yes |  |
| 37 | `done` | `boolean` | yes |  |
| 38 | `done_2` | `boolean` | yes |  |
| 39 | `done_3` | `boolean` | yes |  |
| 40 | `done_4` | `boolean` | yes |  |
| 41 | `done_5` | `boolean` | yes |  |
| 42 | `done_6` | `boolean` | yes |  |
| 43 | `done_7` | `boolean` | yes |  |
| 44 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.commissons

- Columns: 53

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `name` | `text` | yes |  |
| 5 | `date` | `date` | yes |  |
| 6 | `week` | `numeric` | yes |  |
| 7 | `month` | `text` | yes |  |
| 8 | `closer` | `text` | yes |  |
| 9 | `role` | `text` | yes |  |
| 10 | `program` | `text` | yes |  |
| 11 | `product` | `text` | yes |  |
| 12 | `client_name` | `text` | yes |  |
| 13 | `email` | `text` | yes |  |
| 14 | `phone_number` | `text` | yes |  |
| 15 | `billing_address` | `text` | yes |  |
| 16 | `cash_collected` | `text` | yes |  |
| 17 | `payment_type` | `text` | yes |  |
| 18 | `payment_option` | `text` | yes |  |
| 19 | `payment_terms` | `text` | yes |  |
| 20 | `lead_source` | `text` | yes |  |
| 21 | `notes_comments` | `text` | yes |  |
| 22 | `revenue_generated` | `text` | yes |  |
| 23 | `setter` | `text` | yes |  |
| 24 | `commissions_closers` | `text` | yes |  |
| 25 | `commissions_setters` | `text` | yes |  |
| 26 | `payroll_month` | `text` | yes |  |
| 27 | `new_customer_sales` | `text` | yes |  |
| 28 | `webinar_sales` | `text` | yes |  |
| 29 | `total_sales` | `text` | yes |  |
| 30 | `existing_customer_sales` | `text` | yes |  |
| 31 | `cash_collected_2` | `text` | yes |  |
| 32 | `description` | `text` | yes |  |
| 33 | `payment_method` | `text` | yes |  |
| 34 | `remarks` | `text` | yes |  |
| 35 | `bonus_incentives` | `text` | yes |  |
| 36 | `payment_links` | `text` | yes |  |
| 37 | `invocies_and_estimates` | `text` | yes |  |
| 38 | `reporting` | `text` | yes |  |
| 39 | `entity` | `jsonb` | yes |  |
| 40 | `ledger` | `jsonb` | yes |  |
| 41 | `bank_accounts` | `jsonb` | yes |  |
| 42 | `cards` | `jsonb` | yes |  |
| 43 | `payment_processors` | `jsonb` | yes |  |
| 44 | `expense_source` | `jsonb` | yes |  |
| 45 | `expense_log` | `jsonb` | yes |  |
| 46 | `done` | `boolean` | yes |  |
| 47 | `done_2` | `boolean` | yes |  |
| 48 | `done_3` | `boolean` | yes |  |
| 49 | `done_4` | `boolean` | yes |  |
| 50 | `done_5` | `boolean` | yes |  |
| 51 | `done_6` | `boolean` | yes |  |
| 52 | `done_7` | `boolean` | yes |  |
| 53 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.entity

- Columns: 25

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `name` | `text` | yes |  |
| 5 | `reporting` | `text` | yes |  |
| 6 | `ledger` | `jsonb` | yes |  |
| 7 | `bank_accounts` | `jsonb` | yes |  |
| 8 | `cards` | `jsonb` | yes |  |
| 9 | `payment_processors` | `jsonb` | yes |  |
| 10 | `income_source` | `jsonb` | yes |  |
| 11 | `expense_source` | `jsonb` | yes |  |
| 12 | `income_log` | `jsonb` | yes |  |
| 13 | `expense_log` | `jsonb` | yes |  |
| 14 | `payment_issues` | `jsonb` | yes |  |
| 15 | `commissons` | `jsonb` | yes |  |
| 16 | `account_payables` | `jsonb` | yes |  |
| 17 | `account_recivables` | `jsonb` | yes |  |
| 18 | `done` | `boolean` | yes |  |
| 19 | `done_2` | `boolean` | yes |  |
| 20 | `done_3` | `boolean` | yes |  |
| 21 | `done_4` | `boolean` | yes |  |
| 22 | `done_5` | `boolean` | yes |  |
| 23 | `done_6` | `boolean` | yes |  |
| 24 | `done_7` | `boolean` | yes |  |
| 25 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.expense_log

- Columns: 43

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `expenses` | `text` | yes |  |
| 5 | `cards` | `text` | yes |  |
| 6 | `biz_personal` | `text` | yes |  |
| 7 | `transcation_time` | `text` | yes |  |
| 8 | `amount` | `text` | yes |  |
| 9 | `expense_type` | `text` | yes |  |
| 10 | `expense_status` | `text` | yes |  |
| 11 | `expense_type_s` | `text` | yes |  |
| 12 | `date` | `text` | yes |  |
| 13 | `what_s_your_name` | `text` | yes |  |
| 14 | `expense_name` | `text` | yes |  |
| 15 | `paid_by` | `text` | yes |  |
| 16 | `additional_notes` | `text` | yes |  |
| 17 | `upload_receipt_here` | `text` | yes |  |
| 18 | `approved_status` | `text` | yes |  |
| 19 | `bank_accounts` | `jsonb` | yes |  |
| 20 | `view_standard_fields` | `boolean` | yes |  |
| 21 | `view_date_fields` | `boolean` | yes |  |
| 22 | `view_kpi_fields` | `boolean` | yes |  |
| 23 | `view_formula_fields` | `boolean` | yes |  |
| 24 | `view_agentic_fields` | `boolean` | yes |  |
| 25 | `view_id_fields` | `boolean` | yes |  |
| 26 | `view_linked_fields` | `boolean` | yes |  |
| 27 | `reporting` | `text` | yes |  |
| 28 | `entity` | `jsonb` | yes |  |
| 29 | `ledger` | `jsonb` | yes |  |
| 30 | `cards_2` | `jsonb` | yes |  |
| 31 | `payment_processors` | `jsonb` | yes |  |
| 32 | `expense_source` | `jsonb` | yes |  |
| 33 | `payment_issues` | `jsonb` | yes |  |
| 34 | `commissons` | `jsonb` | yes |  |
| 35 | `account_payables` | `jsonb` | yes |  |
| 36 | `done` | `boolean` | yes |  |
| 37 | `done_2` | `boolean` | yes |  |
| 38 | `done_3` | `boolean` | yes |  |
| 39 | `done_4` | `boolean` | yes |  |
| 40 | `done_5` | `boolean` | yes |  |
| 41 | `done_6` | `boolean` | yes |  |
| 42 | `done_7` | `boolean` | yes |  |
| 43 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.expense_source

- Columns: 29

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `expense_source` | `text` | yes |  |
| 5 | `cost` | `text` | yes |  |
| 6 | `receipt` | `text` | yes |  |
| 7 | `expense_type` | `text` | yes |  |
| 8 | `hardware_type` | `text` | yes |  |
| 9 | `hardware_status` | `text` | yes |  |
| 10 | `buy_date` | `text` | yes |  |
| 11 | `cost_type` | `text` | yes |  |
| 12 | `view_standard_fields` | `boolean` | yes |  |
| 13 | `view_date_fields` | `boolean` | yes |  |
| 14 | `view_kpi_fields` | `boolean` | yes |  |
| 15 | `view_formula_fields` | `boolean` | yes |  |
| 16 | `view_agentic_fields` | `boolean` | yes |  |
| 17 | `view_id_fields` | `boolean` | yes |  |
| 18 | `view_linked_fields` | `boolean` | yes |  |
| 19 | `reporting` | `text` | yes |  |
| 20 | `entity` | `jsonb` | yes |  |
| 21 | `entity_2` | `text` | yes |  |
| 22 | `ledger` | `jsonb` | yes |  |
| 23 | `bank_accounts` | `jsonb` | yes |  |
| 24 | `cards` | `jsonb` | yes |  |
| 25 | `payment_processors` | `jsonb` | yes |  |
| 26 | `expense_log` | `jsonb` | yes |  |
| 27 | `payment_issues` | `jsonb` | yes |  |
| 28 | `commissons` | `jsonb` | yes |  |
| 29 | `account_payables` | `jsonb` | yes |  |

## finance_airtable_raw.income_log

- Columns: 58

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `income_id` | `text` | yes |  |
| 5 | `transcation_date` | `date` | yes |  |
| 6 | `income_source` | `text` | yes |  |
| 7 | `payment_processer` | `text` | yes |  |
| 8 | `bank_accounts` | `text` | yes |  |
| 9 | `amount` | `numeric` | yes |  |
| 10 | `payment_type` | `text` | yes |  |
| 11 | `product_type` | `text` | yes |  |
| 12 | `product` | `text` | yes |  |
| 13 | `date` | `text` | yes |  |
| 14 | `week` | `text` | yes |  |
| 15 | `month` | `text` | yes |  |
| 16 | `role` | `text` | yes |  |
| 17 | `cash_collected` | `text` | yes |  |
| 18 | `revenue_generated` | `text` | yes |  |
| 19 | `business_name` | `text` | yes |  |
| 20 | `client_name` | `text` | yes |  |
| 21 | `phone_number` | `text` | yes |  |
| 22 | `email` | `text` | yes |  |
| 23 | `notes_comments` | `text` | yes |  |
| 24 | `sales_type` | `text` | yes |  |
| 25 | `payment_types` | `text` | yes |  |
| 26 | `payment_option` | `text` | yes |  |
| 27 | `payment_terms` | `text` | yes |  |
| 28 | `billing_address` | `text` | yes |  |
| 29 | `bank_name` | `text` | yes |  |
| 30 | `transaction_number` | `text` | yes |  |
| 31 | `file_attachments` | `text` | yes |  |
| 32 | `payroll_month` | `text` | yes |  |
| 33 | `setter` | `text` | yes |  |
| 34 | `commissions_setters` | `text` | yes |  |
| 35 | `closer` | `text` | yes |  |
| 36 | `commissions_closers` | `text` | yes |  |
| 37 | `bank_accounts_2` | `jsonb` | yes |  |
| 38 | `view_standard_fields` | `boolean` | yes |  |
| 39 | `view_date_fields` | `boolean` | yes |  |
| 40 | `view_kpi_fields` | `boolean` | yes |  |
| 41 | `view_formula_fields` | `boolean` | yes |  |
| 42 | `view_agentic_fields` | `boolean` | yes |  |
| 43 | `view_id_fields` | `boolean` | yes |  |
| 44 | `view_linked_fields` | `boolean` | yes |  |
| 45 | `reporting` | `text` | yes |  |
| 46 | `entity` | `jsonb` | yes |  |
| 47 | `ledger` | `jsonb` | yes |  |
| 48 | `cards` | `jsonb` | yes |  |
| 49 | `payment_processors` | `jsonb` | yes |  |
| 50 | `income_source_2` | `jsonb` | yes |  |
| 51 | `done` | `boolean` | yes |  |
| 52 | `done_2` | `boolean` | yes |  |
| 53 | `done_3` | `boolean` | yes |  |
| 54 | `done_4` | `boolean` | yes |  |
| 55 | `done_5` | `boolean` | yes |  |
| 56 | `done_6` | `boolean` | yes |  |
| 57 | `done_7` | `boolean` | yes |  |
| 58 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.income_source

- Columns: 27

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `income_source_id` | `text` | yes |  |
| 5 | `view_standard_fields` | `boolean` | yes |  |
| 6 | `view_date_fields` | `boolean` | yes |  |
| 7 | `view_kpi_fields` | `boolean` | yes |  |
| 8 | `view_formula_fields` | `boolean` | yes |  |
| 9 | `view_agentic_fields` | `boolean` | yes |  |
| 10 | `view_id_fields` | `boolean` | yes |  |
| 11 | `view_linked_fields` | `boolean` | yes |  |
| 12 | `reporting` | `text` | yes |  |
| 13 | `entity` | `jsonb` | yes |  |
| 14 | `ledger` | `jsonb` | yes |  |
| 15 | `bank_accounts` | `jsonb` | yes |  |
| 16 | `cards` | `jsonb` | yes |  |
| 17 | `payment_processors` | `jsonb` | yes |  |
| 18 | `income_log` | `jsonb` | yes |  |
| 19 | `account_recivables` | `jsonb` | yes |  |
| 20 | `done` | `boolean` | yes |  |
| 21 | `done_2` | `boolean` | yes |  |
| 22 | `done_3` | `boolean` | yes |  |
| 23 | `done_4` | `boolean` | yes |  |
| 24 | `done_5` | `boolean` | yes |  |
| 25 | `done_6` | `boolean` | yes |  |
| 26 | `done_7` | `boolean` | yes |  |
| 27 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.ledger

- Columns: 25

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `name` | `text` | yes |  |
| 5 | `reporting` | `text` | yes |  |
| 6 | `entity` | `jsonb` | yes |  |
| 7 | `bank_accounts` | `jsonb` | yes |  |
| 8 | `cards` | `jsonb` | yes |  |
| 9 | `payment_processors` | `jsonb` | yes |  |
| 10 | `income_source` | `jsonb` | yes |  |
| 11 | `expense_source` | `jsonb` | yes |  |
| 12 | `income_log` | `jsonb` | yes |  |
| 13 | `expense_log` | `jsonb` | yes |  |
| 14 | `payment_issues` | `jsonb` | yes |  |
| 15 | `commissons` | `jsonb` | yes |  |
| 16 | `account_payables` | `jsonb` | yes |  |
| 17 | `account_recivables` | `jsonb` | yes |  |
| 18 | `done` | `boolean` | yes |  |
| 19 | `done_2` | `boolean` | yes |  |
| 20 | `done_3` | `boolean` | yes |  |
| 21 | `done_4` | `boolean` | yes |  |
| 22 | `done_5` | `boolean` | yes |  |
| 23 | `done_6` | `boolean` | yes |  |
| 24 | `done_7` | `boolean` | yes |  |
| 25 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.payment_issues

- Columns: 43

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `name` | `text` | yes |  |
| 5 | `date` | `text` | yes |  |
| 6 | `issue_status` | `text` | yes |  |
| 7 | `issue_type` | `text` | yes |  |
| 8 | `link` | `text` | yes |  |
| 9 | `first_name` | `text` | yes |  |
| 10 | `last_name` | `text` | yes |  |
| 11 | `email_address` | `text` | yes |  |
| 12 | `phone_number` | `text` | yes |  |
| 13 | `product_name` | `text` | yes |  |
| 14 | `amount` | `text` | yes |  |
| 15 | `payment_processer` | `text` | yes |  |
| 16 | `timestamp` | `text` | yes |  |
| 17 | `utm_term` | `text` | yes |  |
| 18 | `utm_campaign` | `text` | yes |  |
| 19 | `utm_medium` | `text` | yes |  |
| 20 | `utm_content` | `text` | yes |  |
| 21 | `traffic_type` | `text` | yes |  |
| 22 | `lead_source` | `text` | yes |  |
| 23 | `utm_source` | `text` | yes |  |
| 24 | `funnel_id` | `text` | yes |  |
| 25 | `step_id` | `text` | yes |  |
| 26 | `payment_links` | `text` | yes |  |
| 27 | `invocies_and_estimates` | `text` | yes |  |
| 28 | `reporting` | `text` | yes |  |
| 29 | `entity` | `jsonb` | yes |  |
| 30 | `ledger` | `jsonb` | yes |  |
| 31 | `bank_accounts` | `jsonb` | yes |  |
| 32 | `cards` | `jsonb` | yes |  |
| 33 | `payment_processors` | `jsonb` | yes |  |
| 34 | `expense_source` | `jsonb` | yes |  |
| 35 | `expense_log` | `jsonb` | yes |  |
| 36 | `done` | `boolean` | yes |  |
| 37 | `done_2` | `boolean` | yes |  |
| 38 | `done_3` | `boolean` | yes |  |
| 39 | `done_4` | `boolean` | yes |  |
| 40 | `done_5` | `boolean` | yes |  |
| 41 | `done_6` | `boolean` | yes |  |
| 42 | `done_7` | `boolean` | yes |  |
| 43 | `done_8` | `boolean` | yes |  |

## finance_airtable_raw.payment_processors

- Columns: 32

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `name` | `text` | yes |  |
| 5 | `view_standard_fields` | `boolean` | yes |  |
| 6 | `view_date_fields` | `boolean` | yes |  |
| 7 | `view_kpi_fields` | `boolean` | yes |  |
| 8 | `view_formula_fields` | `boolean` | yes |  |
| 9 | `view_agentic_fields` | `boolean` | yes |  |
| 10 | `view_id_fields` | `boolean` | yes |  |
| 11 | `view_linked_fields` | `boolean` | yes |  |
| 12 | `reporting` | `text` | yes |  |
| 13 | `entity` | `jsonb` | yes |  |
| 14 | `ledger` | `jsonb` | yes |  |
| 15 | `bank_accounts` | `jsonb` | yes |  |
| 16 | `cards` | `jsonb` | yes |  |
| 17 | `income_source` | `jsonb` | yes |  |
| 18 | `expense_source` | `jsonb` | yes |  |
| 19 | `income_log` | `jsonb` | yes |  |
| 20 | `expense_log` | `jsonb` | yes |  |
| 21 | `payment_issues` | `jsonb` | yes |  |
| 22 | `commissons` | `jsonb` | yes |  |
| 23 | `account_payables` | `jsonb` | yes |  |
| 24 | `account_recivables` | `jsonb` | yes |  |
| 25 | `done` | `boolean` | yes |  |
| 26 | `done_2` | `boolean` | yes |  |
| 27 | `done_3` | `boolean` | yes |  |
| 28 | `done_4` | `boolean` | yes |  |
| 29 | `done_5` | `boolean` | yes |  |
| 30 | `done_6` | `boolean` | yes |  |
| 31 | `done_7` | `boolean` | yes |  |
| 32 | `done_8` | `boolean` | yes |  |

## public.finance_alerts

- Columns: 9

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `snapshot_id` | `uuid` | no |  |
| 3 | `alert_key` | `character varying(128)` | no |  |
| 4 | `severity` | `character varying(16)` | no |  |
| 5 | `message` | `text` | no |  |
| 6 | `event_at` | `timestamp with time zone` | no |  |
| 7 | `sort_order` | `integer` | no | `0` |
| 8 | `created_at` | `timestamp with time zone` | no | `now()` |
| 9 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_bank_accounts

- Columns: 14

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `snapshot_id` | `uuid` | no |  |
| 3 | `account_key` | `character varying(64)` | no |  |
| 4 | `bank_name` | `character varying(255)` | no |  |
| 5 | `masked_account_number` | `character varying(64)` | no |  |
| 6 | `currency_code` | `character varying(3)` | no |  |
| 7 | `balance` | `bigint` | no | `0` |
| 8 | `account_type` | `character varying(64)` | no |  |
| 9 | `entity_name` | `character varying(255)` | no |  |
| 10 | `country_code` | `character varying(2)` | no |  |
| 11 | `status` | `character varying(32)` | no |  |
| 12 | `last_activity_on` | `date` | yes |  |
| 13 | `created_at` | `timestamp with time zone` | no | `now()` |
| 14 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_cash_flow_periods

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `snapshot_id` | `uuid` | no |  |
| 3 | `period_code` | `character varying(16)` | no |  |
| 4 | `period_start_on` | `date` | yes |  |
| 5 | `inflow` | `bigint` | no | `0` |
| 6 | `outflow` | `bigint` | no | `0` |
| 7 | `net` | `bigint` | no | `0` |
| 8 | `period_kind` | `character varying(16)` | no | `'actual'::character varying` |
| 9 | `sort_order` | `integer` | no | `0` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_currency_balances

- Columns: 6

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `snapshot_id` | `uuid` | no |  |
| 3 | `currency_code` | `character varying(3)` | no |  |
| 4 | `balance` | `bigint` | no | `0` |
| 5 | `created_at` | `timestamp with time zone` | no | `now()` |
| 6 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_department_budgets

- Columns: 7

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `snapshot_id` | `uuid` | no |  |
| 3 | `department_name` | `character varying(128)` | no |  |
| 4 | `budget` | `bigint` | no | `0` |
| 5 | `spent` | `bigint` | no | `0` |
| 6 | `created_at` | `timestamp with time zone` | no | `now()` |
| 7 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_employee_expenses

- Columns: 24

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `employee_user_id` | `uuid` | no |  |
| 5 | `employee_name` | `character varying(255)` | no |  |
| 6 | `employee_email` | `character varying(255)` | no |  |
| 7 | `department_name` | `character varying(128)` | no |  |
| 8 | `expense_key` | `character varying(64)` | no |  |
| 9 | `expense_date` | `date` | no |  |
| 10 | `submitted_at` | `timestamp with time zone` | no | `now()` |
| 11 | `merchant_name` | `character varying(255)` | no |  |
| 12 | `description` | `text` | no |  |
| 13 | `category` | `character varying(128)` | no |  |
| 14 | `amount` | `bigint` | no |  |
| 15 | `currency_code` | `character varying(3)` | no | `'USD'::character varying` |
| 16 | `status` | `character varying(32)` | no | `'pending_review'::character varying` |
| 17 | `priority` | `character varying(16)` | no | `'normal'::character varying` |
| 18 | `submitter_note` | `text` | yes |  |
| 19 | `reviewer_note` | `text` | yes |  |
| 20 | `reviewed_by_user_id` | `uuid` | yes |  |
| 21 | `reviewed_by_email` | `character varying(255)` | yes |  |
| 22 | `reviewed_at` | `timestamp with time zone` | yes |  |
| 23 | `created_at` | `timestamp with time zone` | no | `now()` |
| 24 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_expense_approval_events

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `expense_id` | `uuid` | no |  |
| 3 | `organization_id` | `uuid` | no |  |
| 4 | `workspace_id` | `uuid` | yes |  |
| 5 | `actor_user_id` | `uuid` | no |  |
| 6 | `actor_email` | `character varying(255)` | no |  |
| 7 | `action` | `character varying(32)` | no |  |
| 8 | `comment` | `text` | yes |  |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_report_exports

- Columns: 18

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `export_key` | `character varying(64)` | no |  |
| 5 | `template_key` | `character varying(64)` | no |  |
| 6 | `template_name` | `character varying(128)` | no |  |
| 7 | `requested_by_user_id` | `uuid` | no |  |
| 8 | `requested_by_email` | `character varying(255)` | no |  |
| 9 | `format` | `character varying(16)` | no | `'csv'::character varying` |
| 10 | `status` | `character varying(16)` | no | `'completed'::character varying` |
| 11 | `file_name` | `character varying(255)` | no |  |
| 12 | `row_count` | `integer` | no | `0` |
| 13 | `requested_at` | `timestamp with time zone` | no | `now()` |
| 14 | `completed_at` | `timestamp with time zone` | yes |  |
| 15 | `last_downloaded_at` | `timestamp with time zone` | yes |  |
| 16 | `download_count` | `integer` | no | `0` |
| 17 | `created_at` | `timestamp with time zone` | no | `now()` |
| 18 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_reporting_snapshots

- Columns: 36

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `as_of_date` | `date` | no |  |
| 5 | `data_source` | `character varying(64)` | no | `'manual'::character varying` |
| 6 | `total_liquidity` | `bigint` | no | `0` |
| 7 | `total_liquidity_change_percent` | `numeric(9,2)` | no | `0` |
| 8 | `operating_cash_flow` | `bigint` | no | `0` |
| 9 | `operating_cash_flow_change_percent` | `numeric(9,2)` | no | `0` |
| 10 | `total_accounts` | `integer` | no | `0` |
| 11 | `active_accounts` | `integer` | no | `0` |
| 12 | `dormant_accounts` | `integer` | no | `0` |
| 13 | `closing_accounts` | `integer` | no | `0` |
| 14 | `pending_reconciliations` | `integer` | no | `0` |
| 15 | `pending_approvals` | `integer` | no | `0` |
| 16 | `negative_balance_accounts` | `integer` | no | `0` |
| 17 | `countries` | `integer` | no | `0` |
| 18 | `currencies` | `integer` | no | `0` |
| 19 | `fx_exposure` | `bigint` | no | `0` |
| 20 | `burn_rate` | `bigint` | no | `0` |
| 21 | `runway_label` | `character varying(64)` | yes |  |
| 22 | `cashflow_total_inflow` | `bigint` | no | `0` |
| 23 | `cashflow_total_outflow` | `bigint` | no | `0` |
| 24 | `cashflow_average_net` | `bigint` | no | `0` |
| 25 | `cashflow_current_net` | `bigint` | no | `0` |
| 26 | `cashflow_net_change_percent` | `numeric(9,2)` | no | `0` |
| 27 | `vendor_total_monthly_spend` | `bigint` | no | `0` |
| 28 | `vendor_total_savings_opportunity` | `bigint` | no | `0` |
| 29 | `vendor_flagged_count` | `integer` | no | `0` |
| 30 | `vendor_review_count` | `integer` | no | `0` |
| 31 | `vendor_contracts_expiring_soon` | `integer` | no | `0` |
| 32 | `savings_identified` | `bigint` | no | `0` |
| 33 | `savings_realized` | `bigint` | no | `0` |
| 34 | `savings_active_opportunities` | `integer` | no | `0` |
| 35 | `created_at` | `timestamp with time zone` | no | `now()` |
| 36 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_transactions

- Columns: 13

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `snapshot_id` | `uuid` | no |  |
| 3 | `account_id` | `uuid` | yes |  |
| 4 | `transaction_key` | `character varying(64)` | no |  |
| 5 | `transaction_date` | `date` | no |  |
| 6 | `description` | `text` | no |  |
| 7 | `amount` | `bigint` | no |  |
| 8 | `currency_code` | `character varying(3)` | no |  |
| 9 | `direction` | `character varying(16)` | no |  |
| 10 | `category` | `character varying(128)` | no |  |
| 11 | `status` | `character varying(32)` | no |  |
| 12 | `created_at` | `timestamp with time zone` | no | `now()` |
| 13 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendor_contacts

- Columns: 9

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `vendor_id` | `uuid` | no |  |
| 3 | `full_name` | `character varying(255)` | no |  |
| 4 | `role` | `character varying(128)` | no |  |
| 5 | `email` | `character varying(255)` | no |  |
| 6 | `phone` | `character varying(64)` | yes |  |
| 7 | `sort_order` | `integer` | no | `0` |
| 8 | `created_at` | `timestamp with time zone` | no | `now()` |
| 9 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendor_contracts

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `vendor_id` | `uuid` | no |  |
| 2 | `start_date` | `date` | no |  |
| 3 | `end_date` | `date` | no |  |
| 4 | `renewal_type` | `character varying(16)` | no |  |
| 5 | `annual_value` | `bigint` | no | `0` |
| 6 | `payment_terms` | `character varying(64)` | no |  |
| 7 | `tier` | `character varying(64)` | no |  |
| 8 | `notes` | `text` | yes |  |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendor_details

- Columns: 5

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `vendor_id` | `uuid` | no |  |
| 2 | `risk_score` | `integer` | no |  |
| 3 | `compliance_status` | `character varying(32)` | no |  |
| 4 | `created_at` | `timestamp with time zone` | no | `now()` |
| 5 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendor_invoices

- Columns: 9

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `vendor_id` | `uuid` | no |  |
| 3 | `invoice_key` | `character varying(64)` | no |  |
| 4 | `invoice_date` | `date` | no |  |
| 5 | `amount` | `bigint` | no | `0` |
| 6 | `status` | `character varying(32)` | no |  |
| 7 | `description` | `text` | no |  |
| 8 | `created_at` | `timestamp with time zone` | no | `now()` |
| 9 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendor_licenses

- Columns: 6

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `vendor_id` | `uuid` | no |  |
| 2 | `total_seats` | `integer` | no |  |
| 3 | `used_seats` | `integer` | no |  |
| 4 | `last_audit_on` | `date` | yes |  |
| 5 | `created_at` | `timestamp with time zone` | no | `now()` |
| 6 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendor_spend_history

- Columns: 8

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `vendor_id` | `uuid` | no |  |
| 3 | `period_code` | `character varying(16)` | no |  |
| 4 | `period_start_on` | `date` | yes |  |
| 5 | `amount` | `bigint` | no | `0` |
| 6 | `sort_order` | `integer` | no | `0` |
| 7 | `created_at` | `timestamp with time zone` | no | `now()` |
| 8 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendor_tags

- Columns: 3

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `vendor_id` | `uuid` | no |  |
| 2 | `tag` | `character varying(64)` | no |  |
| 3 | `created_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendor_trends

- Columns: 6

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `vendor_id` | `uuid` | no |  |
| 3 | `sort_order` | `integer` | no |  |
| 4 | `amount` | `bigint` | no | `0` |
| 5 | `created_at` | `timestamp with time zone` | no | `now()` |
| 6 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.finance_vendors

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `snapshot_id` | `uuid` | no |  |
| 3 | `vendor_key` | `character varying(64)` | no |  |
| 4 | `name` | `character varying(255)` | no |  |
| 5 | `category` | `character varying(128)` | no |  |
| 6 | `monthly_spend` | `bigint` | no | `0` |
| 7 | `last_month_spend` | `bigint` | no | `0` |
| 8 | `contract_end_on` | `date` | yes |  |
| 9 | `savings_opportunity` | `bigint` | yes |  |
| 10 | `status` | `character varying(32)` | no |  |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

