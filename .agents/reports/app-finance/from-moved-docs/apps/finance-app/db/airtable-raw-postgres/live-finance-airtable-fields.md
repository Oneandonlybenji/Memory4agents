# Live Finance Airtable Field Catalog

Generated: 2026-04-27T19:40:58Z

Source: local Docker Postgres container `wa-aas-postgres`, database `wa_aas_db`, tables `finance_airtable_raw.base_tables` and `finance_airtable_raw.base_fields`.

Scope: all finance Airtable raw metadata tables and fields currently loaded into local Postgres.

## Account Payables (`tblYKANL0YbWmovfd`)

- Slug: `account_payables`
- Postgres table: `account_payables`
- Primary field ID: `fld0i0GFvoeVwiFj6`
- Fields: 17
- Records: 3

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Name` | `singleLineText` | `name` | `text` | `fld0i0GFvoeVwiFj6` | `name` |  |
| 2 | `Reporting` | `singleLineText` | `reporting` | `text` | `flds9A8kqFJqen30m` | `reporting` |  |
| 3 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldyDxMo3Oa0nWbfT` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldexo6VAakcgW5Vj", "prefersSingleRecordLink": false}` |
| 4 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldtZKB1fYvznLYN8` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fldaq5FwxCuv1g8Zo", "prefersSingleRecordLink": false}` |
| 5 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fldEAeFspctWvYjzR` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldEiAABknuxHOelq", "prefersSingleRecordLink": false}` |
| 6 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldnTZ5WpVpJR0EMV` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldmlCCdWzJP2i43P", "prefersSingleRecordLink": false}` |
| 7 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldvwM4O6iIBN35wy` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldzJA7OptnctdqRF", "prefersSingleRecordLink": false}` |
| 8 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `fldilYSd8wUQFMlRR` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "fld3u9rqkqE9ubqJp", "prefersSingleRecordLink": false}` |
| 9 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldjypAwiuswQtsdG` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fld3pgSY42Ru1VlnQ", "prefersSingleRecordLink": false}` |
| 10 | `Done` | `checkbox` | `done` | `boolean` | `fld7iUl0nmr9ayjq2` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 11 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fld2jo14JYMsksfdj` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 12 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldmjl94qcvC39ZWR` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 13 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldVizxi17I6QKqHt` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 14 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldINNflmbVXazKhz` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 15 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldF7NMPkwAgU56Et` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 16 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldkQYB7HQ5ogENHK` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 17 | `Linked Fields` | `checkbox` | `linked_fields` | `boolean` | `fldjn2lo4vLPzpGXq` | `linked_fields` | `{"icon": "check", "color": "greenBright"}` |

## Account Recivables (`tblXGqG0k50sIcqNT`)

- Slug: `account_recivables`
- Postgres table: `account_recivables`
- Primary field ID: `fldZeQzUPv3rS6ARM`
- Fields: 16
- Records: 1

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Name` | `singleLineText` | `name` | `text` | `fldZeQzUPv3rS6ARM` | `name` |  |
| 2 | `Reporting` | `singleLineText` | `reporting` | `text` | `fldC7tnUP0H3DmIT8` | `reporting` |  |
| 3 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldtKcdP5C4f9WsqM` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fld15XhABIbcYpgzl", "prefersSingleRecordLink": false}` |
| 4 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldieo6U4IVvbJZPw` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fldjyinYWt9pqclaz", "prefersSingleRecordLink": false}` |
| 5 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fldw3IVXdPPCMbnAD` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldWXN7m7HuCaSqi0", "prefersSingleRecordLink": false}` |
| 6 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldQz3fCBRtXGBNGR` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldrMaFk0mA37u7Ad", "prefersSingleRecordLink": false}` |
| 7 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldBLCAQ16Bd2PLJe` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldtworxfEwhL5W0U", "prefersSingleRecordLink": false}` |
| 8 | `Income - Source` | `multipleRecordLinks` | `income_source` | `jsonb` | `fldZ7JCIYmumpnNC3` | `income_source` | `{"isReversed": false, "linkedTableId": "tbl1BsEVShZxymkTy", "inverseLinkFieldId": "fld18uHdGROIs5hSW", "prefersSingleRecordLink": false}` |
| 9 | `Done` | `checkbox` | `done` | `boolean` | `fldTIoqmzfIO6hTgS` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 10 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fldUC3zJBFavMQCht` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 11 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fld1ljwD9yGEDaG2c` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 12 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldUeh425UyjBQn3f` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 13 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fld6tJnFUID5OxL2G` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 14 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldclyhs2aFLXsywS` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 15 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldWHnxOd8L04IJQ7` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 16 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fldf1DmUCcLpJLKgr` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Bank Accounts (`tblKnfqizsTGdbvuf`)

- Slug: `bank_accounts`
- Postgres table: `bank_accounts`
- Primary field ID: `fldnDuiThVSs8wmtR`
- Fields: 47
- Records: 9

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Bank Account ID` | `multilineText` | `bank_account_id` | `text` | `fldnDuiThVSs8wmtR` | `bank_account_id` |  |
| 2 | `Account Type ` | `multilineText` | `account_type` | `text` | `fldL4Ytue1trlt3lN` | `account_type` |  |
| 3 | `Current Balence ` | `currency` | `current_balence` | `numeric` | `fld7MFNppSodpRjkD` | `current_balence` | `{"symbol": "$", "precision": 2}` |
| 4 | `Status ` | `multilineText` | `status` | `text` | `fldLLwGVJ60cTXywT` | `status` |  |
| 5 | `Payment Processer` | `multilineText` | `payment_processer` | `text` | `fldXVT3do8rpIBmzv` | `payment_processer` |  |
| 6 | `Account Number ` | `singleLineText` | `account_number` | `text` | `fld4HWmQJ5xdUo45H` | `account_number` |  |
| 7 | `Routing Number` | `singleLineText` | `routing_number` | `text` | `fld0uJq3avISQ9z8N` | `routing_number` |  |
| 8 | `Branch Location` | `singleLineText` | `branch_location` | `text` | `fld9K1Y4Ufn5NzR76` | `branch_location` |  |
| 9 | `Account Nickname` | `singleLineText` | `account_nickname` | `text` | `fldmsM2DORoYLB1yr` | `account_nickname` |  |
| 10 | `Min Balanace Required ` | `currency` | `min_balanace_required` | `numeric` | `fldOhvpV5odxUy6Bv` | `min_balanace_required` | `{"symbol": "$", "precision": 2}` |
| 11 | `Intrest Rate` | `number` | `intrest_rate` | `numeric` | `fld48cPfQ7R0dmqRc` | `intrest_rate` | `{"precision": 1}` |
| 12 | `Monthly Fee` | `currency` | `monthly_fee` | `numeric` | `fldXAWKP9khCjQlqv` | `monthly_fee` | `{"symbol": "$", "precision": 2}` |
| 13 | `Date Opened ` | `date` | `date_opened` | `date` | `fldFKY5RjFJ6pVoQy` | `date_opened` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 14 | `Primary Account Holder` | `singleLineText` | `primary_account_holder` | `text` | `fldp1WCOIILJlAbY0` | `primary_account_holder` |  |
| 15 | `Joint Account Holder ` | `singleLineText` | `joint_account_holder` | `text` | `fld7GDIgS58m9lZy5` | `joint_account_holder` |  |
| 16 | `Online Bank Enabled ` | `singleSelect` | `online_bank_enabled` | `text` | `fldnT6K55e9KCTRkw` | `online_bank_enabled` | `{"choices": [{"id": "seliWGtE7k4OngPNS", "name": "Yes ", "color": "purpleLight2"}, {"id": "self3McswEQF8uP2u", "name": "No ", "color": "cyanDark1"}]}` |
| 17 | `Mobile App Access` | `singleSelect` | `mobile_app_access` | `text` | `fldWZfvlctpDu9fSO` | `mobile_app_access` | `{"choices": [{"id": "selTQwfmKo09tEjJ3", "name": "Yes ", "color": "greenDark1"}, {"id": "selcF2QBDQngeeYcE", "name": "No ", "color": "grayBright"}]}` |
| 18 | `Last Reconciled Date` | `date` | `last_reconciled_date` | `date` | `fld2ZEmjgdyrI1p8v` | `last_reconciled_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 19 | `Opening Balance` | `currency` | `opening_balance` | `numeric` | `fldhg4jqwPE6inlI5` | `opening_balance` | `{"symbol": "$", "precision": 2}` |
| 20 | `View Standard Fields` | `checkbox` | `view_standard_fields` | `boolean` | `fld9r6I2lmWwpxydj` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 21 | `View Date Fields` | `checkbox` | `view_date_fields` | `boolean` | `fldPTH8REUyNS2HWw` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 22 | `View KPI Fields` | `checkbox` | `view_kpi_fields` | `boolean` | `fldFHeSQ7d1UC7J0l` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 23 | `View Formula Fields` | `checkbox` | `view_formula_fields` | `boolean` | `fldIus1VYyscUxWcl` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 24 | `View Agentic Fields` | `checkbox` | `view_agentic_fields` | `boolean` | `fldg7uQptA4Y6NZ3V` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 25 | `View ID Fields` | `checkbox` | `view_id_fields` | `boolean` | `fldvWvFG5KuRffkPz` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 26 | `View Linked Fields` | `checkbox` | `view_linked_fields` | `boolean` | `fld3KH8KycLCYR5L8` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 27 | `Reporting` | `singleLineText` | `reporting` | `text` | `flda28ouRqpP9SLQD` | `reporting` |  |
| 28 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldeY8ak1B5J1ZJ0q` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fld6bc597xzIbrTgL", "prefersSingleRecordLink": false}` |
| 29 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `flddAxzRRKaCN6Bgf` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fldy4arjAxxFNrpTS", "prefersSingleRecordLink": false}` |
| 30 | `Cards 2` | `multipleRecordLinks` | `cards_2` | `jsonb` | `fldTGAmpyB5qY63Sz` | `cards_2` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fld2S1yH1wzWYptOw", "prefersSingleRecordLink": false}` |
| 31 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldBBBR6IYvyAcgco` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldsfUeEg2pMBMRsH", "prefersSingleRecordLink": false}` |
| 32 | `Income - Source` | `multipleRecordLinks` | `income_source` | `jsonb` | `fldVQDmmg4psjfYwR` | `income_source` | `{"isReversed": false, "linkedTableId": "tbl1BsEVShZxymkTy", "inverseLinkFieldId": "fldzgpYWt4BcV6ut7", "prefersSingleRecordLink": false}` |
| 33 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `flddPBRpUUBNrNMca` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "fldSg5ROpSzJ36BUH", "prefersSingleRecordLink": false}` |
| 34 | `Income - Log` | `multipleRecordLinks` | `income_log` | `jsonb` | `fldbUiG27I3XaOs6l` | `income_log` | `{"isReversed": false, "linkedTableId": "tblCyzZpL5dqB2fdR", "inverseLinkFieldId": "fldlruwzEo5N1F9Z5", "prefersSingleRecordLink": false}` |
| 35 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldwRgj0cpEQf667s` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fldpDUh49rphP5VuQ", "prefersSingleRecordLink": false}` |
| 36 | `Payment Issues` | `multipleRecordLinks` | `payment_issues` | `jsonb` | `fldaqQbRbeEvuIZqJ` | `payment_issues` | `{"isReversed": false, "linkedTableId": "tblTZD1rDI5R83WH7", "inverseLinkFieldId": "fldL2G4D05h44JU5Q", "prefersSingleRecordLink": false}` |
| 37 | `Commissons` | `multipleRecordLinks` | `commissons` | `jsonb` | `fldJfg4mLQUi92PxK` | `commissons` | `{"isReversed": false, "linkedTableId": "tblk3pZnkrLrJnioY", "inverseLinkFieldId": "fld4oD3m7L5G5nDyI", "prefersSingleRecordLink": false}` |
| 38 | `Account Payables` | `multipleRecordLinks` | `account_payables` | `jsonb` | `fldEiAABknuxHOelq` | `account_payables` | `{"isReversed": false, "linkedTableId": "tblYKANL0YbWmovfd", "inverseLinkFieldId": "fldEAeFspctWvYjzR", "prefersSingleRecordLink": false}` |
| 39 | `Account Recivables` | `multipleRecordLinks` | `account_recivables` | `jsonb` | `fldWXN7m7HuCaSqi0` | `account_recivables` | `{"isReversed": false, "linkedTableId": "tblXGqG0k50sIcqNT", "inverseLinkFieldId": "fldw3IVXdPPCMbnAD", "prefersSingleRecordLink": false}` |
| 40 | `Done` | `checkbox` | `done` | `boolean` | `fldRVq1Uo28PwucoQ` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 41 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fldYOfJT2GN9JLznX` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 42 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldw91RSzzHtyI68H` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 43 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldeo66KnVGmRlfWn` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 44 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldFXi6r66czx8s3T` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 45 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldZi23cWYbFhoyPE` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 46 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fld0XzR6nqwAhYwXz` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 47 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fldQ6xHyeMxIJ5f7c` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Cards (`tblQMA8QRxarbeAvX`)

- Slug: `cards`
- Postgres table: `cards`
- Primary field ID: `fldgLgnbRbBWnC5dl`
- Fields: 41
- Records: 7

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Card ID` | `multilineText` | `card_id` | `text` | `fldgLgnbRbBWnC5dl` | `card_id` |  |
| 2 | `Type` | `singleSelect` | `type` | `text` | `fldFyTgxFPtB1vbay` | `type` | `{"choices": [{"id": "sel3U5qPSEH3c2zam", "name": "Credit ", "color": "blueLight2"}, {"id": "selQAD2vRUE3fWoGI", "name": "Debit ", "color": "tealLight2"}]}` |
| 3 | `Credit Limit ` | `currency` | `credit_limit` | `numeric` | `fldP4xUNlbIJrsUsy` | `credit_limit` | `{"symbol": "$", "precision": 2}` |
| 4 | `Card Balence` | `currency` | `card_balence` | `numeric` | `fldOKp2DJXxhzHWge` | `card_balence` | `{"symbol": "$", "precision": 2}` |
| 5 | `Last Update 'Date` | `date` | `last_update_date` | `date` | `fldhquNrszBW2FxIN` | `last_update_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 6 | `Credit Reporting Date` | `date` | `credit_reporting_date` | `date` | `fldeqM2UDYBnN4qPp` | `credit_reporting_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 7 | `Payment Due Date` | `date` | `payment_due_date` | `date` | `fldD8UHfWs0zpYDQb` | `payment_due_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 8 | `Min Ammount` | `currency` | `min_ammount` | `numeric` | `fldq0edRuYvJKXrET` | `min_ammount` | `{"symbol": "$", "precision": 2}` |
| 9 | `Name On Card:` | `multilineText` | `name_on_card` | `text` | `fldpVnI7u9nBc09vT` | `name_on_card` |  |
| 10 | `Card Numbers: ` | `multilineText` | `card_numbers` | `text` | `fldr5eBasAPdW6zxp` | `card_numbers` |  |
| 11 | `Billing Address:` | `multilineText` | `billing_address` | `text` | `fldRsHiSrN6oTcvAM` | `billing_address` |  |
| 12 | `Expiration Date: ` | `multilineText` | `expiration_date` | `text` | `fldWuQsyVQHPAGElt` | `expiration_date` |  |
| 13 | `CVV:` | `multilineText` | `cvv` | `text` | `fldVeG55eeHxF1PbG` | `cvv` |  |
| 14 | `View Standard Fields` | `checkbox` | `view_standard_fields` | `boolean` | `fldZwOmDiqNH2mxqS` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 15 | `View Date Fields` | `checkbox` | `view_date_fields` | `boolean` | `fldfy6GMCdWbFAV4E` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 16 | `View KPI Fields` | `checkbox` | `view_kpi_fields` | `boolean` | `fldIhTcbecqUmHAmb` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 17 | `View Formula Fields` | `checkbox` | `view_formula_fields` | `boolean` | `fldSbCByTqyGQtekx` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 18 | `View Agentic Fields` | `checkbox` | `view_agentic_fields` | `boolean` | `fldDseIr5bhRFpMoJ` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 19 | `View ID Fields` | `checkbox` | `view_id_fields` | `boolean` | `fldRBusuDkPeCnvgM` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 20 | `View Linked Fields` | `checkbox` | `view_linked_fields` | `boolean` | `fldoJnPYnwVy1HiBx` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 21 | `Reporting` | `singleLineText` | `reporting` | `text` | `fldCDeqyf7ZpXRAVK` | `reporting` |  |
| 22 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldEPmt2tgcPJz62Z` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldl6EdIWE3sMFY6L", "prefersSingleRecordLink": false}` |
| 23 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldjEGL0E4H7BTIht` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fldlfJ1qxCvnm5odi", "prefersSingleRecordLink": false}` |
| 24 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fld2S1yH1wzWYptOw` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldTGAmpyB5qY63Sz", "prefersSingleRecordLink": false}` |
| 25 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldWZI5ZzNQONG50p` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldJ0pxsCwpUZV0f1", "prefersSingleRecordLink": false}` |
| 26 | `Income - Source` | `multipleRecordLinks` | `income_source` | `jsonb` | `fld2xNOFMQoYaQnTO` | `income_source` | `{"isReversed": false, "linkedTableId": "tbl1BsEVShZxymkTy", "inverseLinkFieldId": "fldULQpCPiptQTMpH", "prefersSingleRecordLink": false}` |
| 27 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `fldGbbLsQNL7Wm9XG` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "fldXoZTNp7oeUvtPi", "prefersSingleRecordLink": false}` |
| 28 | `Income - Log` | `multipleRecordLinks` | `income_log` | `jsonb` | `fldHgypXPtY8njr9z` | `income_log` | `{"isReversed": false, "linkedTableId": "tblCyzZpL5dqB2fdR", "inverseLinkFieldId": "fldit5Q54B7OWaBIY", "prefersSingleRecordLink": false}` |
| 29 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldEZTLE8ebScTzku` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fldorpzF0fBTE1tnw", "prefersSingleRecordLink": false}` |
| 30 | `Payment Issues` | `multipleRecordLinks` | `payment_issues` | `jsonb` | `fldaKasmbvAc8pmo4` | `payment_issues` | `{"isReversed": false, "linkedTableId": "tblTZD1rDI5R83WH7", "inverseLinkFieldId": "fld2N5e1ccDqml6E7", "prefersSingleRecordLink": false}` |
| 31 | `Commissons` | `multipleRecordLinks` | `commissons` | `jsonb` | `fldkN14uJMiytbNyt` | `commissons` | `{"isReversed": false, "linkedTableId": "tblk3pZnkrLrJnioY", "inverseLinkFieldId": "fldVPAjHm3IwJapvz", "prefersSingleRecordLink": false}` |
| 32 | `Account Payables` | `multipleRecordLinks` | `account_payables` | `jsonb` | `fldmlCCdWzJP2i43P` | `account_payables` | `{"isReversed": false, "linkedTableId": "tblYKANL0YbWmovfd", "inverseLinkFieldId": "fldnTZ5WpVpJR0EMV", "prefersSingleRecordLink": false}` |
| 33 | `Account Recivables` | `multipleRecordLinks` | `account_recivables` | `jsonb` | `fldrMaFk0mA37u7Ad` | `account_recivables` | `{"isReversed": false, "linkedTableId": "tblXGqG0k50sIcqNT", "inverseLinkFieldId": "fldQz3fCBRtXGBNGR", "prefersSingleRecordLink": false}` |
| 34 | `Done` | `checkbox` | `done` | `boolean` | `fldqn7IAT0dKjEphL` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 35 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fldH02Ub1yoxXKXbi` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 36 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldsowdjZK1rMZOth` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 37 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldsS7pIyRgLLwpCD` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 38 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldpWgjDzRV3xVLh8` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 39 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldB5ohKfadeKP7gv` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 40 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldA2SSq7AvCKXx3Q` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 41 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fldeREttK2wzu6HsT` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Commissons (`tblk3pZnkrLrJnioY`)

- Slug: `commissons`
- Postgres table: `commissons`
- Primary field ID: `fldSwYXdBl7XSn4KG`
- Fields: 50
- Records: 1

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Name` | `multilineText` | `name` | `text` | `fldSwYXdBl7XSn4KG` | `name` |  |
| 2 | `Date` | `date` | `date` | `date` | `flduc6Al2deL7zblZ` | `date` | `{"dateFormat": {"name": "us", "format": "M/D/YYYY"}}` |
| 3 | `Week` | `number` | `week` | `numeric` | `fldpRB0PM9Zib145k` | `week` | `{"precision": 0}` |
| 4 | `Month` | `multilineText` | `month` | `text` | `fldsHAY9i9AOutbib` | `month` |  |
| 5 | `Closer` | `multilineText` | `closer` | `text` | `fldm0WwXwKK3E4oA8` | `closer` |  |
| 6 | `Role` | `multilineText` | `role` | `text` | `fld8rTsJyxxYQR3Yp` | `role` |  |
| 7 | `Program` | `multilineText` | `program` | `text` | `fldrDA7DSU1wiRI4h` | `program` |  |
| 8 | `Product` | `multilineText` | `product` | `text` | `fldiHz4f2EcCWPXrQ` | `product` |  |
| 9 | `Client Name` | `multilineText` | `client_name` | `text` | `fldW5TJGas1y0fA7E` | `client_name` |  |
| 10 | `Email` | `multilineText` | `email` | `text` | `fldcFb3tmeLsi0JXU` | `email` |  |
| 11 | `Phone Number` | `multilineText` | `phone_number` | `text` | `fldsKj65316zqVguF` | `phone_number` |  |
| 12 | `Billing Address` | `multilineText` | `billing_address` | `text` | `fldCAVUqt5tXmls3X` | `billing_address` |  |
| 13 | `Cash Collected` | `multilineText` | `cash_collected` | `text` | `fld2C8jb5Wi32xDyc` | `cash_collected` |  |
| 14 | `Payment Type` | `multilineText` | `payment_type` | `text` | `fldtFHC0rOYKTfquJ` | `payment_type` |  |
| 15 | `Payment Option` | `multilineText` | `payment_option` | `text` | `fldy9SSUCFqvHXaWA` | `payment_option` |  |
| 16 | `Payment Terms` | `multilineText` | `payment_terms` | `text` | `fldLRfV4M63QnherX` | `payment_terms` |  |
| 17 | `Lead Source` | `multilineText` | `lead_source` | `text` | `fld4i9qlOrEiZXsMV` | `lead_source` |  |
| 18 | `Notes/Comments` | `multilineText` | `notes_comments` | `text` | `fldDV1BdAKTmlNrW9` | `notes_comments` |  |
| 19 | `Revenue Generated` | `multilineText` | `revenue_generated` | `text` | `fldA6WbxVHtrUGJUw` | `revenue_generated` |  |
| 20 | `Setter` | `multilineText` | `setter` | `text` | `fldopqPLFyyQzTgdR` | `setter` |  |
| 21 | `Commissions Closers` | `multilineText` | `commissions_closers` | `text` | `fldngHTd90MKYu5dT` | `commissions_closers` |  |
| 22 | `Commissions Setters` | `multilineText` | `commissions_setters` | `text` | `fldF818p79WArWLHf` | `commissions_setters` |  |
| 23 | `Payroll Month` | `multilineText` | `payroll_month` | `text` | `fld7FaVpJlbMEzTnR` | `payroll_month` |  |
| 24 | `New Customer Sales` | `multilineText` | `new_customer_sales` | `text` | `fldjH7yVCEcOiTV2f` | `new_customer_sales` |  |
| 25 | `Webinar Sales` | `multilineText` | `webinar_sales` | `text` | `fldr5SaX7AmjABepY` | `webinar_sales` |  |
| 26 | `Total Sales` | `multilineText` | `total_sales` | `text` | `fldrIMKFhQNnbgpvx` | `total_sales` |  |
| 27 | `Existing Customer Sales` | `multilineText` | `existing_customer_sales` | `text` | `fldHtoEdc2b5q0Tr7` | `existing_customer_sales` |  |
| 28 | `Cash Collected 2` | `multilineText` | `cash_collected_2` | `text` | `fldCoVwMwskcwiV8D` | `cash_collected_2` |  |
| 29 | `Description` | `multilineText` | `description` | `text` | `fldAPRpidYR4LkwJ3` | `description` |  |
| 30 | `Payment Method` | `multilineText` | `payment_method` | `text` | `fldRIPIY4IlrB52Gc` | `payment_method` |  |
| 31 | `Remarks` | `multilineText` | `remarks` | `text` | `fldRjj2gLhFipjfqu` | `remarks` |  |
| 32 | `Bonus/Incentives` | `multilineText` | `bonus_incentives` | `text` | `fldNtccYiuxbFBYrR` | `bonus_incentives` |  |
| 33 | `Payment Links` | `multilineText` | `payment_links` | `text` | `fldTkK3nIaTkKV8RQ` | `payment_links` |  |
| 34 | `Invocies & Estimates` | `multilineText` | `invocies_and_estimates` | `text` | `fldUsbJTmcTq7ESz4` | `invocies_and_estimates` |  |
| 35 | `Reporting` | `singleLineText` | `reporting` | `text` | `fldoJ4FlbmMpS3Zbj` | `reporting` |  |
| 36 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldKI1W0tm6ThuSj2` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldtdJgPFhabBSFZo", "prefersSingleRecordLink": false}` |
| 37 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldsuXeHNBVTuMRT8` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fld8sUXUqA5M5QKLP", "prefersSingleRecordLink": false}` |
| 38 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fld4oD3m7L5G5nDyI` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldJfg4mLQUi92PxK", "prefersSingleRecordLink": false}` |
| 39 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldVPAjHm3IwJapvz` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldkN14uJMiytbNyt", "prefersSingleRecordLink": false}` |
| 40 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `flderB8nA6wW78DNN` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldGysBVijUFRVigS", "prefersSingleRecordLink": false}` |
| 41 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `fldQLa2sFiGVvbnly` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "flduUPkinL2pAiPWJ", "prefersSingleRecordLink": false}` |
| 42 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldcBqOQjK5kxashl` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fld55tb8BRiXpRWKA", "prefersSingleRecordLink": false}` |
| 43 | `Done` | `checkbox` | `done` | `boolean` | `fldkU44CbLctqOWKy` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 44 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fldjx5DO8hS9sTVIH` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 45 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldSttaRC0o95PUxl` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 46 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldpRgbkRK7tBAZVJ` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 47 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fld1GoAfSsscX7TJf` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 48 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldlOyFTwX8tMJCH9` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 49 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldEHA7mczikC7jDu` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 50 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fldYLVnCwsJKwI1MU` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Entity (`tblhN2xTdZzuK0J3q`)

- Slug: `entity`
- Postgres table: `entity`
- Primary field ID: `fldgLCoP1eOh2omck`
- Fields: 22
- Records: 3

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Name` | `singleLineText` | `name` | `text` | `fldgLCoP1eOh2omck` | `name` |  |
| 2 | `Reporting` | `singleLineText` | `reporting` | `text` | `fld3coC3f0nxQV8Ul` | `reporting` |  |
| 3 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldqVGR5dK6xhDVGL` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "flds0AkOkELFMHAN0", "prefersSingleRecordLink": false}` |
| 4 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fld6bc597xzIbrTgL` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldeY8ak1B5J1ZJ0q", "prefersSingleRecordLink": false}` |
| 5 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldl6EdIWE3sMFY6L` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldEPmt2tgcPJz62Z", "prefersSingleRecordLink": false}` |
| 6 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldtBM8nCUafrbrwq` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fld8Tp4kJnBboml3M", "prefersSingleRecordLink": false}` |
| 7 | `Income - Source` | `multipleRecordLinks` | `income_source` | `jsonb` | `fldCvYf7h7FafRJRg` | `income_source` | `{"isReversed": false, "linkedTableId": "tbl1BsEVShZxymkTy", "inverseLinkFieldId": "fldnE8kHTlEtbnuEV", "prefersSingleRecordLink": false}` |
| 8 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `fldIrcH5swnntTO17` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "fldN2eNZCa13ooLDn", "prefersSingleRecordLink": false}` |
| 9 | `Income - Log` | `multipleRecordLinks` | `income_log` | `jsonb` | `fldcH693TsWoQwnzX` | `income_log` | `{"isReversed": false, "linkedTableId": "tblCyzZpL5dqB2fdR", "inverseLinkFieldId": "fldFEkM6BIOuDAJ2G", "prefersSingleRecordLink": false}` |
| 10 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldG7iy3S5S1AUROc` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fldYYQ2ny9vSIySZy", "prefersSingleRecordLink": false}` |
| 11 | `Payment Issues` | `multipleRecordLinks` | `payment_issues` | `jsonb` | `fldKcyUFiykjRuFQt` | `payment_issues` | `{"isReversed": false, "linkedTableId": "tblTZD1rDI5R83WH7", "inverseLinkFieldId": "fldPHSY8OT1yaA2N4", "prefersSingleRecordLink": false}` |
| 12 | `Commissons` | `multipleRecordLinks` | `commissons` | `jsonb` | `fldtdJgPFhabBSFZo` | `commissons` | `{"isReversed": false, "linkedTableId": "tblk3pZnkrLrJnioY", "inverseLinkFieldId": "fldKI1W0tm6ThuSj2", "prefersSingleRecordLink": false}` |
| 13 | `Account Payables` | `multipleRecordLinks` | `account_payables` | `jsonb` | `fldexo6VAakcgW5Vj` | `account_payables` | `{"isReversed": false, "linkedTableId": "tblYKANL0YbWmovfd", "inverseLinkFieldId": "fldyDxMo3Oa0nWbfT", "prefersSingleRecordLink": false}` |
| 14 | `Account Recivables` | `multipleRecordLinks` | `account_recivables` | `jsonb` | `fld15XhABIbcYpgzl` | `account_recivables` | `{"isReversed": false, "linkedTableId": "tblXGqG0k50sIcqNT", "inverseLinkFieldId": "fldtKcdP5C4f9WsqM", "prefersSingleRecordLink": false}` |
| 15 | `Done` | `checkbox` | `done` | `boolean` | `fldU1PqLrgjYhKllr` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 16 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fldtRQRBu0ezQ14GW` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 17 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldiSdOC09pKiLSb9` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 18 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldy5oHVryAFpVGsp` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 19 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldT9Bttv3CcPeBRJ` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 20 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldW1krheDtWB0AjA` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 21 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldvet60U5BfQVwD4` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 22 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fld23geyFDIpesA7M` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Expense - Log (`tblomTf98CfG55Mqc`)

- Slug: `expense_log`
- Postgres table: `expense_log`
- Primary field ID: `fldoGE7GXVeTaqwSI`
- Fields: 40
- Records: 37

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Expenses` | `multilineText` | `expenses` | `text` | `fldoGE7GXVeTaqwSI` | `expenses` |  |
| 2 | `Cards` | `singleSelect` | `cards` | `text` | `fldfRVHz3lSU2umbm` | `cards` | `{"choices": [{"id": "selBm6uVvGJMSU3ZZ", "name": "Chime ", "color": "blueLight2"}, {"id": "selysP4YMDcITQ30b", "name": "", "color": "cyanLight2"}]}` |
| 3 | `Biz / Personal ` | `singleSelect` | `biz_personal` | `text` | `fldzl3xPrq5rhD73M` | `biz_personal` | `{"choices": [{"id": "selZMRstXc6y0yeuf", "name": "Personal ", "color": "blueLight2"}, {"id": "selji84a6m8HKVbxw", "name": "", "color": "cyanLight2"}]}` |
| 4 | `Transcation Time ` | `multilineText` | `transcation_time` | `text` | `fld0CDjq2G2Q2Gta6` | `transcation_time` |  |
| 5 | `Amount` | `multilineText` | `amount` | `text` | `fldSSeTXqzuIiWlnv` | `amount` |  |
| 6 | `Expense Type` | `multilineText` | `expense_type` | `text` | `fldhvzXvIIvP8RZ3L` | `expense_type` |  |
| 7 | `Expense Status ` | `singleLineText` | `expense_status` | `text` | `flddu1USKKoi5ScqM` | `expense_status` |  |
| 8 | `Expense Type S` | `singleLineText` | `expense_type_s` | `text` | `fldu7M8yV1BgHiJ2Z` | `expense_type_s` |  |
| 9 | `Date` | `singleLineText` | `date` | `text` | `fldpShf2A0jtnaWXz` | `date` |  |
| 10 | `What's Your Name?` | `singleLineText` | `what_s_your_name` | `text` | `fldE0or5LUgKftKZv` | `what_s_your_name` |  |
| 11 | `Expense Name` | `singleLineText` | `expense_name` | `text` | `fldkgz2kTSSiKNKgh` | `expense_name` |  |
| 12 | `Paid By` | `singleLineText` | `paid_by` | `text` | `fldzjXQOmIdvMVHnz` | `paid_by` |  |
| 13 | `Additional Notes` | `singleLineText` | `additional_notes` | `text` | `fldVrSFg2smxJxZsk` | `additional_notes` |  |
| 14 | `Upload Receipt Here` | `singleLineText` | `upload_receipt_here` | `text` | `fldZ2FKhXKBOZznya` | `upload_receipt_here` |  |
| 15 | `Approved Status ` | `singleSelect` | `approved_status` | `text` | `fldQeFD2sSLdb4htC` | `approved_status` | `{"choices": [{"id": "sel9bQvxJBH7qHkSo", "name": "Submited", "color": "blueLight2"}, {"id": "selC1wDzEO7uNflvr", "name": " Approved", "color": "cyanLight2"}, {"id": "sel4poclJ9tvAZLn3", "name": "Denied ", "color": "tealLight2"}, {"id": "sel6UTVgUkgZXzrsJ", "name": "Outstanding Expenses", "color": "greenLight2"}, {"id": "selAf8m83I1ibHA8n", "name": "Payment Issue ", "color": "yellowLight2"}]}` |
| 16 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fldpDUh49rphP5VuQ` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldwRgj0cpEQf667s", "prefersSingleRecordLink": false}` |
| 17 | `View Standard Fields` | `checkbox` | `view_standard_fields` | `boolean` | `fldvdya90vnWL7dn9` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 18 | `View Date Fields` | `checkbox` | `view_date_fields` | `boolean` | `fld8xHMBx2lpQGdkq` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 19 | `View KPI Fields` | `checkbox` | `view_kpi_fields` | `boolean` | `fldgx6AdkyCVs17Dk` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 20 | `View Formula Fields` | `checkbox` | `view_formula_fields` | `boolean` | `fldwYY7J0jxwuV8Yz` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 21 | `View Agentic Fields` | `checkbox` | `view_agentic_fields` | `boolean` | `fldr29AZDDXTvwpTL` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 22 | `View ID Fields` | `checkbox` | `view_id_fields` | `boolean` | `fldvngybvmKZeLSnl` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 23 | `View Linked Fields` | `checkbox` | `view_linked_fields` | `boolean` | `fld4eoRvPWxzPv24k` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 24 | `Reporting` | `singleLineText` | `reporting` | `text` | `fldtTRSXCIhHzEPz8` | `reporting` |  |
| 25 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldYYQ2ny9vSIySZy` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldG7iy3S5S1AUROc", "prefersSingleRecordLink": false}` |
| 26 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldLd9BdTUyaqngFe` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fldws6hLgFFidfNUH", "prefersSingleRecordLink": false}` |
| 27 | `Cards 2` | `multipleRecordLinks` | `cards_2` | `jsonb` | `fldorpzF0fBTE1tnw` | `cards_2` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldEZTLE8ebScTzku", "prefersSingleRecordLink": false}` |
| 28 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldMnzjuDz2dRaW2h` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldUdFkhvIRqJCmCF", "prefersSingleRecordLink": false}` |
| 29 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `fldru0Y9eigR1N7Cj` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "fldVcrDCpZay7SIzp", "prefersSingleRecordLink": false}` |
| 30 | `Payment Issues` | `multipleRecordLinks` | `payment_issues` | `jsonb` | `fldn157ZK9kLWC85S` | `payment_issues` | `{"isReversed": false, "linkedTableId": "tblTZD1rDI5R83WH7", "inverseLinkFieldId": "fldVsyFpu65O5WcDw", "prefersSingleRecordLink": false}` |
| 31 | `Commissons` | `multipleRecordLinks` | `commissons` | `jsonb` | `fld55tb8BRiXpRWKA` | `commissons` | `{"isReversed": false, "linkedTableId": "tblk3pZnkrLrJnioY", "inverseLinkFieldId": "fldcBqOQjK5kxashl", "prefersSingleRecordLink": false}` |
| 32 | `Account Payables` | `multipleRecordLinks` | `account_payables` | `jsonb` | `fld3pgSY42Ru1VlnQ` | `account_payables` | `{"isReversed": false, "linkedTableId": "tblYKANL0YbWmovfd", "inverseLinkFieldId": "fldjypAwiuswQtsdG", "prefersSingleRecordLink": false}` |
| 33 | `Done` | `checkbox` | `done` | `boolean` | `fldUTUjouGEj02uWE` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 34 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fldIyPFnzeRUEmBiV` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 35 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldTqmyVdx2IzHpxn` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 36 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldVvwYzFL2nzi8qr` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 37 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldhaIeESxTJiwTrc` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 38 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fld67YTCwIJ9CmPzo` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 39 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldzQKccFo6j1W1Q7` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 40 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fldJ8DHxlK3Xxh4JJ` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Expense - Source (`tbl1wrsChesCZvJ03`)

- Slug: `expense_source`
- Postgres table: `expense_source`
- Primary field ID: `fld6qxiWF6yQdxEXA`
- Fields: 26
- Records: 54

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Expense Source` | `multilineText` | `expense_source` | `text` | `fld6qxiWF6yQdxEXA` | `expense_source` |  |
| 2 | `Cost ` | `multilineText` | `cost` | `text` | `fldl3StRyKZX8n0Qi` | `cost` |  |
| 3 | `Receipt` | `multilineText` | `receipt` | `text` | `fldocBT9bfWTrf1Il` | `receipt` |  |
| 4 | `Expense Type` | `singleSelect` | `expense_type` | `text` | `fldzPVpVPSZOdk1PG` | `expense_type` | `{"choices": [{"id": "selYcGWfltHgcSS8p", "name": "", "color": "blueLight2"}, {"id": "seldQJKtzsUJMf9Ol", "name": "Hardware", "color": "cyanLight2"}]}` |
| 5 | `Hardware Type` | `singleSelect` | `hardware_type` | `text` | `fldQSFkdzDEtfVoTo` | `hardware_type` | `{"choices": [{"id": "selji7mUIHs8iqHUh", "name": "", "color": "blueLight2"}, {"id": "selScODy7mnifhAW8", "name": "Recording Gear", "color": "cyanLight2"}, {"id": "selQOqD9vQjEZGmIC", "name": "Storage", "color": "tealLight2"}, {"id": "selOzR48uO5hMRwAV", "name": "Extra Gear", "color": "greenLight2"}, {"id": "selHk6xgSOFls7SZZ", "name": "Computers", "color": "yellowLight2"}, {"id": "sel51kXRFAdxskQ2Q", "name": "Mobile Devices", "color": "orangeLight2"}]}` |
| 6 | `Hardware Status` | `singleSelect` | `hardware_status` | `text` | `fldPIMIN1IYOzzjNu` | `hardware_status` | `{"choices": [{"id": "selB9IBy3AE2ivmkz", "name": "", "color": "blueLight2"}, {"id": "selAH6XskKUy5n1XW", "name": "Inventory ", "color": "cyanLight2"}, {"id": "selUbkrgXqy4nKgcm", "name": "Wish List", "color": "tealLight2"}]}` |
| 7 | `Buy Date ` | `multilineText` | `buy_date` | `text` | `fldcBmw8wsP3My3G8` | `buy_date` |  |
| 8 | `Cost Type` | `multilineText` | `cost_type` | `text` | `fldQ9oMUwuOyg7Nhx` | `cost_type` |  |
| 9 | `View Standard Fields` | `checkbox` | `view_standard_fields` | `boolean` | `fldKNXcnFzuo9QEi6` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 10 | `View Date Fields` | `checkbox` | `view_date_fields` | `boolean` | `fldn4pvIAYpMVB1gD` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 11 | `View KPI Fields` | `checkbox` | `view_kpi_fields` | `boolean` | `fldBdv4n8XnxNWE5j` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 12 | `View Formula Fields` | `checkbox` | `view_formula_fields` | `boolean` | `fldkO4sD6uG0CWKje` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 13 | `View Agentic Fields` | `checkbox` | `view_agentic_fields` | `boolean` | `fldNws5vqTYOeT80r` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 14 | `View ID Fields` | `checkbox` | `view_id_fields` | `boolean` | `fldaD622v1ZfHPhEC` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 15 | `View Linked Fields` | `checkbox` | `view_linked_fields` | `boolean` | `fldP4K2CtrTezJDId` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 16 | `Reporting` | `singleLineText` | `reporting` | `text` | `fld2S05lOyX7PMKgx` | `reporting` |  |
| 17 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldN2eNZCa13ooLDn` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldIrcH5swnntTO17", "prefersSingleRecordLink": false}` |
| 18 | `Entity 2` | `singleLineText` | `entity_2` | `text` | `fldQTbUPga90RjAzQ` | `entity_2` |  |
| 19 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldx0G4fUxsNjPFc5` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fldwpfChFdd8hwJIj", "prefersSingleRecordLink": false}` |
| 20 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fldSg5ROpSzJ36BUH` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "flddPBRpUUBNrNMca", "prefersSingleRecordLink": false}` |
| 21 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldXoZTNp7oeUvtPi` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldGbbLsQNL7Wm9XG", "prefersSingleRecordLink": false}` |
| 22 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldYowTOB15uPCIb1` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldvN2Ga6a4ouzaqe", "prefersSingleRecordLink": false}` |
| 23 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldVcrDCpZay7SIzp` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fldru0Y9eigR1N7Cj", "prefersSingleRecordLink": false}` |
| 24 | `Payment Issues` | `multipleRecordLinks` | `payment_issues` | `jsonb` | `fldNcQyevZVx3xcmx` | `payment_issues` | `{"isReversed": false, "linkedTableId": "tblTZD1rDI5R83WH7", "inverseLinkFieldId": "fld0om2iPKm18yKVr", "prefersSingleRecordLink": false}` |
| 25 | `Commissons` | `multipleRecordLinks` | `commissons` | `jsonb` | `flduUPkinL2pAiPWJ` | `commissons` | `{"isReversed": false, "linkedTableId": "tblk3pZnkrLrJnioY", "inverseLinkFieldId": "fldQLa2sFiGVvbnly", "prefersSingleRecordLink": false}` |
| 26 | `Account Payables` | `multipleRecordLinks` | `account_payables` | `jsonb` | `fld3u9rqkqE9ubqJp` | `account_payables` | `{"isReversed": false, "linkedTableId": "tblYKANL0YbWmovfd", "inverseLinkFieldId": "fldilYSd8wUQFMlRR", "prefersSingleRecordLink": false}` |

## Income - Log (`tblCyzZpL5dqB2fdR`)

- Slug: `income_log`
- Postgres table: `income_log`
- Primary field ID: `fldYB1E2KhTTiWO87`
- Fields: 55
- Records: 54

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Income ID` | `multilineText` | `income_id` | `text` | `fldYB1E2KhTTiWO87` | `income_id` |  |
| 2 | `Transcation Date` | `date` | `transcation_date` | `date` | `fldBkmmg8VN0SqZJ3` | `transcation_date` | `{"dateFormat": {"name": "us", "format": "M/D/YYYY"}}` |
| 3 | `Income - Source` | `singleSelect` | `income_source` | `text` | `fldG49CWESwR4mcSl` | `income_source` | `{"choices": [{"id": "selx1X7jE2MDw16JT", "name": "Tucker LLC", "color": "blueLight2"}, {"id": "selP8z180yLde04nr", "name": "Dor L Door", "color": "cyanLight2"}, {"id": "selHZa5FT44WdA1lN", "name": "Alexandre Valois", "color": "tealLight2"}, {"id": "selu0TmUMD49qeHSv", "name": "", "color": "greenLight2"}, {"id": "selpMyeO7phgRLFnM", "name": "Relaxium", "color": "yellowLight2"}, {"id": "selRJBCLXKe2xIWWv", "name": "Krave Cut", "color": "orangeLight2"}, {"id": "selFGajXlS73DABb9", "name": "Maier", "color": "redLight2"}, {"id": "selcMsLTH9uymwD7C", "name": "Cryptan", "color": "pinkLight2"}, {"id": "selwBKx5qj8hUqWPY", "name": "COGA", "color": "purpleLight2"}, {"id": "sellfuSvHJFfm5Oih", "name": "Client Retainers", "color": "grayLight2"}, {"id": "selSVkAPm58t6zKf1", "name": "Searchific", "color": "blueLight1"}]}` |
| 4 | `Payment Processer` | `singleSelect` | `payment_processer` | `text` | `fldSjmCSfKrQiddo8` | `payment_processer` | `{"choices": [{"id": "selJwDagaRv4BU11m", "name": "Direct Deposit", "color": "blueLight2"}, {"id": "selhKJ3jStOPbsV1x", "name": "Wire", "color": "cyanLight2"}, {"id": "selvlCbnlBVgEQp3w", "name": "Stripe - LC ", "color": "tealLight2"}, {"id": "sel7CT03w2EXmKZXu", "name": "", "color": "greenLight2"}]}` |
| 5 | `Bank Accounts` | `singleSelect` | `bank_accounts` | `text` | `fldjOtxtLcsM2DhL3` | `bank_accounts` | `{"choices": [{"id": "selso8yHAqCpGQ9Xc", "name": "Wells Fargo", "color": "blueLight2"}, {"id": "selQpHj8yhFXwxuoT", "name": "", "color": "cyanLight2"}]}` |
| 6 | `Amount` | `number` | `amount` | `numeric` | `flds1nIAZHjas9LlS` | `amount` | `{"precision": 1}` |
| 7 | `Payment Type` | `singleSelect` | `payment_type` | `text` | `fldGnzA0KnElkme3d` | `payment_type` | `{"choices": [{"id": "sel7zZyPhHKx3OZXn", "name": "Distribution", "color": "blueLight2"}, {"id": "seloTT1jcNYAGvh2i", "name": "Invoice", "color": "cyanLight2"}, {"id": "selN7ThUPrQ67PSrD", "name": "Payroll", "color": "tealLight2"}, {"id": "selPYuHCfD9Uor1ls", "name": "Payout", "color": "greenLight2"}, {"id": "selzQhPrRyAYi3bcc", "name": "", "color": "yellowLight2"}]}` |
| 8 | `Product Type` | `singleSelect` | `product_type` | `text` | `fldxGQpX7VjO8DGSY` | `product_type` | `{"choices": []}` |
| 9 | `Product` | `singleLineText` | `product` | `text` | `fldwWKFlCdoXyxFF2` | `product` |  |
| 10 | `Date` | `singleLineText` | `date` | `text` | `fldZtRxsKGC3mes5H` | `date` |  |
| 11 | `Week` | `singleLineText` | `week` | `text` | `fldXP5eZ9i9qg56o3` | `week` |  |
| 12 | `Month` | `singleLineText` | `month` | `text` | `fldSU1xxDgByBpWAX` | `month` |  |
| 13 | `Role` | `singleLineText` | `role` | `text` | `flddJ1MM4lbIYeyzP` | `role` |  |
| 14 | `Cash Collected` | `singleLineText` | `cash_collected` | `text` | `fldwu4WkTU0x3qAcc` | `cash_collected` |  |
| 15 | `Revenue Generated` | `singleLineText` | `revenue_generated` | `text` | `fldCRp4XAiUHpLeU3` | `revenue_generated` |  |
| 16 | `Business Name` | `singleLineText` | `business_name` | `text` | `fldc3eYFnsDGzk9iU` | `business_name` |  |
| 17 | `Client Name` | `singleLineText` | `client_name` | `text` | `fldOF9wYDGJFna3fw` | `client_name` |  |
| 18 | `Phone Number` | `singleLineText` | `phone_number` | `text` | `fldFUtulIododuGCQ` | `phone_number` |  |
| 19 | `Email` | `singleLineText` | `email` | `text` | `fldihEkzVJtYf4sMK` | `email` |  |
| 20 | `Notes/Comments` | `singleLineText` | `notes_comments` | `text` | `fldelpimMstDalTg3` | `notes_comments` |  |
| 21 | `Sales Type` | `singleLineText` | `sales_type` | `text` | `fldO8o4atbNcNBepv` | `sales_type` |  |
| 22 | `Payment TypeS` | `singleLineText` | `payment_types` | `text` | `fldA2YOCo2GKsW3cA` | `payment_types` |  |
| 23 | `Payment Option` | `singleLineText` | `payment_option` | `text` | `fldA8Vl6OJk3ZeDBV` | `payment_option` |  |
| 24 | `Payment Terms` | `singleLineText` | `payment_terms` | `text` | `fld8hthOEqOouHGyk` | `payment_terms` |  |
| 25 | `Billing Address` | `singleLineText` | `billing_address` | `text` | `fldw9JwZ2SOGTIe3H` | `billing_address` |  |
| 26 | `Bank Name` | `singleLineText` | `bank_name` | `text` | `fldFaFWe3ztLVk0bK` | `bank_name` |  |
| 27 | `Transaction Number` | `singleLineText` | `transaction_number` | `text` | `fldRM86gmh8nSRP7x` | `transaction_number` |  |
| 28 | `File Attachments` | `singleLineText` | `file_attachments` | `text` | `fldDi4oVJ8bWcf40Y` | `file_attachments` |  |
| 29 | `Payroll Month` | `singleLineText` | `payroll_month` | `text` | `fldXmXOAVW5xIJY3c` | `payroll_month` |  |
| 30 | `Setter` | `singleLineText` | `setter` | `text` | `fldq4XigLYJr2kjJZ` | `setter` |  |
| 31 | `Commissions Setters` | `singleLineText` | `commissions_setters` | `text` | `fldkMFzHpMPtmED5f` | `commissions_setters` |  |
| 32 | `Closer` | `singleLineText` | `closer` | `text` | `fldyCjz9wtnWpyo6S` | `closer` |  |
| 33 | `Commissions Closers` | `singleLineText` | `commissions_closers` | `text` | `fldhbJijOROdVE2uJ` | `commissions_closers` |  |
| 34 | `Bank Accounts 2` | `multipleRecordLinks` | `bank_accounts_2` | `jsonb` | `fldlruwzEo5N1F9Z5` | `bank_accounts_2` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldbUiG27I3XaOs6l", "prefersSingleRecordLink": false}` |
| 35 | `View Standard Fields` | `checkbox` | `view_standard_fields` | `boolean` | `fldWU3Go6JkerIhxy` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 36 | `View Date Fields` | `checkbox` | `view_date_fields` | `boolean` | `fldBt8kVpvtm6PGAk` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 37 | `View KPI Fields` | `checkbox` | `view_kpi_fields` | `boolean` | `fldetHLtJCD4JumIf` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 38 | `View Formula Fields` | `checkbox` | `view_formula_fields` | `boolean` | `fldUMgCNgc3O47ZIz` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 39 | `View Agentic Fields` | `checkbox` | `view_agentic_fields` | `boolean` | `fldStd9QRbXHs8vLs` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 40 | `View ID Fields` | `checkbox` | `view_id_fields` | `boolean` | `fldFpqz4bU7QeMsBc` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 41 | `View Linked Fields` | `checkbox` | `view_linked_fields` | `boolean` | `fldwrmp0wH4A2BXZx` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 42 | `Reporting` | `singleLineText` | `reporting` | `text` | `fldNiIh3rCxjzf9Az` | `reporting` |  |
| 43 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldFEkM6BIOuDAJ2G` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldcH693TsWoQwnzX", "prefersSingleRecordLink": false}` |
| 44 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldWq0U60FCsjYF2i` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "flddWncRBV01OGm3N", "prefersSingleRecordLink": false}` |
| 45 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldit5Q54B7OWaBIY` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldHgypXPtY8njr9z", "prefersSingleRecordLink": false}` |
| 46 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fld6yQA7Q3jDxBMgp` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldnhmRCvtx9JVmHC", "prefersSingleRecordLink": false}` |
| 47 | `Income - Source 2` | `multipleRecordLinks` | `income_source_2` | `jsonb` | `fldk1p42JJfvnfyCV` | `income_source_2` | `{"isReversed": false, "linkedTableId": "tbl1BsEVShZxymkTy", "inverseLinkFieldId": "fld4i1JNAMsoanEtO", "prefersSingleRecordLink": false}` |
| 48 | `Done` | `checkbox` | `done` | `boolean` | `fldY2hqveaOKPMLJy` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 49 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fldl3GG4NwSfh9WaZ` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 50 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldvaTmprjvkcEKK8` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 51 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldLxiiI2KyEJptMO` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 52 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldBZkO9PI7OwHZn9` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fld0eT2nwI3zESNLq` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fld7RgRH2jYv9YvqO` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 55 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fldGJOq1olOBA00Zs` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Income - Source (`tbl1BsEVShZxymkTy`)

- Slug: `income_source`
- Postgres table: `income_source`
- Primary field ID: `fldMhW5p2ZEonmDFL`
- Fields: 24
- Records: 11

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Income Source ID` | `multilineText` | `income_source_id` | `text` | `fldMhW5p2ZEonmDFL` | `income_source_id` |  |
| 2 | `View Standard Fields` | `checkbox` | `view_standard_fields` | `boolean` | `fldiR399VRViuosHn` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 3 | `View Date Fields` | `checkbox` | `view_date_fields` | `boolean` | `fldwUb1yU3QDkoofT` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 4 | `View KPI Fields` | `checkbox` | `view_kpi_fields` | `boolean` | `fldqX92OD1kNpcHIL` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 5 | `View Formula Fields` | `checkbox` | `view_formula_fields` | `boolean` | `fldtdl0GJ6siIwrSs` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 6 | `View Agentic Fields` | `checkbox` | `view_agentic_fields` | `boolean` | `fldO6l0lfBV3W3GPt` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 7 | `View ID Fields` | `checkbox` | `view_id_fields` | `boolean` | `fldeJYYfvXyk0s0He` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 8 | `View Linked Fields` | `checkbox` | `view_linked_fields` | `boolean` | `fldcq1cjSFrdLmOAB` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 9 | `Reporting` | `singleLineText` | `reporting` | `text` | `fld3whN5vTtwZdRLr` | `reporting` |  |
| 10 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldnE8kHTlEtbnuEV` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldCvYf7h7FafRJRg", "prefersSingleRecordLink": false}` |
| 11 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldmNgkpWGGGcmKH9` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fldOlfLJbHiVfdgj1", "prefersSingleRecordLink": false}` |
| 12 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fldzgpYWt4BcV6ut7` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldVQDmmg4psjfYwR", "prefersSingleRecordLink": false}` |
| 13 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldULQpCPiptQTMpH` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fld2xNOFMQoYaQnTO", "prefersSingleRecordLink": false}` |
| 14 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldNW3CVKB7WaTdgm` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldtzai8xsNtrWRsH", "prefersSingleRecordLink": false}` |
| 15 | `Income - Log` | `multipleRecordLinks` | `income_log` | `jsonb` | `fld4i1JNAMsoanEtO` | `income_log` | `{"isReversed": false, "linkedTableId": "tblCyzZpL5dqB2fdR", "inverseLinkFieldId": "fldk1p42JJfvnfyCV", "prefersSingleRecordLink": false}` |
| 16 | `Account Recivables` | `multipleRecordLinks` | `account_recivables` | `jsonb` | `fld18uHdGROIs5hSW` | `account_recivables` | `{"isReversed": false, "linkedTableId": "tblXGqG0k50sIcqNT", "inverseLinkFieldId": "fldZ7JCIYmumpnNC3", "prefersSingleRecordLink": false}` |
| 17 | `Done` | `checkbox` | `done` | `boolean` | `fldWREXeBuQXTJ0UP` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 18 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fld20bkY2oJo8uFmt` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 19 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldXkx4FfabRLDLVK` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 20 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fld0WX6VJCW8xhGho` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 21 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldQ1dE1ShZzJtmbO` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 22 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldLUL5c5WdUMDhZ9` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 23 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldreqlDW32REBDMs` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 24 | `Done 8` | `checkbox` | `done_8` | `boolean` | `flduKlJsr7Gkgq9pa` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Ledger (`tbl5Z5l8Bn9rFv7ZX`)

- Slug: `ledger`
- Postgres table: `ledger`
- Primary field ID: `fldZROzzn4wBLqCJw`
- Fields: 22
- Records: 3

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Name` | `singleLineText` | `name` | `text` | `fldZROzzn4wBLqCJw` | `name` |  |
| 2 | `Reporting` | `singleLineText` | `reporting` | `text` | `fldmX44F96bUc3t3X` | `reporting` |  |
| 3 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `flds0AkOkELFMHAN0` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldqVGR5dK6xhDVGL", "prefersSingleRecordLink": false}` |
| 4 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fldy4arjAxxFNrpTS` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "flddAxzRRKaCN6Bgf", "prefersSingleRecordLink": false}` |
| 5 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldlfJ1qxCvnm5odi` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldjEGL0E4H7BTIht", "prefersSingleRecordLink": false}` |
| 6 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fld4TBK2hSeOhnHa7` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldNDrTB6v0lwJrsL", "prefersSingleRecordLink": false}` |
| 7 | `Income - Source` | `multipleRecordLinks` | `income_source` | `jsonb` | `fldOlfLJbHiVfdgj1` | `income_source` | `{"isReversed": false, "linkedTableId": "tbl1BsEVShZxymkTy", "inverseLinkFieldId": "fldmNgkpWGGGcmKH9", "prefersSingleRecordLink": false}` |
| 8 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `fldwpfChFdd8hwJIj` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "fldx0G4fUxsNjPFc5", "prefersSingleRecordLink": false}` |
| 9 | `Income - Log` | `multipleRecordLinks` | `income_log` | `jsonb` | `flddWncRBV01OGm3N` | `income_log` | `{"isReversed": false, "linkedTableId": "tblCyzZpL5dqB2fdR", "inverseLinkFieldId": "fldWq0U60FCsjYF2i", "prefersSingleRecordLink": false}` |
| 10 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldws6hLgFFidfNUH` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fldLd9BdTUyaqngFe", "prefersSingleRecordLink": false}` |
| 11 | `Payment Issues` | `multipleRecordLinks` | `payment_issues` | `jsonb` | `fldOJ7rKTKPgs26z8` | `payment_issues` | `{"isReversed": false, "linkedTableId": "tblTZD1rDI5R83WH7", "inverseLinkFieldId": "fldgWCCJWbLvYYBiK", "prefersSingleRecordLink": false}` |
| 12 | `Commissons` | `multipleRecordLinks` | `commissons` | `jsonb` | `fld8sUXUqA5M5QKLP` | `commissons` | `{"isReversed": false, "linkedTableId": "tblk3pZnkrLrJnioY", "inverseLinkFieldId": "fldsuXeHNBVTuMRT8", "prefersSingleRecordLink": false}` |
| 13 | `Account Payables` | `multipleRecordLinks` | `account_payables` | `jsonb` | `fldaq5FwxCuv1g8Zo` | `account_payables` | `{"isReversed": false, "linkedTableId": "tblYKANL0YbWmovfd", "inverseLinkFieldId": "fldtZKB1fYvznLYN8", "prefersSingleRecordLink": false}` |
| 14 | `Account Recivables` | `multipleRecordLinks` | `account_recivables` | `jsonb` | `fldjyinYWt9pqclaz` | `account_recivables` | `{"isReversed": false, "linkedTableId": "tblXGqG0k50sIcqNT", "inverseLinkFieldId": "fldieo6U4IVvbJZPw", "prefersSingleRecordLink": false}` |
| 15 | `Done` | `checkbox` | `done` | `boolean` | `fldI5QxTY6QqDeRAn` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 16 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fld7cDWEHFJmsWs8Q` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 17 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldmNKQnrqCyLwrV3` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 18 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fld5NjqqmKJ2owhUO` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 19 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldaJJVkpIkYlPEK6` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 20 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldOZevzhQErCMvcB` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 21 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldsckFWiSZmptjoO` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 22 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fldW0d9ZLMr0grpgN` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Payment Issues (`tblTZD1rDI5R83WH7`)

- Slug: `payment_issues`
- Postgres table: `payment_issues`
- Primary field ID: `fldbo48YIh0ltVQ8Y`
- Fields: 40
- Records: 1

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Name` | `multilineText` | `name` | `text` | `fldbo48YIh0ltVQ8Y` | `name` |  |
| 2 | `Date` | `multilineText` | `date` | `text` | `fldBf8YBrjq1GYoLH` | `date` |  |
| 3 | `Issue Status` | `multilineText` | `issue_status` | `text` | `fldltQBJyDxEjMVts` | `issue_status` |  |
| 4 | `Issue Type ` | `multilineText` | `issue_type` | `text` | `fldsS0yHuZQoHg3IH` | `issue_type` |  |
| 5 | `Link ` | `multilineText` | `link` | `text` | `fldtiPt06cUb9rKMf` | `link` |  |
| 6 | `First Name` | `multilineText` | `first_name` | `text` | `fldaZNs3n4HW5XvMP` | `first_name` |  |
| 7 | `Last Name` | `multilineText` | `last_name` | `text` | `fldUlarQWxYcvYqz2` | `last_name` |  |
| 8 | `Email Address` | `multilineText` | `email_address` | `text` | `fldhbMwY4r5FP8dWb` | `email_address` |  |
| 9 | `Phone Number` | `multilineText` | `phone_number` | `text` | `fldERwaq75ntITRSC` | `phone_number` |  |
| 10 | `Product Name` | `multilineText` | `product_name` | `text` | `fldU4UPvIGduPVzIe` | `product_name` |  |
| 11 | `Amount` | `multilineText` | `amount` | `text` | `fld5GXkp0u02kc0UV` | `amount` |  |
| 12 | `Payment Processer` | `multilineText` | `payment_processer` | `text` | `fldpyY1n20Quy79xt` | `payment_processer` |  |
| 13 | `Timestamp` | `multilineText` | `timestamp` | `text` | `fldTTbFAz5jGYffLL` | `timestamp` |  |
| 14 | `UTM Term` | `multilineText` | `utm_term` | `text` | `fldn85Xprl0qGL52y` | `utm_term` |  |
| 15 | `UTM Campaign` | `multilineText` | `utm_campaign` | `text` | `fldwfqDZFriczsh14` | `utm_campaign` |  |
| 16 | `UTM Medium` | `multilineText` | `utm_medium` | `text` | `fldglvLpd8qqXkpeO` | `utm_medium` |  |
| 17 | `UTM Content` | `multilineText` | `utm_content` | `text` | `fld5VP0HGu3uDKwxJ` | `utm_content` |  |
| 18 | `Traffic Type` | `multilineText` | `traffic_type` | `text` | `fldNSJjKrHIr85KaU` | `traffic_type` |  |
| 19 | `Lead Source ` | `multilineText` | `lead_source` | `text` | `fldFz5mbqLw69Cb76` | `lead_source` |  |
| 20 | `UTM Source` | `multilineText` | `utm_source` | `text` | `fldg0vANHGNAn010b` | `utm_source` |  |
| 21 | `Funnel ID` | `multilineText` | `funnel_id` | `text` | `fldeCgs87PP1yPRXN` | `funnel_id` |  |
| 22 | `Step ID` | `multilineText` | `step_id` | `text` | `fldf2NbA1vSmFpKK1` | `step_id` |  |
| 23 | `Payment Links` | `multilineText` | `payment_links` | `text` | `flduh2iExloauPKxd` | `payment_links` |  |
| 24 | `Invocies & Estimates` | `multilineText` | `invocies_and_estimates` | `text` | `fldwuc4Unxt8uTEsY` | `invocies_and_estimates` |  |
| 25 | `Reporting` | `singleLineText` | `reporting` | `text` | `fldCAgKuKz1epm8oY` | `reporting` |  |
| 26 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fldPHSY8OT1yaA2N4` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldKcyUFiykjRuFQt", "prefersSingleRecordLink": false}` |
| 27 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldgWCCJWbLvYYBiK` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fldOJ7rKTKPgs26z8", "prefersSingleRecordLink": false}` |
| 28 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fldL2G4D05h44JU5Q` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldaqQbRbeEvuIZqJ", "prefersSingleRecordLink": false}` |
| 29 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fld2N5e1ccDqml6E7` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldaKasmbvAc8pmo4", "prefersSingleRecordLink": false}` |
| 30 | `Payment Processors` | `multipleRecordLinks` | `payment_processors` | `jsonb` | `fldQGiKGUsNOg9fNm` | `payment_processors` | `{"isReversed": false, "linkedTableId": "tblDy3wopXph8G1hG", "inverseLinkFieldId": "fldRtINADp4TtAK9l", "prefersSingleRecordLink": false}` |
| 31 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `fld0om2iPKm18yKVr` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "fldNcQyevZVx3xcmx", "prefersSingleRecordLink": false}` |
| 32 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldVsyFpu65O5WcDw` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fldn157ZK9kLWC85S", "prefersSingleRecordLink": false}` |
| 33 | `Done` | `checkbox` | `done` | `boolean` | `fldN8mT5PAOOpRrDt` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 34 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fld6qYrLRsrVXXhbY` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 35 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldNSM3zEOkzLck8b` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 36 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldjsvHqp0o2k0sb7` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 37 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldhC7UDxyMEme4Ea` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 38 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fld0bPAz4f9OViXCb` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 39 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldKcLyqTqjrO4Lby` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 40 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fldha7RAblfgiy2Dp` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

## Payment Processors (`tblDy3wopXph8G1hG`)

- Slug: `payment_processors`
- Postgres table: `payment_processors`
- Primary field ID: `fldD6m1XVy6kxvfvb`
- Fields: 29
- Records: 13

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Name` | `singleLineText` | `name` | `text` | `fldD6m1XVy6kxvfvb` | `name` |  |
| 2 | `View Standard Fields` | `checkbox` | `view_standard_fields` | `boolean` | `fldsoPzgfDVQ78H7G` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 3 | `View Date Fields` | `checkbox` | `view_date_fields` | `boolean` | `fldlmClGz74mzjf7C` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 4 | `View KPI Fields` | `checkbox` | `view_kpi_fields` | `boolean` | `fldBzfQvmfLB6QaLz` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 5 | `View Formula Fields` | `checkbox` | `view_formula_fields` | `boolean` | `fldOBi4xlNCNioyW5` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 6 | `View Agentic Fields` | `checkbox` | `view_agentic_fields` | `boolean` | `fld8CBWkb9JoLXQxu` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 7 | `View ID Fields` | `checkbox` | `view_id_fields` | `boolean` | `fldzAPy5xZpRSJe6Q` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 8 | `View Linked Fields` | `checkbox` | `view_linked_fields` | `boolean` | `fldf6q9n35mUHm9fd` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 9 | `Reporting` | `singleLineText` | `reporting` | `text` | `fldvuDBn4Xnl4MObg` | `reporting` |  |
| 10 | `Entity` | `multipleRecordLinks` | `entity` | `jsonb` | `fld8Tp4kJnBboml3M` | `entity` | `{"isReversed": false, "linkedTableId": "tblhN2xTdZzuK0J3q", "inverseLinkFieldId": "fldtBM8nCUafrbrwq", "prefersSingleRecordLink": false}` |
| 11 | `Ledger` | `multipleRecordLinks` | `ledger` | `jsonb` | `fldNDrTB6v0lwJrsL` | `ledger` | `{"isReversed": false, "linkedTableId": "tbl5Z5l8Bn9rFv7ZX", "inverseLinkFieldId": "fld4TBK2hSeOhnHa7", "prefersSingleRecordLink": false}` |
| 12 | `Bank Accounts` | `multipleRecordLinks` | `bank_accounts` | `jsonb` | `fldsfUeEg2pMBMRsH` | `bank_accounts` | `{"isReversed": false, "linkedTableId": "tblKnfqizsTGdbvuf", "inverseLinkFieldId": "fldBBBR6IYvyAcgco", "prefersSingleRecordLink": false}` |
| 13 | `Cards` | `multipleRecordLinks` | `cards` | `jsonb` | `fldJ0pxsCwpUZV0f1` | `cards` | `{"isReversed": false, "linkedTableId": "tblQMA8QRxarbeAvX", "inverseLinkFieldId": "fldWZI5ZzNQONG50p", "prefersSingleRecordLink": false}` |
| 14 | `Income - Source` | `multipleRecordLinks` | `income_source` | `jsonb` | `fldtzai8xsNtrWRsH` | `income_source` | `{"isReversed": false, "linkedTableId": "tbl1BsEVShZxymkTy", "inverseLinkFieldId": "fldNW3CVKB7WaTdgm", "prefersSingleRecordLink": false}` |
| 15 | `Expense - Source` | `multipleRecordLinks` | `expense_source` | `jsonb` | `fldvN2Ga6a4ouzaqe` | `expense_source` | `{"isReversed": false, "linkedTableId": "tbl1wrsChesCZvJ03", "inverseLinkFieldId": "fldYowTOB15uPCIb1", "prefersSingleRecordLink": false}` |
| 16 | `Income - Log` | `multipleRecordLinks` | `income_log` | `jsonb` | `fldnhmRCvtx9JVmHC` | `income_log` | `{"isReversed": false, "linkedTableId": "tblCyzZpL5dqB2fdR", "inverseLinkFieldId": "fld6yQA7Q3jDxBMgp", "prefersSingleRecordLink": false}` |
| 17 | `Expense - Log` | `multipleRecordLinks` | `expense_log` | `jsonb` | `fldUdFkhvIRqJCmCF` | `expense_log` | `{"isReversed": false, "linkedTableId": "tblomTf98CfG55Mqc", "inverseLinkFieldId": "fldMnzjuDz2dRaW2h", "prefersSingleRecordLink": false}` |
| 18 | `Payment Issues` | `multipleRecordLinks` | `payment_issues` | `jsonb` | `fldRtINADp4TtAK9l` | `payment_issues` | `{"isReversed": false, "linkedTableId": "tblTZD1rDI5R83WH7", "inverseLinkFieldId": "fldQGiKGUsNOg9fNm", "prefersSingleRecordLink": false}` |
| 19 | `Commissons` | `multipleRecordLinks` | `commissons` | `jsonb` | `fldGysBVijUFRVigS` | `commissons` | `{"isReversed": false, "linkedTableId": "tblk3pZnkrLrJnioY", "inverseLinkFieldId": "flderB8nA6wW78DNN", "prefersSingleRecordLink": false}` |
| 20 | `Account Payables` | `multipleRecordLinks` | `account_payables` | `jsonb` | `fldzJA7OptnctdqRF` | `account_payables` | `{"isReversed": false, "linkedTableId": "tblYKANL0YbWmovfd", "inverseLinkFieldId": "fldvwM4O6iIBN35wy", "prefersSingleRecordLink": false}` |
| 21 | `Account Recivables` | `multipleRecordLinks` | `account_recivables` | `jsonb` | `fldtworxfEwhL5W0U` | `account_recivables` | `{"isReversed": false, "linkedTableId": "tblXGqG0k50sIcqNT", "inverseLinkFieldId": "fldBLCAQ16Bd2PLJe", "prefersSingleRecordLink": false}` |
| 22 | `Done` | `checkbox` | `done` | `boolean` | `fld29khWPUx3FE2Ga` | `done` | `{"icon": "check", "color": "greenBright"}` |
| 23 | `Done 2` | `checkbox` | `done_2` | `boolean` | `fldJ7yjWLqh8PhvHs` | `done_2` | `{"icon": "check", "color": "greenBright"}` |
| 24 | `Done 3` | `checkbox` | `done_3` | `boolean` | `fldSeKYPHIybGsBRu` | `done_3` | `{"icon": "check", "color": "greenBright"}` |
| 25 | `Done 4` | `checkbox` | `done_4` | `boolean` | `fldX3FCNlb5fezDVk` | `done_4` | `{"icon": "check", "color": "greenBright"}` |
| 26 | `Done 5` | `checkbox` | `done_5` | `boolean` | `fldCqGwfu0Hdq2cjC` | `done_5` | `{"icon": "check", "color": "greenBright"}` |
| 27 | `Done 6` | `checkbox` | `done_6` | `boolean` | `fldXYfpSUHHBcSXQx` | `done_6` | `{"icon": "check", "color": "greenBright"}` |
| 28 | `Done 7` | `checkbox` | `done_7` | `boolean` | `fldGdFyqxLWjOorTd` | `done_7` | `{"icon": "check", "color": "greenBright"}` |
| 29 | `Done 8` | `checkbox` | `done_8` | `boolean` | `fld1tTpHE3v6KEskT` | `done_8` | `{"icon": "check", "color": "greenBright"}` |

