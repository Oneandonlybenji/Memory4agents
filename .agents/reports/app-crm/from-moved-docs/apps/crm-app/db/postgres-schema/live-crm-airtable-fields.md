# Live CRM Airtable Field Catalog

Generated: 2026-04-27T19:37:08Z

Source: local Docker Postgres container `wa-aas-postgres`, database `wa_aas_db`, tables `crm_airtable.base_tables` and `crm_airtable.base_fields`.

Scope: all CRM Airtable metadata tables and fields currently loaded into local Postgres.

## Accounts -> Move to Creative (`tblUnZ9wxr3MvhquG`)

- Slug: `accounts_move_to_creative`
- Primary field ID: `fldPUA4scq4EzSZNQ`
- Fields: 60
- Included fields: 60

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Access` | `multilineText` | yes | `fldDK3hxzfaL0wxbB` | `access` |  |
| 2 | `Account ID` | `multilineText` | yes | `fldPUA4scq4EzSZNQ` | `account_id` |  |
| 3 | `Account Name ` | `multilineText` | yes | `fldoyG2WQAh7WAyUJ` | `account_name` |  |
| 4 | `Accounts` | `multipleRecordLinks` | yes | `fldIDzPoYls7nf6O6` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldH1VizbDg2ttxxt", "prefersSingleRecordLink": false}` |
| 5 | `Account SID` | `multilineText` | yes | `fldirCc9cm5KLeQX1` | `account_sid` |  |
| 6 | `Account Status` | `singleSelect` | yes | `fldAocuijipVKA4q8` | `account_status` | `{"choices": [{"id": "selnYTaK5wnyTRYfl", "name": "N/A", "color": "blueLight2"}, {"id": "selb0JghR68tUGs3r", "name": "", "color": "cyanLight2"}, {"id": "selPMviwVlqOZSrfm", "name": "Requested Access", "color": "tealLight2"}, {"id": "selnh9ExW2aFiAMEl", "name": "Active ", "color": "greenLight2"}]}` |
| 7 | `Account Type` | `singleSelect` | yes | `fldCp2R3w3YUHwelY` | `account_type` | `{"choices": [{"id": "selNHb7N1BqzwVW8S", "name": "N/A", "color": "blueLight2"}, {"id": "selRdBhsB8YHAvqao", "name": "IG Account ", "color": "cyanLight2"}, {"id": "selj01S4At1YPbXqB", "name": "FB Account ", "color": "tealLight2"}, {"id": "selM9xxm52NGjCVyG", "name": "GHL", "color": "greenLight2"}, {"id": "selYFs5i7EfyVpnmb", "name": "Domain ", "color": "yellowLight2"}, {"id": "selqYz0X8ALcXaNby", "name": "Meta Biz Manger", "color": "orangeLight2"}, {"id": "selW86B87KTCrtVCF", "name": "Meta Account ", "color": "redLight2"}, {"id": "selmJKYpjiUOfvW5j", "name": "Dataset ", "color": "pinkLight2"}, {"id": "seloshab4kLpIW8eJ", "name": "Payment Processer ", "color": "purpleLight2"}, {"id": "selyNViZvhGSNDGDl", "name": "Email ", "color": "grayLight2"}, {"id": "selRwFaSju5r0R1Yv", "name": "Phone ", "color": "blueLight1"}, {"id": "selZP9DfP0Zp2A7ld", "name": "", "color": "cyanLight1"}, {"id": "selCy0WIpPZWRbWGX", "name": "Lander Account ", "color": "tealLight1"}]}` |
| 8 | `Account Use` | `singleSelect` | yes | `fldUzutJ1AU5ynvIA` | `account_use` | `{"choices": [{"id": "selljg3DcVbIiWxqd", "name": "Template ", "color": "blueLight2"}, {"id": "selfOdlQTONk4fUVh", "name": "Internal Account ", "color": "cyanLight2"}, {"id": "selFcecNlMkhc9JEy", "name": "Client Account", "color": "tealLight2"}]}` |
| 9 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldfDVmFE2IzR3M0V` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldf2zz6uOTcd7i6F", "prefersSingleRecordLink": false}` |
| 10 | `Ad Account ` | `multilineText` | yes | `fldGPnrQttkUghcqC` | `ad_account` |  |
| 11 | `Agreements` | `multipleRecordLinks` | yes | `fld2X7b7oDjsHFF0U` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldzRSe3dKbcFs3Sj", "prefersSingleRecordLink": false}` |
| 12 | `Channels` | `multilineText` | yes | `fldWFWCg7Y0zgZW9k` | `channels` |  |
| 13 | `Channels 2` | `multipleRecordLinks` | yes | `fldxVbjxWOwEW2pUq` | `channels_2` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldmTupsdjBXNRGe1", "prefersSingleRecordLink": false}` |
| 14 | `Clients` | `multipleRecordLinks` | yes | `fldIHNZOlBNhPVNfA` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldy87DJnGOGgeYWw", "prefersSingleRecordLink": false}` |
| 15 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldtZImO63cX5FTT6` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldP819eBOPxeepxA", "prefersSingleRecordLink": false}` |
| 16 | `Companies` | `multipleRecordLinks` | yes | `fld3orvbaJqYMJasC` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldCptkYKbPf9qD6y", "prefersSingleRecordLink": false}` |
| 17 | `Companies 2` | `multipleRecordLinks` | yes | `fldC4UP8pEh5c2dql` | `companies_2` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldHSwJO2rqj6elFA", "prefersSingleRecordLink": false}` |
| 18 | `Contacts` | `multipleRecordLinks` | yes | `fldYCjBJ9z6wew34s` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldTECpf4wo3cJXyU", "prefersSingleRecordLink": false}` |
| 19 | `Conversations` | `multipleRecordLinks` | yes | `fldlU4nYZRmFnKEa6` | `conversations` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldxFmM9nCRjQJj4c", "prefersSingleRecordLink": false}` |
| 20 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldEEFEQR7Cx6wUM0` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldoTGVXYbYe2Ghbg", "prefersSingleRecordLink": false}` |
| 21 | `Creatives` | `singleSelect` | yes | `fldKSvXhUjc5IuZlp` | `creatives` | `{"choices": [{"id": "sel1UrbooussDG8wU", "name": "", "color": "blueLight2"}, {"id": "sele0rEyHkEEOTprG", "name": "P1 -  V000.000.001,P1 -  V000.000.002,P1 -  V000.000.003,P2 -  V000.000.001,P2 -  V000.000.002,P2 -  V000.000.003,P3 -  V000.000.001,P3-  V000.000.002,P3 -  V000.000.003", "color": "cyanLight2"}]}` |
| 22 | `Deals` | `multipleRecordLinks` | yes | `fld5nYC0717he58G1` | `deals` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fld55vgwk35xYuioV", "prefersSingleRecordLink": false}` |
| 23 | `Deals 2` | `multipleRecordLinks` | yes | `fldqPIYAslq4epgvR` | `deals_2` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fld969954vnZQfuqt", "prefersSingleRecordLink": false}` |
| 24 | `Events` | `multipleRecordLinks` | yes | `fld7w3yJFVVVyudiw` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fld8f1SlWqaPesCep", "prefersSingleRecordLink": false}` |
| 25 | `From field: Accounts` | `multipleRecordLinks` | yes | `fldH1VizbDg2ttxxt` | `from_field_accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldIDzPoYls7nf6O6", "prefersSingleRecordLink": false}` |
| 26 | `Instagram Account Name` | `multilineText` | yes | `fldm61IbZqIDUrbQZ` | `instagram_account_name` |  |
| 27 | `Link ` | `multilineText` | yes | `fldDBJXCFJWM01OdF` | `link` |  |
| 28 | `Locations` | `multipleRecordLinks` | yes | `fldjjblhKqmuLhOPW` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldzO49jxPeJ8ZHaN", "prefersSingleRecordLink": false}` |
| 29 | `Login` | `multilineText` | yes | `fldphudm21YUSehD7` | `login` |  |
| 30 | `Messaging Service` | `multilineText` | yes | `fldkKpD7qRfo76rg7` | `messaging_service` |  |
| 31 | `Niche` | `multipleRecordLinks` | yes | `fldoFvABnBjDSwzC2` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldFm5AK1CHz0snKQ", "prefersSingleRecordLink": false}` |
| 32 | `Offers` | `multipleRecordLinks` | yes | `fldeFan1ZLP0qkgC2` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldedWzPMivPPqCUK", "prefersSingleRecordLink": false}` |
| 33 | `Page Account ID` | `multilineText` | yes | `fldeUwBGa2bsMmp0U` | `page_account_id` |  |
| 34 | `Page Ownership ` | `multilineText` | yes | `fldMLrF4jWaRlb46C` | `page_ownership` |  |
| 35 | `Pages` | `multilineText` | yes | `fldNXk3ai3LWSOKAs` | `pages` |  |
| 36 | `Password` | `multilineText` | yes | `fldKEPDvOStdkFlgs` | `password` |  |
| 37 | `Phone` | `multilineText` | yes | `fldPP60LfleXRjzlh` | `phone` |  |
| 38 | `Pixels` | `multilineText` | yes | `fldzyae0n1qi86USe` | `pixels` |  |
| 39 | `Posts` | `multipleRecordLinks` | yes | `fldV8capqUuvyxCxq` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldI336LG2VelYQa8", "prefersSingleRecordLink": false}` |
| 40 | `Posts copy` | `multipleRecordLinks` | yes | `fldqjbA11urO02cDj` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldde2wnhCSxNtqg1", "prefersSingleRecordLink": false}` |
| 41 | `Properties` | `multipleRecordLinks` | yes | `fldk2PUvvSZ0kG2LS` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldhiV1nzwjFoHphK", "prefersSingleRecordLink": false}` |
| 42 | `Reporting` | `multipleRecordLinks` | yes | `fldMzGrJN9umlCAzA` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldlIyuXSQtlKGOVn", "prefersSingleRecordLink": false}` |
| 43 | `Research` | `multipleRecordLinks` | yes | `fldmbU5nPL7dt8dr4` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fld5FdlS2RdF5m519", "prefersSingleRecordLink": false}` |
| 44 | `Resource Type ` | `singleSelect` | yes | `fldQp2OH2h1JBj14V` | `resource_type` | `{"choices": [{"id": "selqeZid8IOkjHE3q", "name": "", "color": "blueLight2"}, {"id": "selDhzdO4QyeR37i0", "name": "Resource Type", "color": "cyanLight2"}, {"id": "sely54RDRPGwMxK4S", "name": "COMMUNICATIONS", "color": "tealLight2"}, {"id": "selVwooEW3ZkJBZqE", "name": "SCHEDULING LINKS", "color": "greenLight2"}, {"id": "sel3JdRDN6JrsUMpi", "name": "PLATFORMS", "color": "yellowLight2"}]}` |
| 45 | `SMTP Email` | `multilineText` | yes | `fldCy3oVfbteZnPaq` | `smtp_email` |  |
| 46 | `Software` | `multilineText` | yes | `fld8tqp9jbiAV1NE4` | `software` |  |
| 47 | `Sources` | `multipleRecordLinks` | yes | `fldaPkhQuDNhjZ5IA` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fld6F7h6LcJdKUSst", "prefersSingleRecordLink": false}` |
| 48 | `Tracking Code Added` | `multilineText` | yes | `fldGrNKUl2U5eKJXK` | `tracking_code_added` |  |
| 49 | `Twilio Number` | `multilineText` | yes | `fldYxjhyVVI7PF8ll` | `twilio_number` |  |
| 50 | `Units` | `multipleRecordLinks` | yes | `fldOQgBQulFkDVAFz` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldGKAgBNVGtY1Vfj", "prefersSingleRecordLink": false}` |
| 51 | `URL` | `multilineText` | yes | `fldGvP65bHmLlh4h7` | `url` |  |
| 52 | `View Agentic Fields` | `checkbox` | yes | `fldTJz2qQOlIOkErl` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `View Count Fields` | `checkbox` | yes | `fldSJOD2hA2Ja1YCH` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `View Date Fields` | `checkbox` | yes | `fldTfFPX5Xct3FFCs` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 55 | `View Formula Fields` | `checkbox` | yes | `fldQegvlR8fHyFME8` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 56 | `View ID Fields` | `checkbox` | yes | `fldhyA3IwPypVU3EP` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 57 | `View Info Fields` | `checkbox` | yes | `fldWiVrStE5kAhhB6` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 58 | `View KPI Fields` | `checkbox` | yes | `fldEOmdce57FZ4ETE` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 59 | `View Linked Fields` | `checkbox` | yes | `fld3cCDAPWdQXUY0T` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 60 | `View Standard Fields` | `checkbox` | yes | `fldCut88ttJphbsSx` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Activity -  Log (`tbltYNXmH8FzT3dGd`)

- Slug: `activity_log`
- Primary field ID: `fldAbsBjz1PFCwVqD`
- Fields: 49
- Included fields: 49

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldf2zz6uOTcd7i6F` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldfDVmFE2IzR3M0V", "prefersSingleRecordLink": false}` |
| 2 | `Activity Date` | `date` | yes | `fld5K7xgGS3zM8RFK` | `activity_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 3 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldUmwR2OS8xx3uOj` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fld15y0uDsa7PveBf", "prefersSingleRecordLink": false}` |
| 4 | `Agreements` | `multipleRecordLinks` | yes | `fldYHgY2Xz7v8b5sj` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldrrJoct5KjxjEL7", "prefersSingleRecordLink": false}` |
| 5 | `Channels` | `multipleRecordLinks` | yes | `fld5mhhLYbvqJtd5K` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldOWSKozEnxT23kA", "prefersSingleRecordLink": false}` |
| 6 | `Clients` | `multipleRecordLinks` | yes | `fld6ZiW5hBawem21q` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldW8dnzP6zy97737", "prefersSingleRecordLink": false}` |
| 7 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldgbtUnOn6uJVz4I` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldOCUb1x5c9QCG2i", "prefersSingleRecordLink": false}` |
| 8 | `Companies` | `multipleRecordLinks` | yes | `fldZDEnQSezHKYIcj` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldFpk6EM23gN4CbB", "prefersSingleRecordLink": false}` |
| 9 | `Contacts` | `multipleRecordLinks` | yes | `fldWpzRVtyjLKqRCS` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldichfPUGwAGfzvA", "prefersSingleRecordLink": false}` |
| 10 | `Conversations  - Log` | `multipleRecordLinks` | yes | `fldoNJ0rgYH1BO4xk` | `conversations_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldCUzEn4Tku9QSWM", "prefersSingleRecordLink": false}` |
| 11 | `Conversion - Log` | `multipleRecordLinks` | yes | `fld7BEuhEjqZNCisQ` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fld5bAnMxOFzZlOjW", "prefersSingleRecordLink": false}` |
| 12 | `conversions` | `number` | yes | `fldRWnf9odgOqbp6H` | `conversions` | `{"precision": 0}` |
| 13 | `Created Date` | `date` | yes | `fldLm4Fth7MAFAMcC` | `created_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 14 | `cta_clicks` | `number` | yes | `fldXwUgbSI7UmNQ3X` | `cta_clicks` | `{"precision": 0}` |
| 15 | `Deals` | `multipleRecordLinks` | yes | `fldUoTslBGVRQh4uZ` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldT8uHuosTLwHqwX", "prefersSingleRecordLink": false}` |
| 16 | `duration_sec` | `number` | yes | `fld58ps1jzQ5MuTY3` | `duration_sec` | `{"precision": 0}` |
| 17 | `Enhanced Status` | `singleSelect` | yes | `fldlefePHfOv3OwIJ` | `enhanced_status` | `{"choices": [{"id": "sel5L4xZ4Wskqu9gG", "name": "Active", "color": "blueLight2"}, {"id": "seltuUDbQRfna4shQ", "name": "Inactive", "color": "cyanLight2"}, {"id": "sell0Q3W0iHRQzgSQ", "name": "Pending", "color": "tealLight2"}, {"id": "selyXAmJ5Bl8nfAtQ", "name": "Paused", "color": "greenLight2"}, {"id": "selWNbCV2M731NPYX", "name": "At Risk", "color": "yellowLight2"}, {"id": "selp2LSQM4P3MW72N", "name": "Onboarding", "color": "orangeLight2"}, {"id": "selmxVJyNPfMBBQ4s", "name": "Prospect", "color": "redLight2"}, {"id": "selpKXRxuFs6tsPl7", "name": "Churned", "color": "pinkLight2"}, {"id": "selvRM5TkLketekqK", "name": "Client Success", "color": "purpleLight2"}, {"id": "selib2NueLD0DyhNk", "name": "Renewal Due", "color": "grayLight2"}, {"id": "sellfMhwnuVAgxPgg", "name": "Needs Attention", "color": "blueLight1"}]}` |
| 18 | `Events` | `multipleRecordLinks` | yes | `fldM9BtusnFYXxy7S` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldOzcK711wmIQq55", "prefersSingleRecordLink": false}` |
| 19 | `Formula: Duration Minutes` | `formula` | yes | `fldjK6vFCJ8UXdIxt` | `formula_duration_minutes` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "({fld58ps1jzQ5MuTY3} / 60)", "isValid": true, "referencedFieldIds": ["fld58ps1jzQ5MuTY3"]}` |
| 20 | `Formula: Is Active & Needs Review` | `formula` | yes | `fldimQBuB9JHQQWXb` | `formula_is_active_and_needs_review` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "IF(AND({fld5TRDiFSU5kS1aI} = 'Active', {fldlefePHfOv3OwIJ} = 'Needs Attention'), 1, 0)", "isValid": true, "referencedFieldIds": ["fld5TRDiFSU5kS1aI", "fldlefePHfOv3OwIJ"]}` |
| 21 | `Formula: Revenue Per Conversion` | `formula` | yes | `fldU9h6zTYIU9CiAL` | `formula_revenue_per_conversion` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "IF({fldRWnf9odgOqbp6H} > 0, {fldO1uXsuhr7wBYi5} / {fldRWnf9odgOqbp6H}, BLANK())", "isValid": true, "referencedFieldIds": ["fldRWnf9odgOqbp6H", "fldO1uXsuhr7wBYi5"]}` |
| 22 | `From field: Activity -  Log` | `multipleRecordLinks` | yes | `fld15y0uDsa7PveBf` | `from_field_activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldUmwR2OS8xx3uOj", "prefersSingleRecordLink": false}` |
| 23 | `identity_id` | `multilineText` | yes | `fld7YLu20Yj9gRxlM` | `identity_id` |  |
| 24 | `Last Modified Date` | `date` | yes | `fldBboMjaGYwK2yOY` | `last_modified_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 25 | `Locations` | `multipleRecordLinks` | yes | `fldv80KhZ4eyUqmIn` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldtj3hl8YgzuIi8k", "prefersSingleRecordLink": false}` |
| 26 | `Niche` | `multipleRecordLinks` | yes | `fldoSt6rTJMv1ZO0g` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fld6XmqKSW4NyGjHj", "prefersSingleRecordLink": false}` |
| 27 | `Offers` | `multipleRecordLinks` | yes | `fldxmuruGhLwS63La` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldqKyLDI8zv3litV", "prefersSingleRecordLink": false}` |
| 28 | `page_views` | `number` | yes | `fldWTr0ZIOQCV8Rfi` | `page_views` | `{"precision": 0}` |
| 29 | `Posts` | `multipleRecordLinks` | yes | `fldFHzEfSAkr81fT4` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldXGunv2p68gy9M5", "prefersSingleRecordLink": false}` |
| 30 | `Posts copy` | `multipleRecordLinks` | yes | `fldaSy4RtahKAwPZX` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldsRtN7DZ3rI3JSY", "prefersSingleRecordLink": false}` |
| 31 | `Properties` | `multipleRecordLinks` | yes | `fldgfcXnq0yqGkNPX` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldWnbUY7CNsXL742", "prefersSingleRecordLink": false}` |
| 32 | `Reporting` | `multipleRecordLinks` | yes | `fldkOxOQWgA1SZC0b` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldYkfaULDsi2KEek", "prefersSingleRecordLink": false}` |
| 33 | `Research` | `multipleRecordLinks` | yes | `fldwUwVzJVsabtIeO` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldpKajCddDPxTzfn", "prefersSingleRecordLink": false}` |
| 34 | `revenue` | `number` | yes | `fldO1uXsuhr7wBYi5` | `revenue` | `{"precision": 0}` |
| 35 | `session_end` | `dateTime` | yes | `fldirSLILJvN578se` | `session_end` | `{"timeZone": "client", "dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}, "timeFormat": {"name": "24hour", "format": "HH:mm"}}` |
| 36 | `session_id` | `multilineText` | yes | `fldAbsBjz1PFCwVqD` | `session_id` |  |
| 37 | `session_start` | `dateTime` | yes | `fld897sWI8OpD3YD8` | `session_start` | `{"timeZone": "client", "dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}, "timeFormat": {"name": "24hour", "format": "HH:mm"}}` |
| 38 | `Sources` | `multipleRecordLinks` | yes | `fldKBFv1xuBc4IOcr` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldYHtHB8PVJ3QyyN", "prefersSingleRecordLink": false}` |
| 39 | `Status` | `singleSelect` | yes | `fld5TRDiFSU5kS1aI` | `status` | `{"choices": [{"id": "sel52p96iaf6JEczT", "name": "Active", "color": "blueLight2"}, {"id": "seluLtYhFkBshRoSN", "name": "Inactive", "color": "cyanLight2"}, {"id": "sel9T2kUuyYjyX0iC", "name": "Pending", "color": "tealLight2"}, {"id": "selK5jwpG6eh67qiz", "name": "Paused", "color": "greenLight2"}, {"id": "seldzHA6PI6IrC4xh", "name": "Complete", "color": "yellowLight2"}, {"id": "selFMg6pNxhRaIi2Y", "name": "Needs Review", "color": "orangeLight2"}]}` |
| 40 | `Units` | `multipleRecordLinks` | yes | `fldCee5k9GuNLhCvT` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldlZJwvXYBiHdtut", "prefersSingleRecordLink": false}` |
| 41 | `View Agentic Fields` | `checkbox` | yes | `fld1eQYk4W4sWjeK5` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 42 | `View Count Fields` | `checkbox` | yes | `fldzREfPHWlElpEpI` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 43 | `View Date Fields` | `checkbox` | yes | `flddtFDn9WKUQixpy` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 44 | `View Formula Fields` | `checkbox` | yes | `fld4lidnzmrwxSmFB` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 45 | `View ID Fields` | `checkbox` | yes | `fldAmordpWfEwE2Pi` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 46 | `View Info Fields` | `checkbox` | yes | `fldnrvO2dD7L6Dw24` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 47 | `View KPI Fields` | `checkbox` | yes | `fldkGTuUafl03j5gd` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 48 | `View Linked Fields` | `checkbox` | yes | `fldy2kRRmqOT4dcNS` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 49 | `View Standard Fields` | `checkbox` | yes | `fldGwr5mMeGYz4t5z` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Agreements (`tbl0I6eIf7LCuKwv5`)

- Slug: `agreements`
- Primary field ID: `fldip5ARPhnoCtmKj`
- Fields: 70
- Included fields: 70

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fld55vgwk35xYuioV` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fld5nYC0717he58G1", "prefersSingleRecordLink": false}` |
| 2 | `Accounts 2` | `multipleRecordLinks` | yes | `fldzRSe3dKbcFs3Sj` | `accounts_2` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fld2X7b7oDjsHFF0U", "prefersSingleRecordLink": false}` |
| 3 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldrrJoct5KjxjEL7` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldYHgY2Xz7v8b5sj", "prefersSingleRecordLink": false}` |
| 4 | `Agreements` | `multipleRecordLinks` | yes | `fldosHl4TUjldpzrP` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldBxm5Mrr0QzIZ7P", "prefersSingleRecordLink": false}` |
| 5 | `Amendments ` | `multilineText` | yes | `fldm4aLZGobhcVSxt` | `amendments` |  |
| 6 | `Approval Date` | `date` | yes | `fld6AOFv1MHFqi98C` | `approval_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 7 | `Assets` | `multilineText` | yes | `fldiiuRYv4d51MTo3` | `assets` |  |
| 8 | `Brands` | `multilineText` | yes | `fldHNbGzf8ZSiKbc0` | `brands` |  |
| 9 | `Channels` | `multipleRecordLinks` | yes | `fld7eTjsY6HokmZDt` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fld23xjGaUItBpvoq", "prefersSingleRecordLink": false}` |
| 10 | `Clients` | `multipleRecordLinks` | yes | `fldtmjlL6Ben9dyjJ` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldkkCV7EEysYV4Qf", "prefersSingleRecordLink": false}` |
| 11 | `Clients 2` | `multipleRecordLinks` | yes | `fldBUd73WEFR6jGc2` | `clients_2` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldj7Cu8hkgOfqz60", "prefersSingleRecordLink": false}` |
| 12 | `Clients 3` | `multipleRecordLinks` | yes | `fldHQ0RgXXcvUM4ue` | `clients_3` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldMiXKbUKDeKgmDc", "prefersSingleRecordLink": false}` |
| 13 | `Communication Log` | `singleLineText` | yes | `fldhRRpI8Txnh2eTc` | `communication_log` |  |
| 14 | `Communication Matrix` | `multipleRecordLinks` | yes | `flddwWMP42ey4BiQ6` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldZx5bod47SM4NdI", "prefersSingleRecordLink": false}` |
| 15 | `Communication Matrix 2` | `multipleRecordLinks` | yes | `fldlZ7LJks3WtHlZW` | `communication_matrix_2` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldjsD9HAO8857kBm", "prefersSingleRecordLink": false}` |
| 16 | `Companies` | `multipleRecordLinks` | yes | `fldQNij80ife0Vo4w` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldP3ZpPvHUdISR0c", "prefersSingleRecordLink": false}` |
| 17 | `Companies 2` | `multipleRecordLinks` | yes | `fldVZZaz4xZwQg9kF` | `companies_2` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldIyYFgcIx1iMu0a", "prefersSingleRecordLink": false}` |
| 18 | `Contacts` | `multipleRecordLinks` | yes | `fldy35wEzHAQUkVzK` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldJZNUAL6LYtphsz", "prefersSingleRecordLink": false}` |
| 19 | `Conversations` | `multipleRecordLinks` | yes | `fldPLkcQq3lqAv3aq` | `conversations` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldEJATy8qEvNO96J", "prefersSingleRecordLink": false}` |
| 20 | `Conversion - Log` | `multipleRecordLinks` | yes | `flddGufk9oWTHfuAo` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldfGLGUOppOGcX8N", "prefersSingleRecordLink": false}` |
| 21 | `Date Signed` | `date` | yes | `fldyzlrXWSoOgU6KD` | `date_signed` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 22 | `Deal Name` | `multilineText` | yes | `fldip5ARPhnoCtmKj` | `deal_name` |  |
| 23 | `Deals` | `multipleRecordLinks` | yes | `fldl1wTNujVIhYvA2` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldouPce9mojOJ5bS", "prefersSingleRecordLink": false}` |
| 24 | `Directory` | `multilineText` | yes | `fld0t9AP73xJw0eoU` | `directory` |  |
| 25 | `Doc Type` | `singleSelect` | yes | `fldaNQFj1MUfjZ47f` | `doc_type` | `{"choices": [{"id": "selrmxYO9skIMEHSQ", "name": "Template", "color": "blueLight2"}]}` |
| 26 | `Events` | `multipleRecordLinks` | yes | `fldLFeG2cNlFTQ1nA` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fld8rusZWk06nkBl0", "prefersSingleRecordLink": false}` |
| 27 | `Expiry Date` | `date` | yes | `fldPAAOAYPn4BXfwB` | `expiry_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 28 | `Folder` | `multilineText` | yes | `fldZx4A0qJOGkqfQZ` | `folder` |  |
| 29 | `From field: Agreements` | `multipleRecordLinks` | yes | `fldBxm5Mrr0QzIZ7P` | `from_field_agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldosHl4TUjldpzrP", "prefersSingleRecordLink": false}` |
| 30 | `Invocies & Estimates` | `singleLineText` | yes | `fldjaNcXiKCLIMeQC` | `invocies_and_estimates` |  |
| 31 | `Job Description` | `multilineText` | yes | `fldiqav6yNjAxeBYu` | `job_description` |  |
| 32 | `Job Offer` | `multilineText` | yes | `fldyXfahORPpD5HCl` | `job_offer` |  |
| 33 | `Jurisdiction ` | `multilineText` | yes | `fldom8BxPZja2NGtR` | `jurisdiction` |  |
| 34 | `Link` | `multilineText` | yes | `fld25cuAr8mfa0BER` | `link` |  |
| 35 | `Locations` | `multipleRecordLinks` | yes | `fldfQjKCuLKo53JMd` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldfImL2OzHnbUPkb", "prefersSingleRecordLink": false}` |
| 36 | `Niche` | `multipleRecordLinks` | yes | `fldjpgaSTrCdYGENR` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldHkM8qtSeoiWAdB", "prefersSingleRecordLink": false}` |
| 37 | `Offer` | `multilineText` | yes | `fldr3zYQi6jqBc60W` | `offer` |  |
| 38 | `Offers` | `multipleRecordLinks` | yes | `fldGsQE1GcXTpaamR` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldfHTjk0aVC9NicW", "prefersSingleRecordLink": false}` |
| 39 | `Offers 2` | `multipleRecordLinks` | yes | `fld4i2hPi94CkZr7c` | `offers_2` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldw2FFlYtzuL64uy", "prefersSingleRecordLink": false}` |
| 40 | `Onboarding Date` | `date` | yes | `fldoBLOuolT7u33KX` | `onboarding_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 41 | `Onboarding Doc` | `multilineText` | yes | `fldbuD2apR4yriQsC` | `onboarding_doc` |  |
| 42 | `Partnership Agreement` | `multilineText` | yes | `fldicogfK8aXoFdoB` | `partnership_agreement` |  |
| 43 | `Payment Links` | `singleLineText` | yes | `fld2KAth0wwxK0efW` | `payment_links` |  |
| 44 | `Posts` | `multipleRecordLinks` | yes | `fldh2U8yhdPkj7Ll8` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldgEc7nqfnlLI8tm", "prefersSingleRecordLink": false}` |
| 45 | `Posts copy` | `multipleRecordLinks` | yes | `fldMdTyaSNMDLClr1` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldLPbxZ1PkEddIzf", "prefersSingleRecordLink": false}` |
| 46 | `Product` | `multilineText` | yes | `fldjkgrlpHgG7SFX9` | `product` |  |
| 47 | `Projects` | `multilineText` | yes | `fldmXHNs61TvEOB5z` | `projects` |  |
| 48 | `Properties` | `multipleRecordLinks` | yes | `fldF2JbAw6Y6iEO6E` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldM1xT9LL2sSJU2j", "prefersSingleRecordLink": false}` |
| 49 | `Reporting` | `multipleRecordLinks` | yes | `fldARWWTLMjpmC3q7` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldiEcK6Bue43Zvoj", "prefersSingleRecordLink": false}` |
| 50 | `Reporting 2` | `multipleRecordLinks` | yes | `fldkhP9nMAEphxUlh` | `reporting_2` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldPgcDoM7gZTQvz4", "prefersSingleRecordLink": false}` |
| 51 | `Research` | `multipleRecordLinks` | yes | `fldWlcgzjGNa0TIbz` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldhimgNTmfgVdTXP", "prefersSingleRecordLink": false}` |
| 52 | `Revision Date` | `date` | yes | `flddLh7EQRLxGGAEu` | `revision_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 53 | `Send Date` | `date` | yes | `fldyvBFMOPAV6rbdR` | `send_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 54 | `Service Agreement` | `multilineText` | yes | `flddswUAYkBEV6BB1` | `service_agreement` |  |
| 55 | `Services` | `singleLineText` | yes | `fldnlqAkA3Sp3RYp4` | `services` |  |
| 56 | `Software` | `multilineText` | yes | `fldCTrunacGyzqnjF` | `software` |  |
| 57 | `SOP` | `multilineText` | yes | `fldyDytT09Ztuv5KL` | `sop` |  |
| 58 | `Sources` | `multipleRecordLinks` | yes | `fldPcvAvJt9FX50zv` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldClWzBep76GKG7x", "prefersSingleRecordLink": false}` |
| 59 | `Status ` | `singleSelect` | yes | `fldHC8opUdUVsNMuO` | `status` | `{"choices": [{"id": "selTtwxZv2sCOkmUE", "name": "Active ", "color": "blueLight2"}]}` |
| 60 | `Termination Clause ` | `multilineText` | yes | `fld5LE9iVpzqdMCqb` | `termination_clause` |  |
| 61 | `Units` | `multipleRecordLinks` | yes | `fldNWnFT7Jj29nOY2` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldZ4ABKRmi4OLIZ8", "prefersSingleRecordLink": false}` |
| 62 | `View Agentic Fields` | `checkbox` | yes | `fldSvV1iq5wezgeeB` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 63 | `View Count Fields` | `checkbox` | yes | `fldYeJGkmVLt0ElKz` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 64 | `View Date Fields` | `checkbox` | yes | `fldd8AfjPsfX9cwFn` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 65 | `View Formula Fields` | `checkbox` | yes | `fld0AbpRmM6L8B8nw` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 66 | `View ID Fields` | `checkbox` | yes | `fldRTxKMLR9MZmeAR` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 67 | `View Info Fields` | `checkbox` | yes | `fldjnYC4RmMPGB3oD` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 68 | `View KPI Fields` | `checkbox` | yes | `fldVNNWpMw6slcGxz` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 69 | `View Linked Fields` | `checkbox` | yes | `fldYteknMtG6FMIVS` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 70 | `View Standard Fields` | `checkbox` | yes | `fld7z9DXTGFsglCqw` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## <- Channels (Merge with Sources) (`tbltjH9XKmUVQnFDF`)

- Slug: `channels_merge_with_sources`
- Primary field ID: `fldBxGWsRAiLrkKmq`
- Fields: 38
- Included fields: 38

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldmTupsdjBXNRGe1` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldxVbjxWOwEW2pUq", "prefersSingleRecordLink": false}` |
| 2 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldOWSKozEnxT23kA` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fld5mhhLYbvqJtd5K", "prefersSingleRecordLink": false}` |
| 3 | `Agreements` | `multipleRecordLinks` | yes | `fld23xjGaUItBpvoq` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fld7eTjsY6HokmZDt", "prefersSingleRecordLink": false}` |
| 4 | `Channels` | `multipleRecordLinks` | yes | `fld5RPDyZ8JHkRCWw` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fld1eqKjWWar65NJW", "prefersSingleRecordLink": false}` |
| 5 | `Channel Type` | `singleSelect` | yes | `fldddGs8VlYqcdMqz` | `channel_type` | `{"choices": [{"id": "selBOimRrSga13AvU", "name": "Paid Traffic ", "color": "yellowLight2"}, {"id": "sel9kvCoG4wM0DccE", "name": "Lander", "color": "tealLight2"}, {"id": "selROGyc7EMZmAUU1", "name": "List ", "color": "orangeLight2"}, {"id": "selLmQvmYWyZ68FQZ", "name": "Social ", "color": "cyanLight2"}, {"id": "selMF2nOUVDlrnsxr", "name": "Inbox ", "color": "blueLight2"}, {"id": "selIDIqsxiwZZFwst", "name": "Notifcation ", "color": "greenLight2"}, {"id": "selYEUpjtWtjKNMSN", "name": "Tool", "color": "redLight2"}, {"id": "sel6Jv961gDQ6ShVo", "name": "Word of Mouth ", "color": "blueLight2"}, {"id": "selKXY79Na2Gn8jUa", "name": "Paid ", "color": "pinkLight2"}, {"id": "sel8MsQuZlaKoPnUM", "name": "Affiliate ", "color": "purpleLight2"}, {"id": "sel9phm8AncmGhyC5", "name": "Refferal ", "color": "grayLight2"}, {"id": "selXWvgWIMkaIP4GI", "name": "Outbound ", "color": "blueLight1"}, {"id": "selTbeU2BMZ2ZVh6Q", "name": "Owned ", "color": "cyanLight1"}, {"id": "sel2KiLAfMPNyl603", "name": "Referral", "color": "tealLight1"}, {"id": "selLb26cERBP9cr7Y", "name": "Organic", "color": "greenLight1"}, {"id": "selDCZIiBrugLThMy", "name": "Notifcation ", "color": "yellowLight1"}]}` |
| 6 | `Clients` | `multipleRecordLinks` | yes | `fldjOGYuHrIwXbK4j` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldYOqAzKBiuRgh1m", "prefersSingleRecordLink": false}` |
| 7 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldmcskrmAl0l1y7H` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldu1ABQhYBbkgj8x", "prefersSingleRecordLink": false}` |
| 8 | `Companies` | `multipleRecordLinks` | yes | `fldCUooWE2XRLPNfJ` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldSWR4t30aJ04cuJ", "prefersSingleRecordLink": false}` |
| 9 | `Contacts - Leads` | `multipleRecordLinks` | yes | `fldVkOLVE7TPcRFXU` | `contacts_leads` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldBcu2VbfppCDLmS", "prefersSingleRecordLink": false}` |
| 10 | `Contacts - Team` | `multipleRecordLinks` | yes | `fldL8ZaUmii7Jz6lS` | `contacts_team` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldg7STrtAJ0jKJp9", "prefersSingleRecordLink": false}` |
| 11 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldrOYQV5Z7m6OLCr` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fld7iVLOn7c4N5JyF", "prefersSingleRecordLink": false}` |
| 12 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldZZT18MSW2BAHC9` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldW3pCimTTmtIgW7", "prefersSingleRecordLink": false}` |
| 13 | `Custom Events` | `multipleRecordLinks` | yes | `fldIJmPBtsaIsfG3I` | `custom_events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fld9LNkTpNsjUeUT3", "prefersSingleRecordLink": false}` |
| 14 | `Deals` | `multipleRecordLinks` | yes | `fldyF3hgQcFvG5iiz` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldFwKyAh7AvuVKA2", "prefersSingleRecordLink": false}` |
| 15 | `Description` | `richText` | yes | `fldacNQc8yq5J4f8z` | `description` |  |
| 16 | `From field: Channels` | `multipleRecordLinks` | yes | `fld1eqKjWWar65NJW` | `from_field_channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fld5RPDyZ8JHkRCWw", "prefersSingleRecordLink": false}` |
| 17 | `Locations` | `multipleRecordLinks` | yes | `fldEMuooRO2G0qrZr` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldezuEzaCNQhx0CP", "prefersSingleRecordLink": false}` |
| 18 | `Metrics` | `richText` | yes | `fld7yJbYhGsbkiUen` | `metrics` |  |
| 19 | `Name` | `singleLineText` | yes | `fldBxGWsRAiLrkKmq` | `name` |  |
| 20 | `Niche` | `multipleRecordLinks` | yes | `fldihUf9STpk8oxDn` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldcn5qolLbqatDax", "prefersSingleRecordLink": false}` |
| 21 | `Offers` | `multipleRecordLinks` | yes | `fldjkSJjetaBJlzgK` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldKOsDuZsEg6TpYt", "prefersSingleRecordLink": false}` |
| 22 | `Posts` | `multipleRecordLinks` | yes | `fldWAHZiAWszJOAch` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldgNkljUzDba83Fy", "prefersSingleRecordLink": false}` |
| 23 | `Posts copy` | `multipleRecordLinks` | yes | `fldrLGpUbwpSbjaia` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldLYjLVv9AuCDDLr", "prefersSingleRecordLink": false}` |
| 24 | `Properties` | `multipleRecordLinks` | yes | `fldqtLceVnoOuQjE3` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "flddIdJD3UHiBEOn8", "prefersSingleRecordLink": false}` |
| 25 | `Reporting` | `multipleRecordLinks` | yes | `fldb2cvUU0z1XvjUu` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldIZSbZKyDH8bjWG", "prefersSingleRecordLink": false}` |
| 26 | `Research` | `multipleRecordLinks` | yes | `fldxipKGicTQO6hsJ` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldZGyTktEmB6h0PH", "prefersSingleRecordLink": false}` |
| 27 | `Sources` | `multipleRecordLinks` | yes | `fld7bamCyXJQP1hUu` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldmk8BWqbqfhatDR", "prefersSingleRecordLink": false}` |
| 28 | `Status` | `singleSelect` | yes | `fldTP1EWo1XiW4RHL` | `status` | `{"choices": [{"id": "selpzQgOUsGeqRSEc", "name": "RoadMap", "color": "tealBright"}, {"id": "selIKCNb8ojcDk49n", "name": "Setting Up ", "color": "greenDark1"}, {"id": "seltki6xUoHkZgKqJ", "name": "Launched ", "color": "yellowDark1"}]}` |
| 29 | `Units` | `multipleRecordLinks` | yes | `fldPrKOC2HI7FaVBT` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldW4EbbqitZMDNpH", "prefersSingleRecordLink": false}` |
| 30 | `View Agentic Fields` | `checkbox` | yes | `fldDfN0mrEufy4D0Z` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 31 | `View Count Fields` | `checkbox` | yes | `fldG4D2MecUOyxT22` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 32 | `View Date Fields` | `checkbox` | yes | `fldQLLWGbphKggRLB` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 33 | `View Formula Fields` | `checkbox` | yes | `flddJ8bJ05RxgZ0ba` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 34 | `View ID Fields` | `checkbox` | yes | `fldc9kG4ea8eS11bI` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 35 | `View Info Fields` | `checkbox` | yes | `fldVd5IxxQMRYOJZe` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 36 | `View KPI Fields` | `checkbox` | yes | `fldr55QYtv4DrvLkl` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 37 | `View Linked Fields` | `checkbox` | yes | `fldN2xEYr8nh51qFK` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 38 | `View Standard Fields` | `checkbox` | yes | `fldjdrnK707xsbPyG` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Clients (`tblbjMcsBpe48HacJ`)

- Slug: `clients`
- Primary field ID: `fldIznuqJ14Ke5yo0`
- Fields: 91
- Included fields: 91

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Account Count` | `count` | yes | `fldq9bvIG0NNHEWFH` | `account_count` | `{"isValid": true, "recordLinkFieldId": "fldy87DJnGOGgeYWw"}` |
| 2 | `Account Health` | `multilineText` | yes | `fldMaxGWqHxdKTx8Q` | `account_health` |  |
| 3 | `Accounts` | `multipleRecordLinks` | yes | `fldy87DJnGOGgeYWw` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldIHNZOlBNhPVNfA", "prefersSingleRecordLink": false}` |
| 4 | `Account Summary` | `multilineText` | yes | `fldHYrT8QSpwByq7Q` | `account_summary` |  |
| 5 | `Activity Count` | `count` | yes | `fld5otFA2wboS7VP7` | `activity_count` | `{"isValid": true, "recordLinkFieldId": "fldW8dnzP6zy97737"}` |
| 6 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldW8dnzP6zy97737` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fld6ZiW5hBawem21q", "prefersSingleRecordLink": false}` |
| 7 | `Agreement Count` | `count` | yes | `fldDayTVSLcWXPVtf` | `agreement_count` | `{"isValid": true, "recordLinkFieldId": "fldkkCV7EEysYV4Qf"}` |
| 8 | `Agreements` | `multipleRecordLinks` | yes | `fldkkCV7EEysYV4Qf` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldtmjlL6Ben9dyjJ", "prefersSingleRecordLink": false}` |
| 9 | `Agreement Signed?` | `checkbox` | yes | `fld4sErzZ7v5R9qp3` | `agreement_signed` | `{"icon": "thumbsUp", "color": "greenBright"}` |
| 10 | `Agreements (Linked)` | `multipleRecordLinks` | yes | `fldj7Cu8hkgOfqz60` | `agreements_linked` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldBUd73WEFR6jGc2", "prefersSingleRecordLink": false}` |
| 11 | `Agreements Linked Count` | `count` | yes | `fldypeeh7b6yiG6Qy` | `agreements_linked_count` | `{"isValid": true, "recordLinkFieldId": "fldj7Cu8hkgOfqz60"}` |
| 12 | `Card On File ` | `singleLineText` | yes | `fld1kTc0S1Qvs4ZhP` | `card_on_file` |  |
| 13 | `Channel Count` | `count` | yes | `fldZfNqZr0qs4VgMr` | `channel_count` | `{"isValid": true, "recordLinkFieldId": "fldYOqAzKBiuRgh1m"}` |
| 14 | `Channels` | `multipleRecordLinks` | yes | `fldYOqAzKBiuRgh1m` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldjOGYuHrIwXbK4j", "prefersSingleRecordLink": false}` |
| 15 | `Client Count` | `count` | yes | `fldtjYHg8cV5CUtyO` | `client_count` | `{"isValid": true, "recordLinkFieldId": "fldTDGLTcig7E30JJ"}` |
| 16 | `Client Created Date` | `date` | yes | `fldnx6GysopviLpIC` | `client_created_date` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 17 | `Client Last Modified` | `lastModifiedTime` | yes | `fldnyB2KXN0nqa4pq` | `client_last_modified` | `{"result": {"type": "date", "options": {"dateFormat": {"name": "us", "format": "M/D/YYYY"}}}, "isValid": true, "referencedFieldIds": []}` |
| 18 | `Client Name` | `multilineText` | yes | `fldIznuqJ14Ke5yo0` | `client_name` |  |
| 19 | `Client - POC` | `singleLineText` | yes | `fldNYTxGBCYqGcEp9` | `client_poc` |  |
| 20 | `Clients` | `multipleRecordLinks` | yes | `fldTDGLTcig7E30JJ` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldFzyBHX6EW7RH7W", "prefersSingleRecordLink": false}` |
| 21 | `Client Satisfaction Score` | `number` | yes | `fld9foU7YD9afzK6P` | `client_satisfaction_score` | `{"precision": 0}` |
| 22 | `Client Type` | `singleSelect` | yes | `fldKppcNBOaYLCCjX` | `client_type` | `{"choices": [{"id": "selYFr3rcu6qgBNyH", "name": "", "color": "blueLight2"}, {"id": "selp97TEOVk63E82x", "name": "Prospect Account", "color": "cyanLight2"}, {"id": "selkxpAZItunU5Hd3", "name": "Client", "color": "tealLight2"}, {"id": "seldgLu8fR7USeNlg", "name": "Partner", "color": "greenLight2"}, {"id": "selWeBb6Pn2V8tXUy", "name": "Internal", "color": "yellowLight2"}, {"id": "selOac2PNxdT403jd", "name": "Property Owner", "color": "orangeLight2"}]}` |
| 23 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldxkNXYlP6vxs4Yo` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "flduib36gAUJQE20x", "prefersSingleRecordLink": false}` |
| 24 | `Communication Matrix Count` | `count` | yes | `fldHIpRyDXZErgl0m` | `communication_matrix_count` | `{"isValid": true, "recordLinkFieldId": "fldxkNXYlP6vxs4Yo"}` |
| 25 | `Companies` | `multipleRecordLinks` | yes | `fldHOfwhmqFCYaubj` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fld6VxRPO5PHsrKiY", "prefersSingleRecordLink": false}` |
| 26 | `Companies Count` | `count` | yes | `fldnSfq0PYAgBahQy` | `companies_count` | `{"isValid": true, "recordLinkFieldId": "fldmkR0Az3x9nEa0R"}` |
| 27 | `Contact Count` | `count` | yes | `fld4SJi4r2M0G2cKA` | `contact_count` | `{"isValid": true, "recordLinkFieldId": "fldDN2wIJTlWXJkBL"}` |
| 28 | `Contacts` | `multipleRecordLinks` | yes | `fldqIUJ4TH1ZA6Uvq` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldlAS0MqSl18iERX", "prefersSingleRecordLink": false}` |
| 29 | `Conversation Count` | `count` | yes | `fld7i91o1pz8d0HTo` | `conversation_count` | `{"isValid": true, "recordLinkFieldId": "fldbvsuxxszvIDggd"}` |
| 30 | `Conversation Count copy` | `count` | yes | `fld1hSJLE0YNSCotx` | `conversation_count_copy` | `{"isValid": true, "recordLinkFieldId": "fldMrGEYeXlDAvG3r"}` |
| 31 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldbvsuxxszvIDggd` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldwCFiGDgVEBWSiW", "prefersSingleRecordLink": false}` |
| 32 | `Conversation - Log 2` | `multipleRecordLinks` | yes | `fldMrGEYeXlDAvG3r` | `conversation_log_2` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldZkjVJJtzFMnOX3", "prefersSingleRecordLink": false}` |
| 33 | `Conversion Count` | `count` | yes | `fld5UsYrrV68ZZYAk` | `conversion_count` | `{"isValid": true, "recordLinkFieldId": "fldvg9q4bRL5xOP6G"}` |
| 34 | `Conversions - Log` | `multipleRecordLinks` | yes | `fldvg9q4bRL5xOP6G` | `conversions_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldhjrasu0fuRZHXu", "prefersSingleRecordLink": false}` |
| 35 | `Days Since Last Touch` | `multilineText` | yes | `fldAVTTgNF1FO9ToF` | `days_since_last_touch` |  |
| 36 | `Days Until Next Task` | `multilineText` | yes | `fldeaLHFtKqsvFoa8` | `days_until_next_task` |  |
| 37 | `Deal Count` | `count` | yes | `fldFzDqc1BOnHNoEo` | `deal_count` | `{"isValid": true, "recordLinkFieldId": "fld2w8eF1sQbeb32S"}` |
| 38 | `Deals` | `multipleRecordLinks` | yes | `fld2w8eF1sQbeb32S` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldmAOK8foLO6Nvp7", "prefersSingleRecordLink": false}` |
| 39 | `Enhanced Status` | `singleSelect` | yes | `fldHBxc9tbANI698y` | `enhanced_status` | `{"choices": [{"id": "selGMEAw8Zng5EReS", "name": "Active", "color": "blueLight2"}, {"id": "seltKsHAJpKfoOCO8", "name": "Inactive", "color": "cyanLight2"}, {"id": "selnszH9r4bX9n3s5", "name": "Pending", "color": "tealLight2"}, {"id": "sel7a65pUjtosNLmS", "name": "Paused", "color": "greenLight2"}, {"id": "selSAeMPQdpdpFEOW", "name": "At Risk", "color": "yellowLight2"}, {"id": "selCgf8W1dEUKCv7f", "name": "Onboarding", "color": "orangeLight2"}, {"id": "sel6Pc2m5HPJJb2JE", "name": "Prospect", "color": "redLight2"}, {"id": "sel2Q7Y1d4CpAq2gP", "name": "Churned", "color": "pinkLight2"}, {"id": "sel9oYFq6N1U1jM0j", "name": "Client Success", "color": "purpleLight2"}, {"id": "selyYJ0a92ieunhWv", "name": "Renewal Due", "color": "grayLight2"}, {"id": "selmViFWqDqew7nO7", "name": "Needs Attention", "color": "blueLight1"}]}` |
| 40 | `From field: Clients` | `multipleRecordLinks` | yes | `fldFzyBHX6EW7RH7W` | `from_field_clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldTDGLTcig7E30JJ", "prefersSingleRecordLink": false}` |
| 41 | `Industry` | `singleSelect` | yes | `fldTREurjdd8kRrVs` | `industry` | `{"choices": [{"id": "sellc1OsGmFkN1nfx", "name": "", "color": "blueLight2"}, {"id": "selniaWhvxQFVPiTh", "name": "Solar", "color": "cyanLight2"}, {"id": "selw71q2rsmY4NUL9", "name": "Professional Services", "color": "tealLight2"}, {"id": "seltoavrgxgfnfCFv", "name": "Marketing", "color": "greenLight2"}, {"id": "selEcE7h7MQuj6otK", "name": "Plumbing", "color": "yellowLight2"}, {"id": "selTTvCNS2UcBvRkK", "name": "Real Estate", "color": "orangeLight2"}, {"id": "selE1swwpXgDbAzya", "name": "Property Management", "color": "redLight2"}, {"id": "selUYAPLogQHNWl6A", "name": "Manufacturing", "color": "pinkLight2"}, {"id": "sell4b0eWs3ZOqBo5", "name": "Ecommerce", "color": "purpleLight2"}, {"id": "selHE5b1AsMqIsBhj", "name": "SaaS", "color": "grayLight2"}, {"id": "selFZtzcxHaqhLHLn", "name": "Local Business", "color": "blueLight1"}, {"id": "selD7CAmzoQ0EOMGb", "name": "Other", "color": "cyanLight1"}, {"id": "selCFoEdymQazR5yJ", "name": "Finance", "color": "grayLight1"}, {"id": "selgk6rEmJw0t1Cj8", "name": "Sports Team", "color": "tealBright"}, {"id": "selMDYYokOrHCKPpZ", "name": "Healthcare", "color": "greenDark1"}]}` |
| 42 | `Last Activity At` | `multilineText` | yes | `fldavhRSnvV3SRgK9` | `last_activity_at` |  |
| 43 | `Last Interaction Date` | `dateTime` | yes | `fld5Swn2RhEJJ5vkv` | `last_interaction_date` | `{"timeZone": "utc", "dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}, "timeFormat": {"name": "24hour", "format": "HH:mm"}}` |
| 44 | `Last Modified Formula` | `formula` | yes | `fldjX7Ttaz9SpCpU5` | `last_modified_formula` | `{"result": {"type": "singleLineText"}, "formula": "DATETIME_FORMAT({fldnyB2KXN0nqa4pq}, 'YYYY-MM-DD HH:mm')", "isValid": true, "referencedFieldIds": ["fldnyB2KXN0nqa4pq"]}` |
| 45 | `Linked Agreements` | `multipleRecordLinks` | yes | `fldMiXKbUKDeKgmDc` | `linked_agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldHQ0RgXXcvUM4ue", "prefersSingleRecordLink": false}` |
| 46 | `Linked Agreements Count` | `count` | yes | `fldVjOng9Aaws13b4` | `linked_agreements_count` | `{"isValid": true, "recordLinkFieldId": "fldMiXKbUKDeKgmDc"}` |
| 47 | `Linked Contacts` | `multipleRecordLinks` | yes | `fldtZJUUBneTgxlFr` | `linked_contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fld5BwpQ1liP3WHdc", "prefersSingleRecordLink": false}` |
| 48 | `Linked Countacts Count` | `count` | yes | `fldu9SbGzwSRcs1hS` | `linked_countacts_count` | `{"isValid": true, "recordLinkFieldId": "fldtZJUUBneTgxlFr"}` |
| 49 | `Linked Deal Count` | `count` | yes | `fldLGjuofytMj4P3m` | `linked_deal_count` | `{"isValid": true, "recordLinkFieldId": "fldq4CGG0yvwlrg61"}` |
| 50 | `Linked Deals` | `multipleRecordLinks` | yes | `fldq4CGG0yvwlrg61` | `linked_deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldApja3ynIcfuKeS", "prefersSingleRecordLink": false}` |
| 51 | `Location Count` | `count` | yes | `fld0pAGHcTEsb5k6N` | `location_count` | `{"isValid": true, "recordLinkFieldId": "fldCCNpxPr4LoKD6w"}` |
| 52 | `Locations` | `multipleRecordLinks` | yes | `fldCCNpxPr4LoKD6w` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldHtdpV8vLwhhwIA", "prefersSingleRecordLink": false}` |
| 53 | `Next Review Date` | `dateTime` | yes | `fldDarA9tLh6jP741` | `next_review_date` | `{"timeZone": "utc", "dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}, "timeFormat": {"name": "24hour", "format": "HH:mm"}}` |
| 54 | `Next Task Due` | `multilineText` | yes | `fldTgAiosHYGS5K5I` | `next_task_due` |  |
| 55 | `Niche` | `multipleRecordLinks` | yes | `fldRjRSk6pTszTmps` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fld1cBwGG7kRTiCVU", "prefersSingleRecordLink": false}` |
| 56 | `Niche Count` | `count` | yes | `fldPv4CUYr7aGaTMH` | `niche_count` | `{"isValid": true, "recordLinkFieldId": "fldRjRSk6pTszTmps"}` |
| 57 | `Offer Count` | `count` | yes | `fldEez8DDSwUlt7R5` | `offer_count` | `{"isValid": true, "recordLinkFieldId": "fldNYI4jcgp9yYNxu"}` |
| 58 | `Offers` | `multipleRecordLinks` | yes | `fldNYI4jcgp9yYNxu` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldLYeEIjFhfry6SS", "prefersSingleRecordLink": false}` |
| 59 | `Open Deals #` | `multilineText` | yes | `fld5m5Yi50zYVgWSP` | `open_deals` |  |
| 60 | `Pipeline $` | `multilineText` | yes | `fldKH30w3POrMBtQV` | `pipeline` |  |
| 61 | `Post Count` | `count` | yes | `fld0kBSUfweM3y3kc` | `post_count` | `{"isValid": true, "recordLinkFieldId": "fldhvGOROLmvGiuqh"}` |
| 62 | `Posts` | `multipleRecordLinks` | yes | `fldhvGOROLmvGiuqh` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldshymOs5G51mwdR", "prefersSingleRecordLink": false}` |
| 63 | `Posts copy` | `multipleRecordLinks` | yes | `fldMGFetpljO8N4wa` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldXsxMq3FDotR6jK", "prefersSingleRecordLink": false}` |
| 64 | `Properties` | `multipleRecordLinks` | yes | `fldmkR0Az3x9nEa0R` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldzWD7DvD7suAzHY", "prefersSingleRecordLink": false}` |
| 65 | `Properties Count` | `count` | yes | `fld7i6fLSfhZBWCUu` | `properties_count` | `{"isValid": true, "recordLinkFieldId": "fldmkR0Az3x9nEa0R"}` |
| 66 | `Record URL` | `multilineText` | yes | `fldLXxhzNY1T4oq1q` | `record_url` |  |
| 67 | `Relationship KPI` | `singleSelect` | yes | `fldb7AWPYRVtyIp5w` | `relationship_kpi` | `{"choices": []}` |
| 68 | `Report Count` | `count` | yes | `fld1ve5WxYh8K8xwE` | `report_count` | `{"isValid": true, "recordLinkFieldId": "fldg7lXvP58HlTUMf"}` |
| 69 | `Reporting` | `multipleRecordLinks` | yes | `fldg7lXvP58HlTUMf` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldF3q8IBv0AwjmiU", "prefersSingleRecordLink": false}` |
| 70 | `Research` | `multipleRecordLinks` | yes | `fldXyA95vcD3deLyu` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldiexXcycfbg3oLR", "prefersSingleRecordLink": false}` |
| 71 | `Research Count` | `count` | yes | `fld7Akqmk3kRthAvu` | `research_count` | `{"isValid": true, "recordLinkFieldId": "fldXyA95vcD3deLyu"}` |
| 72 | `Segment` | `singleSelect` | yes | `fldDIrc3T1ZQ2LOva` | `segment` | `{"choices": [{"id": "selgljvrSgLyVeOV4", "name": "SMB", "color": "cyanLight2"}, {"id": "seloRPXlHdNN4OWOB", "name": "Mid-Market", "color": "tealLight2"}, {"id": "selEbQTpf03QOOV8K", "name": "Enterprise", "color": "greenLight2"}]}` |
| 73 | `Source Count` | `count` | yes | `fldQucZhSyKnV8u1p` | `source_count` | `{"isValid": true, "recordLinkFieldId": "fldDN2wIJTlWXJkBL"}` |
| 74 | `Sources` | `multipleRecordLinks` | yes | `fldDN2wIJTlWXJkBL` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fld1STWTKbfyxIDZH", "prefersSingleRecordLink": false}` |
| 75 | `Status` | `singleSelect` | yes | `fldMVie95VCzoZ27U` | `status` | `{"choices": [{"id": "selDKLM4JRPwOCjEy", "name": "Active", "color": "blueLight2"}, {"id": "selqnAL59v9KPq3pH", "name": "Inactive", "color": "cyanLight2"}, {"id": "selV7pOXAiNFY2cTc", "name": "Pending", "color": "tealLight2"}, {"id": "selhqdZK8fIC2ZhT8", "name": "Paused", "color": "greenLight2"}, {"id": "selmZ3jEs5pzoXlGX", "name": "At Risk", "color": "yellowLight2"}, {"id": "selan1vC8SQ2ao2t4", "name": "Onboarding", "color": "orangeLight2"}, {"id": "selOoKaYE7EhDGWdK", "name": "Prospect", "color": "redLight2"}, {"id": "selaAGnmte8NnpMTO", "name": "Churned", "color": "pinkLight2"}]}` |
| 76 | `Team Members` | `singleLineText` | yes | `fldAvpNIsldVBetu3` | `team_members` |  |
| 77 | `Total Agreements Signed` | `count` | yes | `fldHOT0b1ogA3KHVI` | `total_agreements_signed` | `{"isValid": true, "recordLinkFieldId": "fldj7Cu8hkgOfqz60"}` |
| 78 | `Total Contacts Linked` | `count` | yes | `fldn5MlmDX5GEiMIS` | `total_contacts_linked` | `{"isValid": true, "recordLinkFieldId": "fldqIUJ4TH1ZA6Uvq"}` |
| 79 | `Total Deals Linked` | `count` | yes | `fldMxi7Ia7WB2JOTm` | `total_deals_linked` | `{"isValid": true, "recordLinkFieldId": "fld2w8eF1sQbeb32S"}` |
| 80 | `Unit Count` | `count` | yes | `fldqyyrEk2s3UWi9I` | `unit_count` | `{"isValid": true, "recordLinkFieldId": "fldwFmakPT3fj3dX3"}` |
| 81 | `Units` | `multipleRecordLinks` | yes | `fldwFmakPT3fj3dX3` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldKicUMQwMNhsSqP", "prefersSingleRecordLink": false}` |
| 82 | `View Agentic Fields` | `checkbox` | yes | `fldzxXARamVUP3eaI` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 83 | `View Count Fields` | `checkbox` | yes | `fldEmXaOxM2M39Xs6` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 84 | `View Date Fields` | `checkbox` | yes | `fldOBMG3O7AcnCwSK` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 85 | `View Formula Fields` | `checkbox` | yes | `fldxW70WBAzCxVSCf` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 86 | `View ID Fields` | `checkbox` | yes | `fldoQ1oe8qNV2lzwk` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 87 | `View Info Fields` | `checkbox` | yes | `flds4rURY3cbP6l0B` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 88 | `View KPI Fields` | `checkbox` | yes | `fldDxp90kPROPt7y1` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 89 | `View Linked Fields` | `checkbox` | yes | `fldEIyytdY2QXoMWj` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 90 | `View Standard Fields` | `checkbox` | yes | `fldyw2xYYcs3deqra` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 91 | `Weighted Pipeline $` | `multilineText` | yes | `fldFQ3G9zMJiVsH0i` | `weighted_pipeline` |  |

## Communication Matrix (`tbldVNnAsxBmQdJVz`)

- Slug: `communication_matrix`
- Primary field ID: `fld9bDH0kpU6l97OF`
- Fields: 55
- Included fields: 55

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldP819eBOPxeepxA` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldtZImO63cX5FTT6", "prefersSingleRecordLink": false}` |
| 2 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldOCUb1x5c9QCG2i` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldgbtUnOn6uJVz4I", "prefersSingleRecordLink": false}` |
| 3 | `Agreements` | `multipleRecordLinks` | yes | `fldjsD9HAO8857kBm` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldlZ7LJks3WtHlZW", "prefersSingleRecordLink": false}` |
| 4 | `Alt Copy 1` | `singleSelect` | yes | `fldiyvody1OvAP9GD` | `alt_copy_1` | `{"choices": [{"id": "selRpwB2wTCAKIZbI", "name": "Alt 1 for Welcome.", "color": "blueLight2"}, {"id": "selAwlUocWC6E8Mu2", "name": "Alt 1 for Follow-up.", "color": "cyanLight2"}, {"id": "selVcXVD1XpBbFEib", "name": "Alt 1 for Nurture.", "color": "tealLight2"}, {"id": "seliWcJd7fsRsbJPW", "name": "Alt 1 for Objection Handling.", "color": "greenLight2"}, {"id": "selEghYxXhYWgFaT3", "name": "Alt 1 for No Show.", "color": "yellowLight2"}, {"id": "selzZgdYXMLZjrSZq", "name": "Alt 1 for Reactivation.", "color": "orangeLight2"}, {"id": "sel1EWab1MP9Nw3qm", "name": "Alt 1 for Close.", "color": "redLight2"}, {"id": "selzGn4LNh3HdLBH8", "name": "Alt 1 for Upsell.", "color": "pinkLight2"}, {"id": "seluwcCjN4b9hTkMk", "name": "Alt 1 for Support.", "color": "purpleLight2"}]}` |
| 5 | `Alt Copy 2` | `singleSelect` | yes | `fldtS6EVynsAwAA2F` | `alt_copy_2` | `{"choices": [{"id": "sell5jCJiYHGzgjHe", "name": "Alt 2 for Welcome.", "color": "blueLight2"}, {"id": "seleWzKdSxWcrn2tO", "name": "Alt 2 for Follow-up.", "color": "cyanLight2"}, {"id": "selwiqkX67cfs0YIe", "name": "Alt 2 for Nurture.", "color": "tealLight2"}, {"id": "seldFyMHfMzaIfMfA", "name": "Alt 2 for Objection Handling.", "color": "greenLight2"}, {"id": "selMTGIEEbd4SV2vD", "name": "Alt 2 for No Show.", "color": "yellowLight2"}, {"id": "selOuRQUj7PpMitOR", "name": "Alt 2 for Reactivation.", "color": "orangeLight2"}, {"id": "selfOjcniJBnXYiOn", "name": "Alt 2 for Close.", "color": "redLight2"}, {"id": "selSTn7HHRzhAd8Yf", "name": "Alt 2 for Upsell.", "color": "pinkLight2"}, {"id": "selTeZORdveBY4xqw", "name": "Alt 2 for Support.", "color": "purpleLight2"}]}` |
| 6 | `Alt Copy 3` | `singleSelect` | yes | `fldbjn6NyE28undJh` | `alt_copy_3` | `{"choices": [{"id": "selryYJ8wBrbX9BoO", "name": "Alt 3 for Welcome.", "color": "blueLight2"}, {"id": "sel2BveeFxinW1Zhv", "name": "Alt 3 for Follow-up.", "color": "cyanLight2"}, {"id": "selTrdXLeQgETHIXP", "name": "Alt 3 for Nurture.", "color": "tealLight2"}, {"id": "selcSSUllHVwEVqZD", "name": "Alt 3 for Objection Handling.", "color": "greenLight2"}, {"id": "seltsVEpy5LuFjVKC", "name": "Alt 3 for No Show.", "color": "yellowLight2"}, {"id": "seldxZaJc614552eE", "name": "Alt 3 for Reactivation.", "color": "orangeLight2"}, {"id": "selICAFtP8sIgNYbN", "name": "Alt 3 for Close.", "color": "redLight2"}, {"id": "selm7vAOTTe7egtZy", "name": "Alt 3 for Upsell.", "color": "pinkLight2"}, {"id": "sel1ypC0NADePQGT5", "name": "Alt 3 for Support.", "color": "purpleLight2"}]}` |
| 7 | `Approved` | `number` | yes | `fldywuPzq0Yx9OJoT` | `approved` | `{"precision": 0}` |
| 8 | `Channell` | `singleSelect` | yes | `fld6UQSpzFon051H2` | `channell` | `{"choices": [{"id": "sel0oApn00Q5WoKUu", "name": "Email", "color": "blueLight2"}, {"id": "seldhlQIOO5n7xbiy", "name": "SMS", "color": "cyanLight2"}, {"id": "selkgyo6TY4IJTWgn", "name": "DM", "color": "tealLight2"}, {"id": "selIe4AUPCmkiF3oN", "name": "Call Script", "color": "greenLight2"}, {"id": "selATJmNiDmZtMnyK", "name": "Voicemail", "color": "yellowLight2"}]}` |
| 9 | `Channels` | `multipleRecordLinks` | yes | `fldu1ABQhYBbkgj8x` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldmcskrmAl0l1y7H", "prefersSingleRecordLink": false}` |
| 10 | `Clients` | `multipleRecordLinks` | yes | `flduib36gAUJQE20x` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldxkNXYlP6vxs4Yo", "prefersSingleRecordLink": false}` |
| 11 | `Com Matrix ID` | `multilineText` | yes | `fld9bDH0kpU6l97OF` | `com_matrix_id` |  |
| 12 | `Communication Log` | `singleLineText` | yes | `fldElzpALVgGyT1do` | `communication_log` |  |
| 13 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldajr2rWkkQ0GLX6` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fld1Updn5QYpFihfA", "prefersSingleRecordLink": false}` |
| 14 | `Communication Status ` | `singleSelect` | yes | `fld2IXV8sBL6ow5ds` | `communication_status` | `{"choices": [{"id": "selXvKckV3oAolx2k", "name": "In Queue ", "color": "cyanBright"}, {"id": "selAJARAbrNiQoYBp", "name": "In Progress ", "color": "blueDark1"}, {"id": "selS3wJIbJagAZ3Cb", "name": "Testing ", "color": "tealBright"}, {"id": "selTdklgg77kkAifI", "name": "Approved", "color": "tealDark1"}, {"id": "selkXt4IhCq1rIncN", "name": "Archived", "color": "redBright"}]}` |
| 15 | `Communication Type` | `singleSelect` | yes | `fld3RbYyteJy2iKwM` | `communication_type` | `{"choices": [{"id": "selRM9YEclp8aXwFq", "name": "Outbbound", "color": "blueLight2"}, {"id": "selPYKAJMZQ0LpW37", "name": "Follow Up ", "color": "blueLight2"}, {"id": "sel4SjkDhkmjlGTpf", "name": "Sales Messaging ", "color": "blueLight2"}, {"id": "selIgAv53ymep95xC", "name": "Account Management ", "color": "cyanLight2"}, {"id": "selSNUZpfU54hbJcq", "name": "Internal Notification ", "color": "cyanDark1"}, {"id": "selJy8aIpGvi9bYJv", "name": "External Notifcation ", "color": "purpleLight1"}, {"id": "selPixorznIHxWdqc", "name": "Sales Script ", "color": "greenLight1"}]}` |
| 16 | `Companies` | `multipleRecordLinks` | yes | `fldqKk0IWAcYAWsZd` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldWznpCtMG1dm0SM", "prefersSingleRecordLink": false}` |
| 17 | `Contacts` | `multipleRecordLinks` | yes | `fldZfCjZZlzZQDWtM` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fld26rnXihIAvYqde", "prefersSingleRecordLink": false}` |
| 18 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldCAvIiV5SPAknef` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldbStrImCd6WXXy8", "prefersSingleRecordLink": false}` |
| 19 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldZhe63iN335vGsZ` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldyWN2H1an2G7EtR", "prefersSingleRecordLink": false}` |
| 20 | `CTA Type` | `singleSelect` | yes | `fldgP95cX36fdnC66` | `cta_type` | `{"choices": [{"id": "seljsXFDW7JFkoUSJ", "name": "Reply", "color": "blueLight2"}, {"id": "selIpSA5OUZIoqoxJ", "name": "Book Call", "color": "cyanLight2"}, {"id": "selJ0MFqTPRxLk6RB", "name": "Apply", "color": "tealLight2"}, {"id": "selUVIBBgtGMVIMDL", "name": "Pay", "color": "greenLight2"}, {"id": "selK0lXdUiiDG4KwK", "name": "Download", "color": "yellowLight2"}, {"id": "selvFxMXW58mVjHcN", "name": "Visit Page", "color": "orangeLight2"}]}` |
| 21 | `Deals` | `multipleRecordLinks` | yes | `fldZx5bod47SM4NdI` | `deals` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "flddwWMP42ey4BiQ6", "prefersSingleRecordLink": false}` |
| 22 | `Deals 2` | `multipleRecordLinks` | yes | `fldBePSexIIajrt01` | `deals_2` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldM0BDOwqZJsl9RR", "prefersSingleRecordLink": false}` |
| 23 | `Default Copy` | `multilineText` | yes | `fldqrzxK3tHelvv3T` | `default_copy` |  |
| 24 | `Events` | `multipleRecordLinks` | yes | `fldHPu2cr1Vbnrzcw` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fld7fNCt0FFByoc7e", "prefersSingleRecordLink": false}` |
| 25 | `From field: Communication Matrix` | `multipleRecordLinks` | yes | `fld1Updn5QYpFihfA` | `from_field_communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldajr2rWkkQ0GLX6", "prefersSingleRecordLink": false}` |
| 26 | `Intent` | `singleSelect` | yes | `flduPFxxoGq3TXnyt` | `intent` | `{"choices": [{"id": "selGf56OQUtrhE86P", "name": "Welcome", "color": "blueLight2"}, {"id": "selryuRN7Y99ZTz60", "name": "Follow-up", "color": "cyanLight2"}, {"id": "selLfJt1vzEvaR40m", "name": "Nurture", "color": "tealLight2"}, {"id": "sel3eGxZh3IiUnkoL", "name": "Objection Handling", "color": "greenLight2"}, {"id": "selqlBbiC7SBwaAfe", "name": "No Show", "color": "yellowLight2"}, {"id": "selXKdrazvg5kPo5x", "name": "Reactivation", "color": "orangeLight2"}, {"id": "selhaJ5dJ9GPcoJCH", "name": "Close", "color": "redLight2"}, {"id": "selIezcK0qDXIhkPi", "name": "Upsell", "color": "pinkLight2"}, {"id": "selIBWtk4Lee9fbuL", "name": "Support", "color": "purpleLight2"}]}` |
| 27 | `Is Approved?` | `singleLineText` | yes | `fld7sDSvZ3qDUJEqT` | `is_approved` |  |
| 28 | `Last Updated` | `date` | yes | `flde2EewAgaR5y7Fy` | `last_updated` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 29 | `Locations` | `multipleRecordLinks` | yes | `fldMVqdiZIG1RYFd0` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldYysKne2Vogp4tg", "prefersSingleRecordLink": false}` |
| 30 | `Message Signature Key` | `multilineText` | yes | `flduqznvvakuMeFWm` | `message_signature_key` |  |
| 31 | `Messaging` | `richText` | yes | `fld14rvVADqpLOEDg` | `messaging` |  |
| 32 | `Niche` | `multipleRecordLinks` | yes | `fldpwRSxBMtjNRebi` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fld7oTGDshrKn5yCB", "prefersSingleRecordLink": false}` |
| 33 | `Offers` | `multipleRecordLinks` | yes | `fld2txuxVr7HSnaa1` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldEm0dG7MdhNHLfo", "prefersSingleRecordLink": false}` |
| 34 | `Performance Tag` | `singleSelect` | yes | `fldFB5Q5sontcto4p` | `performance_tag` | `{"choices": [{"id": "selo8urX3UDKUsxBv", "name": "Winner", "color": "blueLight2"}, {"id": "selrRsW30KbB7zmJr", "name": "Testing", "color": "cyanLight2"}, {"id": "sel4ZHCEUGVglnW4u", "name": "Paused", "color": "tealLight2"}, {"id": "selA9VXVONTpfLjpS", "name": "Retired", "color": "greenLight2"}]}` |
| 35 | `Persona` | `singleSelect` | yes | `fldAhPNO3cxt7wiSG` | `persona` | `{"choices": [{"id": "sel92SXichI9YO0u4", "name": "Lead", "color": "blueLight2"}, {"id": "sel4NvCL2ihbBeknk", "name": "Prospect", "color": "cyanLight2"}, {"id": "selVYCDghYFqxaqYk", "name": "Customer", "color": "tealLight2"}, {"id": "selJYB6OrGi6YrcZ0", "name": "Partner", "color": "greenLight2"}, {"id": "seljmhmzbbNbCPdCi", "name": "Tenant", "color": "yellowLight2"}, {"id": "selwYqGhoCJHuphoJ", "name": "Owner", "color": "orangeLight2"}, {"id": "selbC1SwXeBkJfTT3", "name": "Vendor", "color": "redLight2"}]}` |
| 36 | `Posts` | `multipleRecordLinks` | yes | `fldRYC8K3cse2pQO8` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldDE1LIb3YAjG4gI", "prefersSingleRecordLink": false}` |
| 37 | `Posts copy` | `multipleRecordLinks` | yes | `fldm9BymEMpxuUqU1` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fld8P0bkMDVTLbEmB", "prefersSingleRecordLink": false}` |
| 38 | `Properties` | `multipleRecordLinks` | yes | `fld5N5l4iT9diI6gn` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fld1YjR7U3z2UCnFn", "prefersSingleRecordLink": false}` |
| 39 | `Record URL` | `multilineText` | yes | `fldeput3BkvrJNHHC` | `record_url` |  |
| 40 | `Reporting` | `multipleRecordLinks` | yes | `fld3eIa0Fb6lrOP6Q` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldlFWSgzw9j5y6WQ", "prefersSingleRecordLink": false}` |
| 41 | `Research` | `multipleRecordLinks` | yes | `fldxLR48u4HHarmsF` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldSo1GuS0uEKNZNb", "prefersSingleRecordLink": false}` |
| 42 | `Respose Type` | `singleSelect` | yes | `fldfgjGZ9rKVf8XWW` | `respose_type` | `{"choices": [{"id": "selhFclMdDYHnenCn", "name": "Canned - Reply ", "color": "blueLight2"}, {"id": "selQPJwSYPrh0ycTT", "name": "Custom - Reply ", "color": "cyanLight2"}, {"id": "selitYPfDKzo4em2y", "name": "Outbound ", "color": "tealLight2"}, {"id": "selFM7wVsYF9RHwpP", "name": "Custom - Video ", "color": "greenLight2"}, {"id": "selOUP2DkRM9MiIPt", "name": "Custom - Comments", "color": "yellowLight2"}, {"id": "sel2moxXwhlMpTLjm", "name": "Canned - Comments ", "color": "redLight2"}, {"id": "seltfAj4smvKfr8Wf", "name": "Internal ", "color": "orangeLight2"}, {"id": "selZSGnklt9H18RtY", "name": "External ", "color": "pinkLight2"}, {"id": "selj3q7ilxNtvTuIz", "name": "Sales Script - Qualify ", "color": "orangeBright"}, {"id": "selYsM7cWM1VmalC5", "name": "Sales Script - Close", "color": "purpleLight2"}]}` |
| 43 | `Sources` | `multipleRecordLinks` | yes | `fldEvxngqM8v7dZ4d` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldin0ixNPCEdX7Hp", "prefersSingleRecordLink": false}` |
| 44 | `Trigger` | `singleSelect` | yes | `fldJDKTSNjc9qYLbG` | `trigger` | `{"choices": [{"id": "sel2oXmg30OjIn9MF", "name": "New Lead", "color": "blueLight2"}, {"id": "selz39dmOexkE6cIW", "name": "No Reply", "color": "cyanLight2"}, {"id": "sel30sJN330RcDp3q", "name": "Missed Call", "color": "tealLight2"}, {"id": "sel9ZTf8IH92aeBmI", "name": "Booked Call", "color": "greenLight2"}, {"id": "sel8JjgU0Y86mXSuH", "name": "No Show", "color": "yellowLight2"}, {"id": "selLvEvJ0m7gjSD2t", "name": "Lost Deal", "color": "orangeLight2"}, {"id": "selv2Y1sVyEa7gtEV", "name": "Reactivation Window", "color": "redLight2"}, {"id": "selCMiFCtxtX3tohk", "name": "Manual Send", "color": "pinkLight2"}]}` |
| 45 | `Units` | `multipleRecordLinks` | yes | `fldBEx3E3mZ8FDrLp` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldwVwNmC82YZUaVC", "prefersSingleRecordLink": false}` |
| 46 | `Use Case` | `multilineText` | yes | `fldW2G3ci8t7MnfHe` | `use_case` |  |
| 47 | `View Agentic Fields` | `checkbox` | yes | `fldqgBQTM3FCsDzDY` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 48 | `View Count Fields` | `checkbox` | yes | `fld5tIHXGXYDkPTiX` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 49 | `View Date Fields` | `checkbox` | yes | `fldcV9WUIIvjQjB8v` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 50 | `View Formula Fields` | `checkbox` | yes | `fldkHXZbJotNWE8Sr` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 51 | `View ID Fields` | `checkbox` | yes | `fld55QjRxCU1ZRWqC` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 52 | `View Info Fields` | `checkbox` | yes | `fldOhzQTmW77zdHgv` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `View KPI Fields` | `checkbox` | yes | `fldnYEferYZXZMeuT` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `View Linked Fields` | `checkbox` | yes | `fldMLollSS7zzndRK` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 55 | `View Standard Fields` | `checkbox` | yes | `fldUtpwbkV03E07vw` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Companies (`tblaZuF5FvQa5V0l6`)

- Slug: `companies`
- Primary field ID: `fldX7PKxFiqzLsFsk`
- Fields: 98
- Included fields: 98

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `About the Company ` | `richText` | yes | `fldutr1Z7pRaIDhA4` | `about_the_company` |  |
| 2 | `Accounts` | `multipleRecordLinks` | yes | `fldCptkYKbPf9qD6y` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fld3orvbaJqYMJasC", "prefersSingleRecordLink": false}` |
| 3 | `Accounts 2` | `multipleRecordLinks` | yes | `fldHSwJO2rqj6elFA` | `accounts_2` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldC4UP8pEh5c2dql", "prefersSingleRecordLink": false}` |
| 4 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldFpk6EM23gN4CbB` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldZDEnQSezHKYIcj", "prefersSingleRecordLink": false}` |
| 5 | `Agreements` | `multipleRecordLinks` | yes | `fldIyYFgcIx1iMu0a` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldVZZaz4xZwQg9kF", "prefersSingleRecordLink": false}` |
| 6 | `Agreementss` | `multipleRecordLinks` | yes | `fldP3ZpPvHUdISR0c` | `agreementss` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldQNij80ife0Vo4w", "prefersSingleRecordLink": false}` |
| 7 | `Area Of Investment` | `multilineText` | yes | `fld5NScutJL5Y0IsH` | `area_of_investment` |  |
| 8 | `Assets Under Management` | `multilineText` | yes | `fldCFsxLUaBdY30yS` | `assets_under_management` |  |
| 9 | `Attachments` | `multipleAttachments` | yes | `fldM6oN75E4IlRwuH` | `attachments` | `{"isReversed": false}` |
| 10 | `Channels` | `multipleRecordLinks` | yes | `fldSWR4t30aJ04cuJ` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldCUooWE2XRLPNfJ", "prefersSingleRecordLink": false}` |
| 11 | `Client Minimum` | `multilineText` | yes | `fldZ6B3tl5KuDfT2i` | `client_minimum` |  |
| 12 | `Clients` | `multipleRecordLinks` | yes | `fld6VxRPO5PHsrKiY` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldHOfwhmqFCYaubj", "prefersSingleRecordLink": false}` |
| 13 | `Communication Log` | `singleLineText` | yes | `fldaDT07Y7iGFoDAI` | `communication_log` |  |
| 14 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldWznpCtMG1dm0SM` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldqKk0IWAcYAWsZd", "prefersSingleRecordLink": false}` |
| 15 | `Companies` | `multipleRecordLinks` | yes | `fldXlwAv917IayfC5` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldlmbsDuUDeSKyth", "prefersSingleRecordLink": false}` |
| 16 | `Companies (Nested)` | `multipleRecordLinks` | yes | `fldIqTbNOMeLiRTnL` | `companies_nested` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldRnGhcHjbth4YKR", "prefersSingleRecordLink": false}` |
| 17 | `Company  Debrief - ` | `multilineText` | yes | `fld9utm5HidKqYpmN` | `company_debrief` |  |
| 18 | `Company Health` | `singleLineText` | yes | `fld707SSMKBQ91cut` | `company_health` |  |
| 19 | `Company Stage` | `multilineText` | yes | `fldpNoLaulzaS6KC7` | `company_stage` |  |
| 20 | `Compensation: ` | `singleLineText` | yes | `flda5Hbt2rUeEaSPz` | `compensation` |  |
| 21 | `Contacts` | `multipleRecordLinks` | yes | `fldr7dbXziZwFPFTK` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldUTEDAPgB6PbU8H", "prefersSingleRecordLink": false}` |
| 22 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldgbTSg5Sboi8NzI` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldKMJu2PNd38rsGv", "prefersSingleRecordLink": false}` |
| 23 | `Conversations` | `multipleRecordLinks` | yes | `fldwa3hqEVM2DV6dj` | `conversations` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldkwigRl1sEv7s6u", "prefersSingleRecordLink": false}` |
| 24 | `Conversions` | `multipleRecordLinks` | yes | `fldC6qHEDcdlGe9z7` | `conversions` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fld5RBHcPxqNW2P1n", "prefersSingleRecordLink": false}` |
| 25 | `Current team capacity for deliverables :` | `singleLineText` | yes | `fld0p7nUAxspKup9I` | `current_team_capacity_for_deliverables` |  |
| 26 | `Days Since Last Touch` | `singleLineText` | yes | `fldjntppMnm8XfOYo` | `days_since_last_touch` |  |
| 27 | `Deals` | `multipleRecordLinks` | yes | `fldQakZtgGg5YkluD` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldmc6xx4gedh9I0b", "prefersSingleRecordLink": false}` |
| 28 | `Deliverables for Packages :` | `singleLineText` | yes | `fldD0BRrzE31Li4qX` | `deliverables_for_packages` |  |
| 29 | `Demand Debrief -` | `multilineText` | yes | `fldpHztEb8J3dlXbA` | `demand_debrief` |  |
| 30 | `Do you have scripts/ reporting/ key players  for your internal sales team?  ` | `singleLineText` | yes | `fldBPyblFswU9EHGE` | `do_you_have_scripts_reporting_key_players_for_your_internal_sales_team` |  |
| 31 | `Do you have to record processes /key players you are looking for your fulfillment team ?  ` | `singleLineText` | yes | `fldx6V3MSG6Dn5qtC` | `do_you_have_to_record_processes_key_players_you_are_looking_for_your_fulfillment_team` |  |
| 32 | `Employee Count ` | `multilineText` | yes | `fldW4v81eVynuI1EJ` | `employee_count` |  |
| 33 | `Events` | `multipleRecordLinks` | yes | `fldiE7JlR60lKOnGW` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "flduW3nUzia0Z91jk", "prefersSingleRecordLink": false}` |
| 34 | `Firm Type` | `singleLineText` | yes | `fldQ8gvwqt1Z6McsA` | `firm_type` |  |
| 35 | `Founded` | `number` | yes | `fldSZxjvMS27mr7MQ` | `founded` | `{"precision": 1}` |
| 36 | `From field: Companies` | `multipleRecordLinks` | yes | `fldlmbsDuUDeSKyth` | `from_field_companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldXlwAv917IayfC5", "prefersSingleRecordLink": false}` |
| 37 | `From field: Companies (Nested)` | `multipleRecordLinks` | yes | `fldRnGhcHjbth4YKR` | `from_field_companies_nested` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldIqTbNOMeLiRTnL", "prefersSingleRecordLink": false}` |
| 38 | `Full Address` | `multilineText` | yes | `fldAqArwDTiNgkHeW` | `full_address` |  |
| 39 | `Goal 12 month Revenue; ` | `singleLineText` | yes | `fldAMWeUAom8eLvGo` | `goal_12_month_revenue` |  |
| 40 | `How many booked calls are you getting per week?` | `singleLineText` | yes | `fldFThx6H0FBG5Oya` | `how_many_booked_calls_are_you_getting_per_week` |  |
| 41 | `How many clicks are you getting per week?` | `singleLineText` | yes | `fldeW1qg6Kx7aO1Ta` | `how_many_clicks_are_you_getting_per_week` |  |
| 42 | `How many deals are closing per week?` | `singleLineText` | yes | `fldlLoGaubklHHL19` | `how_many_deals_are_closing_per_week` |  |
| 43 | `How many deliverables units :` | `singleLineText` | yes | `fldWT4R9UvbmBBAm9` | `how_many_deliverables_units` |  |
| 44 | `How many outbound messages are you doing per week?` | `singleLineText` | yes | `fldS9gbfMl9CRno1d` | `how_many_outbound_messages_are_you_doing_per_week` |  |
| 45 | `HQ` | `multilineText` | yes | `fldWGmjl5JCNpEFli` | `hq` |  |
| 46 | `Income streams: ` | `singleLineText` | yes | `fldwJvqkmRyYlMFTx` | `income_streams` |  |
| 47 | `Investment Region` | `multilineText` | yes | `fldSDI8vyAYn67lNY` | `investment_region` |  |
| 48 | `Invocies & Estimates` | `singleLineText` | yes | `fldvLQYhbOO64WuvT` | `invocies_and_estimates` |  |
| 49 | `Leads (CRM)` | `singleLineText` | yes | `fldeaxXS9iLxCncFw` | `leads_crm` |  |
| 50 | `Linkdin Followers` | `number` | yes | `fldSookJpmEj8FgaG` | `linkdin_followers` | `{"precision": 1}` |
| 51 | `Locations` | `multipleRecordLinks` | yes | `fldVDLTrIj8fCAM9u` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldoHqXD32MOyysTW", "prefersSingleRecordLink": false}` |
| 52 | `Meetings` | `singleLineText` | yes | `fldq0ioe8Cy9bWGEj` | `meetings` |  |
| 53 | `Name` | `multilineText` | yes | `fldX7PKxFiqzLsFsk` | `name` |  |
| 54 | `Niche` | `multipleRecordLinks` | yes | `fldvVvVGhaiuTXQHJ` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldBNKREN4CKlylVI", "prefersSingleRecordLink": false}` |
| 55 | `Niche ` | `multilineText` | yes | `fldQEWc6lu1orT8km` | `niche` |  |
| 56 | `Notes` | `multilineText` | yes | `fldXeT5Eb8pyZhE7H` | `notes` |  |
| 57 | `Offers` | `multipleRecordLinks` | yes | `fld8ZbIJzegSxoHpR` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldkKeDgWJoElHZif", "prefersSingleRecordLink": false}` |
| 58 | `Overview ` | `multilineText` | yes | `flduGXf4E6s4VkMQ2` | `overview` |  |
| 59 | `Past 12 months Revenue: ` | `singleLineText` | yes | `fldCIlfZ1cKnPOAqe` | `past_12_months_revenue` |  |
| 60 | `Payment Links` | `singleLineText` | yes | `fldN7cV6AshPMuws7` | `payment_links` |  |
| 61 | `Posts` | `multipleRecordLinks` | yes | `fldhutZq0j0QLxKe4` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldtAPIPC0W7q7MOQ", "prefersSingleRecordLink": false}` |
| 62 | `Posts copy` | `multipleRecordLinks` | yes | `fldMFsp2BTX9d2kkX` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldYLO8rdATqSCmUJ", "prefersSingleRecordLink": false}` |
| 63 | `Pricing / Packaging -` | `singleLineText` | yes | `fldYgBzUg10OgACP6` | `pricing_packaging` |  |
| 64 | `Properties` | `multipleRecordLinks` | yes | `fldthBBQZkM9AH0Pv` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldtAKVqd9UlvrOnD", "prefersSingleRecordLink": false}` |
| 65 | `Record URL ` | `multilineText` | yes | `fldqo9LQUlnjGF9kC` | `record_url` |  |
| 66 | `Reporting` | `multipleRecordLinks` | yes | `fldDrOHCtRpWI9eG7` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldvLcDA8zfN5FmPB", "prefersSingleRecordLink": false}` |
| 67 | `Research` | `multipleRecordLinks` | yes | `fldqU6gktbwugmEpO` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldcOmmyVUUMmjO67", "prefersSingleRecordLink": false}` |
| 68 | `Responsibilities: ` | `singleLineText` | yes | `fldhly2dsLjOhY3q8` | `responsibilities` |  |
| 69 | `Roles:` | `singleLineText` | yes | `fldaoAPSi9JUVNaEy` | `roles` |  |
| 70 | `Services` | `singleLineText` | yes | `fldXPLLLyfGhPIbeN` | `services` |  |
| 71 | `Site - ` | `multilineText` | yes | `fldPWR5CrUI4S2soN` | `site` |  |
| 72 | `Site URL ` | `url` | yes | `fldFBEDojX925yWAj` | `site_url` |  |
| 73 | `Sources` | `multipleRecordLinks` | yes | `fldSURxbVPmjS6QC3` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldO1eGrWtr5P6sOp", "prefersSingleRecordLink": false}` |
| 74 | `Specialties` | `multilineText` | yes | `fldMK4Isbaliy8lcz` | `specialties` |  |
| 75 | `Specialties 2` | `multilineText` | yes | `fldHbUY81yMWSp619` | `specialties_2` |  |
| 76 | `Team members: ` | `singleLineText` | yes | `fldpdIdEhj0lMr5OS` | `team_members` |  |
| 77 | `Team structure: ` | `singleLineText` | yes | `fld6pbT4N5KZgQdg6` | `team_structure` |  |
| 78 | `Tech Stack: ` | `singleLineText` | yes | `fldmIJI182QvVXREf` | `tech_stack` |  |
| 79 | `Units` | `multipleRecordLinks` | yes | `fldU5lNxWYTtuauOH` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "flder7eCA1bPAZ0Qn", "prefersSingleRecordLink": false}` |
| 80 | `Verified page` | `date` | yes | `fldYkHdJrQU3NjLQX` | `verified_page` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 81 | `View Agentic Fields` | `checkbox` | yes | `fldecZCJ6dwhn4fEq` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 82 | `View Count Fields` | `checkbox` | yes | `fldgi7hOU9hGmTQYj` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 83 | `View Date Fields` | `checkbox` | yes | `fldRXTDR0w3p5lDeH` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 84 | `View Formula Fields` | `checkbox` | yes | `fldv2URwjvWPUXEli` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 85 | `View ID Fields` | `checkbox` | yes | `fld2aSdPagH5oatEb` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 86 | `View Info Fields` | `checkbox` | yes | `fldOEgGA9dCJBWWxV` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 87 | `View KPI Fields` | `checkbox` | yes | `fld4Mr9Wx2Olpf7Fo` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 88 | `View Linked Fields` | `checkbox` | yes | `fldKoLhEjuMdcwrD9` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 89 | `View Standard Fields` | `checkbox` | yes | `fldrmKseOw4eprU82` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 90 | `Website` | `multilineText` | yes | `fldQdPCRR991uleUH` | `website` |  |
| 91 | `Website s` | `multilineText` | yes | `fldPoJnHdGQK6yPVI` | `website_s` |  |
| 92 | `What calendars are you using in your backend ?` | `singleLineText` | yes | `fldMxa1wWc6LkSWIH` | `what_calendars_are_you_using_in_your_backend` |  |
| 93 | `What call to actions are you using in your messaging ?` | `singleLineText` | yes | `fldgYRUD2bpv0T3LG` | `what_call_to_actions_are_you_using_in_your_messaging` |  |
| 94 | `What exists in your onboarding process to reduce churn?` | `singleLineText` | yes | `fldLM3md0FmtHHkuj` | `what_exists_in_your_onboarding_process_to_reduce_churn` |  |
| 95 | `What types of things to automate the messaging to move clients through it?` | `singleLineText` | yes | `fldi95jOyICRU2f3Y` | `what_types_of_things_to_automate_the_messaging_to_move_clients_through_it` |  |
| 96 | `What was the sales process like ?` | `singleLineText` | yes | `fld3D1jZoyLW8ityv` | `what_was_the_sales_process_like` |  |
| 97 | `Where have you gotten clients before?` | `singleLineText` | yes | `fldnGlaojnamVLiDw` | `where_have_you_gotten_clients_before` |  |
| 98 | `Year Founded` | `multilineText` | yes | `fldbXlkZArMMhkDFJ` | `year_founded` |  |

## Contacts (`tbl0bFF7QTB67HxAu`)

- Slug: `contacts`
- Primary field ID: `fldw1HLtXOHe1ThJm`
- Fields: 172
- Included fields: 172

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldTECpf4wo3cJXyU` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldYCjBJ9z6wew34s", "prefersSingleRecordLink": false}` |
| 2 | `Active Accounts On Channels` | `multipleSelects` | yes | `fldfWjs8gXBgnw2aX` | `active_accounts_on_channels` | `{"choices": []}` |
| 3 | `Activity - Log` | `multipleRecordLinks` | yes | `fldichfPUGwAGfzvA` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldWpzRVtyjLKqRCS", "prefersSingleRecordLink": false}` |
| 4 | `Agreements` | `multipleRecordLinks` | yes | `fldJZNUAL6LYtphsz` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldy35wEzHAQUkVzK", "prefersSingleRecordLink": false}` |
| 5 | `Agreement Sent` | `date` | yes | `fldV1bb2wY5bISPAN` | `agreement_sent` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 6 | `Agreement Signature` | `multilineText` | yes | `fld9w8mMQj6rMHgEb` | `agreement_signature` |  |
| 7 | `Agreement - Signed` | `date` | yes | `fldk5vP0EO3b5RgWx` | `agreement_signed` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 8 | `AI internet search` | `multilineText` | yes | `fldnVDysFIa8XA5Oy` | `ai_internet_search` |  |
| 9 | `All Email Adresses` | `multilineText` | yes | `fldlzRIpExAbCKyEb` | `all_email_adresses` |  |
| 10 | `All Phone Numbers` | `multilineText` | yes | `fldbVVK2BVWtrHLLE` | `all_phone_numbers` |  |
| 11 | `Applicaiton - Link ` | `singleLineText` | yes | `fld5a1yG4sdXvGYXV` | `applicaiton_link` |  |
| 12 | `Application ` | `singleLineText` | yes | `fldzyFAEqNxMXONN4` | `application` |  |
| 13 | `Application Date` | `date` | yes | `fldhJdkpOpLNzPOEs` | `application_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 14 | `AT Contact ID` | `number` | yes | `fldvPPqYN56TJTelh` | `at_contact_id` | `{"precision": 0}` |
| 15 | `attributes_json` | `multilineText` | yes | `fldbqNCW276ibNSDQ` | `attributes_json` |  |
| 16 | `Average Electric Bill` | `singleLineText` | yes | `fldmuZXDeVMsbtLNm` | `average_electric_bill` |  |
| 17 | `Campagins ` | `singleLineText` | yes | `fld0ww955JUB8WEXP` | `campagins` |  |
| 18 | `Cancellation Date` | `date` | yes | `fldCptLkBWr0TNpV1` | `cancellation_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 19 | `Cancel Notice` | `date` | yes | `fldFw4rTSXXLciw85` | `cancel_notice` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 20 | `Channels` | `multipleRecordLinks` | yes | `fldg7STrtAJ0jKJp9` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldL8ZaUmii7Jz6lS", "prefersSingleRecordLink": false}` |
| 21 | `Channels copy` | `multipleRecordLinks` | yes | `fldBcu2VbfppCDLmS` | `channels_copy` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldVkOLVE7TPcRFXU", "prefersSingleRecordLink": false}` |
| 22 | `City ` | `multilineText` | yes | `fldTqvHzy3oMKqWUL` | `city` |  |
| 23 | `Clients` | `multipleRecordLinks` | yes | `fldlAS0MqSl18iERX` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldqIUJ4TH1ZA6Uvq", "prefersSingleRecordLink": false}` |
| 24 | `Clients 2` | `multipleRecordLinks` | yes | `fld5BwpQ1liP3WHdc` | `clients_2` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldtZJUUBneTgxlFr", "prefersSingleRecordLink": false}` |
| 25 | `Communication Channel` | `multipleSelects` | yes | `fldEEpYGwaI0MYvWt` | `communication_channel` | `{"choices": []}` |
| 26 | `Communication Log` | `singleLineText` | yes | `fldXHMtT6lk3V5Tzy` | `communication_log` |  |
| 27 | `Communication Matrix` | `multipleRecordLinks` | yes | `fld26rnXihIAvYqde` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldZfCjZZlzZQDWtM", "prefersSingleRecordLink": false}` |
| 28 | `Companies` | `multipleRecordLinks` | yes | `fldUTEDAPgB6PbU8H` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldr7dbXziZwFPFTK", "prefersSingleRecordLink": false}` |
| 29 | `Connected Accounts On Channels` | `multipleSelects` | yes | `fldemM1ThZQiIB347` | `connected_accounts_on_channels` | `{"choices": [{"id": "seldc1r0kTUpFzQFl", "name": "GHL - Phone ", "color": "pinkLight1"}, {"id": "selxRfjwQ9wT8tbqS", "name": "GHL - Email ", "color": "blueBright"}, {"id": "selm77hsImGPIb2ez", "name": "Linkdin ", "color": "yellowBright"}, {"id": "selQ36vCKSPp2ZtuX", "name": "X", "color": "greenLight1"}, {"id": "selccWEfNTDoeCDpw", "name": "Instagram ", "color": "purpleDark1"}, {"id": "selEqz3p57Qw7wFsF", "name": "Messenger ", "color": "tealLight1"}, {"id": "selB3er7P7LzYLNUj", "name": "Tik Tok ", "color": "pinkDark1"}, {"id": "selieO4dyWtJegeDH", "name": "Reddit ", "color": "purpleLight1"}, {"id": "sellcjMOd0KSYARtz", "name": "Phone", "color": "cyanLight1"}]}` |
| 30 | `Consult Date` | `date` | yes | `fldpc8PiUyFaKpKAN` | `consult_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 31 | `Contact Assigned to ` | `singleLineText` | yes | `fld88cN2lEsoflVgW` | `contact_assigned_to` |  |
| 32 | `Contact Health` | `multilineText` | yes | `fldjZTx1wfeRTMl5F` | `contact_health` |  |
| 33 | `Contact ID` | `multilineText` | yes | `fldw1HLtXOHe1ThJm` | `contact_id` |  |
| 34 | `Contacts` | `multipleRecordLinks` | yes | `fldk0ivgicPS6smot` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldjHXvjURsbEU26C", "prefersSingleRecordLink": false}` |
| 35 | `Contact Source` | `singleLineText` | yes | `fldCSgADcmFPk0LqK` | `contact_source` |  |
| 36 | `Contact Type` | `singleSelect` | yes | `fldFJllLRC8Zj1fr3` | `contact_type` | `{"choices": []}` |
| 37 | `Contact Types` | `singleSelect` | yes | `fldK2ikn46F0Io3Xo` | `contact_types` | `{"choices": [{"id": "sel1VDvWyP8J9LuaV", "name": "Lead", "color": "blueLight2"}, {"id": "selg4v7zemsToeC5M", "name": "Prospect", "color": "cyanLight2"}, {"id": "selkjDBRarbS23c4F", "name": "Customer", "color": "tealLight2"}]}` |
| 38 | `Conversations` | `multipleRecordLinks` | yes | `fldZdh8t0RVAhVN7H` | `conversations` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldN73VNNa8GZM7rr", "prefersSingleRecordLink": false}` |
| 39 | `Conversion Date` | `date` | yes | `fldRwndubDBx76wAe` | `conversion_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 40 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldUFrneJO0pMfdHY` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldLfgX3WhIqwzDKM", "prefersSingleRecordLink": false}` |
| 41 | `Conversion Type` | `multilineText` | yes | `fldUOOnNqA8XjRezd` | `conversion_type` |  |
| 42 | `Country` | `singleSelect` | yes | `fldwuoP4tCTvXJO60` | `country` | `{"choices": [{"id": "selcN30vNAAfqQ46D", "name": "", "color": "blueLight2"}, {"id": "selAWbSaDt3orHK3C", "name": "United States", "color": "cyanLight2"}, {"id": "selBlH3KRvCBiPk40", "name": "South Africa", "color": "tealLight2"}, {"id": "selKNMOM54Mu1tlB0", "name": "South Korea", "color": "greenLight2"}, {"id": "sel00eYBGKWkaqpAz", "name": "Croatia", "color": "yellowLight2"}, {"id": "selmbDZbCFcgKjA9k", "name": "United States ", "color": "orangeLight2"}, {"id": "seljdzQaujBpZb7iz", "name": "Thailand", "color": "redLight2"}, {"id": "selMF5XLKpOTBLnda", "name": "Pakistan", "color": "pinkLight2"}, {"id": "selxHgWEX6ah6vIg9", "name": "Australia", "color": "purpleLight2"}, {"id": "sel8OMbrh8fLwY7jg", "name": "England", "color": "grayLight2"}, {"id": "selUHn9ZVFRGFrexT", "name": "Spain", "color": "blueLight1"}, {"id": "selGsk8hshOqZRggK", "name": "Israel", "color": "cyanLight1"}, {"id": "selmxf9UakGLXwzmq", "name": "Italy", "color": "tealLight1"}, {"id": "sel0ZSOtbfxyQGqiJ", "name": "United Arab Emirates", "color": "greenLight1"}, {"id": "sel1ArIHQA4q9kdzk", "name": "Ukraine", "color": "yellowLight1"}, {"id": "selcMcDNuhoSF4WAr", "name": "Honduras", "color": "orangeLight1"}, {"id": "sel1nfrIb2IIYtkFc", "name": "Turkey", "color": "redLight1"}, {"id": "selr75KGDY82czUbH", "name": "United Stateshttps://www.linkedin.com/sales/lead/ACwAADTX0AgBGfro530ENBmY5_E5w_Qq7yjGr64,NAME_SEARCH,d_SM?_ntb=uZq7%2FzjnQzmzrxzG%2BcHlcw%3D%3D", "color": "pinkLight1"}, {"id": "selco8dTuYgBR4sxG", "name": "Taiwan", "color": "purpleLight1"}, {"id": "selHobcBWCf73gbVI", "name": "China", "color": "grayLight1"}, {"id": "selbjTeboTIn4VMdZ", "name": "Unites States", "color": "blueBright"}, {"id": "selVqKKFMYgH2eAS0", "name": "Latvia", "color": "cyanBright"}, {"id": "selOtsZKNwcrdYQHK", "name": "Philippines", "color": "tealBright"}, {"id": "selW6hA7qjLA5D4rP", "name": "United Kingdom", "color": "greenBright"}, {"id": "selYKBuj15rUBkbFX", "name": "Belgium", "color": "yellowBright"}, {"id": "sel0c5CDv8NqgkuWp", "name": "Canada ", "color": "orangeBright"}, {"id": "selGov7UOTX7zYPWt", "name": "Egypt", "color": "redBright"}, {"id": "sel0d3Rw5iK2MY7Za", "name": "Canada", "color": "pinkBright"}, {"id": "selk0DxM9lu4ERufz", "name": "Algeria", "color": "purpleBright"}]}` |
| 43 | `created .` | `createdTime` | yes | `fldv7voIrb08jvnCl` | `created` | `{"result": {"type": "dateTime", "options": {"timeZone": "client", "dateFormat": {"name": "local", "format": "l"}, "timeFormat": {"name": "12hour", "format": "h:mma"}}}}` |
| 44 | `Created Accounts On Channels` | `multipleSelects` | yes | `fld8N5SE9StoNZ7Bg` | `created_accounts_on_channels` | `{"choices": []}` |
| 45 | `Date of Birth` | `multilineText` | yes | `flddS7vGvcb5wsgy6` | `date_of_birth` |  |
| 46 | `Days Since Last Touch` | `multilineText` | yes | `fld2KcfQEWlWPOg4T` | `days_since_last_touch` |  |
| 47 | `Days Until Next Task` | `multilineText` | yes | `fldrcoci5yZrz3aKe` | `days_until_next_task` |  |
| 48 | `Deals` | `multipleRecordLinks` | yes | `fldcB8HVM3s9pp7Kj` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "flde5080oah4Bb4iR", "prefersSingleRecordLink": false}` |
| 49 | `Delegation - Date + Time` | `date` | yes | `fld7SAYQ43EScn7Ek` | `delegation_date_time` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 50 | `Display Name` | `multilineText` | yes | `fldKkZOQGWxljlmwt` | `display_name` |  |
| 51 | `Display Name copy` | `multilineText` | yes | `fldw59GrsQO28ZQ1M` | `display_name_copy` |  |
| 52 | `Do Not Contact` | `checkbox` | yes | `fldp8IGkgvIls9HVM` | `do_not_contact` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `Do you own your home? (Trailers & mobile homes are NOT eligible at this time)` | `singleLineText` | yes | `fldF6eMkTe7bLLHuv` | `do_you_own_your_home_trailers_and_mobile_homes_are_not_eligible_at_this_time` |  |
| 54 | `Email` | `multilineText` | yes | `fldDcYIbtTpCQsrg8` | `email` |  |
| 55 | `Enrichment Status` | `singleSelect` | yes | `fldN2fZ08ixnxdhBp` | `enrichment_status` | `{"choices": [{"id": "seli5yKlDirMPzcke", "name": "Non Enriched ", "color": "blueLight2"}, {"id": "selzhrK5e33Tpm0bC", "name": "Limited Enrichement ", "color": "cyanLight2"}, {"id": "sel9ElHxa848zgxe9", "name": "Semi Enriched ", "color": "tealLight2"}, {"id": "sel0nj3VevIIm5xA4", "name": "Fully Enriched", "color": "greenLight2"}]}` |
| 56 | `Events` | `multipleRecordLinks` | yes | `fldu1yMSz7xJhDTwh` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldVCtUoDwlmo7sGh", "prefersSingleRecordLink": false}` |
| 57 | `Facebook ` | `multilineText` | yes | `fldXskbOQa7JpaXIh` | `facebook` |  |
| 58 | `fbclid` | `multilineText` | yes | `flduq6CBiKEnmVAMb` | `fbclid` |  |
| 59 | `Final Speed to Lead` | `singleLineText` | yes | `fldvk7ZlKxzlRAwVy` | `final_speed_to_lead` |  |
| 60 | `First Name ` | `multilineText` | yes | `fld97T65bHL6wX4iD` | `first_name` |  |
| 61 | `First Oureach Time ` | `date` | yes | `fldMdkPQpTLjo2UtA` | `first_oureach_time` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 62 | `First Touch Date` | `date` | yes | `fld5AswJjVU3wkNRN` | `first_touch_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 63 | `First Touch URL` | `multilineText` | yes | `fldl5WHsNXlDNI0BB` | `first_touch_url` |  |
| 64 | `From field: Contacts` | `multipleRecordLinks` | yes | `fldjHXvjURsbEU26C` | `from_field_contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldk0ivgicPS6smot", "prefersSingleRecordLink": false}` |
| 65 | `Funnel ID` | `singleLineText` | yes | `fldVZgATXushdmdqL` | `funnel_id` |  |
| 66 | `gclid` | `multilineText` | yes | `fldtPFvnTW0O8mB8B` | `gclid` |  |
| 67 | `GHL- Contact Link` | `multilineText` | yes | `fldBTkYJ677a68ktU` | `ghl_contact_link` |  |
| 68 | `GHL ID` | `multilineText` | yes | `fldJiV1fQ90PdpjcR` | `ghl_id` |  |
| 69 | `Hidden Bot FIeld ` | `singleSelect` | yes | `fldCgDSuWIxLXZQYu` | `hidden_bot_field` | `{"choices": [{"id": "selaFEcgbG4rDWsxw", "name": "Yes ", "color": "blueLight2"}, {"id": "seloZdSAPrUWVpHhD", "name": "No", "color": "cyanLight2"}]}` |
| 70 | `How Is Your Credit Score?` | `singleLineText` | yes | `fldg6aXWBHMLWW5cU` | `how_is_your_credit_score` |  |
| 71 | `Instagram ` | `multilineText` | yes | `fldUs3AYqJ7sNDybn` | `instagram` |  |
| 72 | `Instagram - Chat Link` | `multilineText` | yes | `fldzAiAtORpByElJd` | `instagram_chat_link` |  |
| 73 | `Intellius Report` | `multilineText` | yes | `fldNhf04wWjoSCbiG` | `intellius_report` |  |
| 74 | `Invocie Paid Date` | `date` | yes | `fld8aP4KlfamAnghG` | `invocie_paid_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 75 | `Invocies & Estimates` | `singleLineText` | yes | `fldPeVFeyvv9LSCtC` | `invocies_and_estimates` |  |
| 76 | `journey_stage` | `singleSelect` | yes | `fldPL1JXZ5R9XWXcX` | `journey_stage` | `{"choices": [{"id": "selPi9nlaxQpRyLPo", "name": "anonymous", "color": "tealDark1"}]}` |
| 77 | `Landing Page` | `multilineText` | yes | `fldQ0Y5D2DTxdtQbv` | `landing_page` |  |
| 78 | `Last Modified` | `lastModifiedTime` | yes | `fldGD6uYEewpwkOfn` | `last_modified` | `{"result": {"type": "dateTime", "options": {"timeZone": "client", "dateFormat": {"name": "local", "format": "l"}, "timeFormat": {"name": "12hour", "format": "h:mma"}}}, "isValid": true, "referencedFieldIds": []}` |
| 79 | `Last Name` | `multilineText` | yes | `fldpzYBMhql9Z26A9` | `last_name` |  |
| 80 | `Last Purchase Date` | `date` | yes | `fldKMrpz8IQxIfIcK` | `last_purchase_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 81 | `Lead ID` | `singleLineText` | yes | `fldtHjAPThLgvF0G6` | `lead_id` |  |
| 82 | `Lead Score` | `number` | yes | `fldclrqyNLy4SmAjX` | `lead_score` | `{"precision": 0}` |
| 83 | `Lead Score Band` | `multilineText` | yes | `fldWlxDa1retx7Dgh` | `lead_score_band` |  |
| 84 | `Lead Source ` | `singleLineText` | yes | `fld7hQjDGrDauh44w` | `lead_source` |  |
| 85 | `Lifecycle Status` | `singleSelect` | yes | `fldeT5wJcUB8GaiqM` | `lifecycle_status` | `{"choices": [{"id": "selC1uqZxmrm0Dwjm", "name": "New", "color": "blueLight2"}, {"id": "selAdjKs8vuEVP2AV", "name": "Working", "color": "cyanLight2"}, {"id": "sel7mIT0P87TzBjKT", "name": "Qualified", "color": "tealLight2"}, {"id": "sel3PB38p04sfAexb", "name": "Nurture", "color": "greenLight2"}, {"id": "selUTYXZWLDnEPftw", "name": "Active", "color": "yellowLight2"}, {"id": "selzahmJifIC3i0RV", "name": "Unqualified", "color": "orangeLight2"}]}` |
| 86 | `Linkdin - Sales Nav` | `multilineText` | yes | `fldkCdrDUu7gXwoGR` | `linkdin_sales_nav` |  |
| 87 | `LinkedIn` | `singleLineText` | yes | `fldTV3AoIX8fffzSy` | `linkedin` |  |
| 88 | `Linkedin - Chat Link` | `multilineText` | yes | `fldANaMVQyE885fMy` | `linkedin_chat_link` |  |
| 89 | `Location - For Enrichment` | `multilineText` | yes | `fldFXuExXK4TyGqhm` | `location_for_enrichment` |  |
| 90 | `Locations` | `multipleRecordLinks` | yes | `fld6nWRwo4Y0hGwbv` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldpHltpW3iLADjSr", "prefersSingleRecordLink": false}` |
| 91 | `Main Phone ` | `phoneNumber` | yes | `fldjRwj6SvEoAISgl` | `main_phone` |  |
| 92 | `Meetings` | `singleLineText` | yes | `fldOOHCJDtNHG42zP` | `meetings` |  |
| 93 | `Messenger - Chat Link` | `multilineText` | yes | `fldsAkVnoB6ZRzgK5` | `messenger_chat_link` |  |
| 94 | `Next Action Text` | `multilineText` | yes | `fldH6GYLxVwRDy8Ai` | `next_action_text` |  |
| 95 | `Niche` | `multipleRecordLinks` | yes | `fldzjDbejtbHukBYf` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldiDc8SmGjqKiCIw", "prefersSingleRecordLink": false}` |
| 96 | `Offers` | `multipleRecordLinks` | yes | `fldHNnTYfUndmzwg2` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fld6DoAYniDxrhf7n", "prefersSingleRecordLink": false}` |
| 97 | `Outreach Attempts` | `number` | yes | `fldVZoIQumJgsUXbl` | `outreach_attempts` | `{"precision": 1}` |
| 98 | `Outreach Stage` | `singleSelect` | yes | `fldt2wtG8nn6YmIw1` | `outreach_stage` | `{"choices": [{"id": "selsl5M5WOnQfeV5d", "name": "In Queue", "color": "blueLight2"}, {"id": "selGstlcnyCglrtdc", "name": "Reply Guy", "color": "blueLight2"}, {"id": "selECdDoUyCwnE2B5", "name": "Replied to Comment ", "color": "greenLight2"}, {"id": "selF03i1NONGJ0xZU", "name": "Dm'd - Sent", "color": "cyanLight2"}, {"id": "sel63JMmCdcXvehxa", "name": "Waiting on DM Reply", "color": "blueLight2"}, {"id": "self6z4Vgcb3FKLWE", "name": "Replied in DM", "color": "tealLight2"}]}` |
| 99 | `Owner` | `singleCollaborator` | yes | `fld24kgRgDyyAgADM` | `owner` |  |
| 100 | `Payment Links` | `singleLineText` | yes | `fldaGksoRSPfcw6Pp` | `payment_links` |  |
| 101 | `Phone` | `multilineText` | yes | `fldfx8OdmscHeuG8Z` | `phone` |  |
| 102 | `Position` | `multilineText` | yes | `fldqrEILW3zGpnHnB` | `position` |  |
| 103 | `Postal Code` | `multilineText` | yes | `fld2vp6eCecgnxqay` | `postal_code` |  |
| 104 | `Posting Accounts On Channels` | `multipleSelects` | yes | `fldDQOXyFD4g4HFfP` | `posting_accounts_on_channels` | `{"choices": []}` |
| 105 | `Posts` | `multipleRecordLinks` | yes | `fld2TDOLSIchtt1wJ` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldFmZfn5i4HY5yjg", "prefersSingleRecordLink": false}` |
| 106 | `Posts copy` | `multipleRecordLinks` | yes | `fldx4Centi9AVYBCC` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldaxYFZGS10qA8p9", "prefersSingleRecordLink": false}` |
| 107 | `Preferred Contact Method` | `singleSelect` | yes | `fldUFUD34HElbZEg0` | `preferred_contact_method` | `{"choices": [{"id": "selEZSTMGBNBmSpLI", "name": "Email", "color": "blueLight2"}, {"id": "selupnGYrXeqBXSOz", "name": "Phone", "color": "cyanLight2"}, {"id": "sel7u6CXaI6n5Mi9K", "name": "SMS", "color": "tealLight2"}, {"id": "selWeyWUos1Y2b6z8", "name": "DM", "color": "greenLight2"}]}` |
| 108 | `Primary Channel` | `singleSelect` | yes | `fldbw6xl5xJaXH3k8` | `primary_channel` | `{"choices": [{"id": "selmqh4Spo8rOapo0", "name": "Meta", "color": "blueLight2"}, {"id": "selA9OTwnJ61ZEx42", "name": "Google", "color": "cyanLight2"}, {"id": "sel9KOOEShFxDuFIV", "name": "Referral", "color": "tealLight2"}, {"id": "selPQSnu9GiJrgyNq", "name": "TikTok", "color": "greenLight2"}, {"id": "selnws1Z1YyCjal9H", "name": "Cold Call", "color": "yellowLight2"}, {"id": "selA6aLOfnxWk50ND", "name": "LinkedIn", "color": "orangeLight2"}, {"id": "sel1GuhHUNNc5fNuu", "name": "Instagram", "color": "redLight2"}, {"id": "selHN2uuPPMcJvAIJ", "name": "YouTube", "color": "pinkLight2"}, {"id": "selPACbGN1W8Sh1IC", "name": "Facebook", "color": "purpleLight2"}]}` |
| 109 | `Properties` | `multipleRecordLinks` | yes | `fldqgbREaRzUAAGkx` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldwO21fb6RZfXgT7", "prefersSingleRecordLink": false}` |
| 110 | `Qualfied Status` | `singleLineText` | yes | `fldCxlCqT5y0JYmAX` | `qualfied_status` |  |
| 111 | `Question #1 ()` | `singleLineText` | yes | `fldepooNpas6Z6KME` | `question_1` |  |
| 112 | `Question #2 ()` | `singleLineText` | yes | `fld8jI6P7mPGzPwBG` | `question_2` |  |
| 113 | `Question #3 ()` | `singleLineText` | yes | `fldy68061QSC5GM3F` | `question_3` |  |
| 114 | `Question #4 ()` | `singleLineText` | yes | `fldTFnDuGYQX93hdc` | `question_4` |  |
| 115 | `Question #5 ()` | `singleLineText` | yes | `fldBTlpTWGRWJ7Qso` | `question_5` |  |
| 116 | `Question #6 ()` | `singleLineText` | yes | `fldduaVRGJ3l0hKsG` | `question_6` |  |
| 117 | `Question #7 ()` | `singleLineText` | yes | `fldQ1SvprWY3WJapy` | `question_7` |  |
| 118 | `Question #8 ()` | `singleLineText` | yes | `fldGgDbMy0imlxEVp` | `question_8` |  |
| 119 | `Record URL` | `multilineText` | yes | `fldkiLSpOtIVeOAzk` | `record_url` |  |
| 120 | `Reddit` | `multilineText` | yes | `fldzuLhYrc1tUKhWF` | `reddit` |  |
| 121 | `Reddit - Chat Link` | `multilineText` | yes | `fldhRXw0lG04fhNkO` | `reddit_chat_link` |  |
| 122 | `Refferer` | `multilineText` | yes | `fldNapDh82lYv8FP3` | `refferer` |  |
| 123 | `Reply Date` | `date` | yes | `fldySMdmhGgHbVsAk` | `reply_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 124 | `Reporting` | `multipleRecordLinks` | yes | `fldJzzCoX25JhL5zG` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldQGpkIaS6cMn9bG", "prefersSingleRecordLink": false}` |
| 125 | `Research` | `multipleRecordLinks` | yes | `fldMCBAmP8CiYjOxx` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fld3gECGqG741J4Xd", "prefersSingleRecordLink": false}` |
| 126 | `Role` | `singleLineText` | yes | `fldfnxx8a6A3MfcmC` | `role` |  |
| 127 | `Sales Stage` | `singleSelect` | yes | `fldK2n8QpNEDIGt7q` | `sales_stage` | `{"choices": [{"id": "selsl5M5WOnQfeV5d", "name": "Enriching ", "color": "pinkLight2"}, {"id": "selCApKpebunETBtv", "name": "Starting Outreach ", "color": "grayLight2"}, {"id": "selNHaQjhzMqpvpFy", "name": "Replied to Bait", "color": "redLight2"}, {"id": "selGstlcnyCglrtdc", "name": "Reply Guy", "color": "blueLight2"}, {"id": "sel63JMmCdcXvehxa", "name": "Waiting on DM Reply", "color": "yellowLight2"}, {"id": "selF03i1NONGJ0xZU", "name": "Dm'd - Sent", "color": "cyanLight2"}, {"id": "self6z4Vgcb3FKLWE", "name": "Replied in DM", "color": "tealLight2"}, {"id": "selmm1IJbH0QU1lge", "name": "Intrested", "color": "greenLight2"}, {"id": "selhuOCydgvOe3ezS", "name": "Not Intrested", "color": "orangeLight2"}]}` |
| 128 | `Session ID` | `multilineText` | yes | `fld6V71Fwt2PgC5SF` | `session_id` |  |
| 129 | `Show Accounts Fields` | `checkbox` | yes | `fldJmswzSfAMP1yk3` | `show_accounts_fields` | `{"icon": "check", "color": "greenBright"}` |
| 130 | `Show Chat Fields` | `checkbox` | yes | `fldiJQRRXbaVhenIe` | `show_chat_fields` | `{"icon": "check", "color": "greenBright"}` |
| 131 | `Show Lead Fields` | `checkbox` | yes | `fld6FOVjZwSttvPcz` | `show_lead_fields` | `{"icon": "check", "color": "greenBright"}` |
| 132 | `Show Status Fields` | `checkbox` | yes | `fldwD2qx9A30F1n74` | `show_status_fields` | `{"icon": "check", "color": "greenBright"}` |
| 133 | `Show Tracking Fields` | `checkbox` | yes | `fldUVH49pxUjBaLZ5` | `show_tracking_fields` | `{"icon": "check", "color": "greenBright"}` |
| 134 | `Sources` | `multipleRecordLinks` | yes | `fldZNj5XB0lqdgH25` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldyMz0dRZuCagyyX", "prefersSingleRecordLink": false}` |
| 135 | `Speed to Lead ` | `singleLineText` | yes | `fldVR55yPVFdoNPTb` | `speed_to_lead` |  |
| 136 | `Speed to Lead Range` | `singleSelect` | yes | `fldh96SBSQ2W4b2Nz` | `speed_to_lead_range` | `{"choices": [{"id": "selRwRccofazg4Yq5", "name": "Less Than 2 Hours", "color": "blueLight2"}, {"id": "sel9iSOR0Zp4iRsDB", "name": "2 Hrs - 24 Hours", "color": "cyanLight2"}, {"id": "selon4kCuNNwyOLnP", "name": "24-48 Hrs", "color": "tealLight2"}, {"id": "sel46TL5uLWzNLbMc", "name": "48-96 Hours", "color": "greenLight2"}, {"id": "selvhbGmz1eLDTAwM", "name": "96+ Hours", "color": "yellowLight2"}]}` |
| 137 | `Stale Flag` | `multilineText` | yes | `fldoDRV7ToLtQ7Wiv` | `stale_flag` |  |
| 138 | `State ` | `singleSelect` | yes | `fldIaavMwqejSVARU` | `state` | `{"choices": [{"id": "sel4Fgeg4ZevK4etw", "name": "", "color": "blueLight2"}, {"id": "sel4szOS9I6N8ToMP", "name": "Texas", "color": "cyanLight2"}, {"id": "seliDhSUmW9bZuEDX", "name": "California", "color": "tealLight2"}, {"id": "selxuB8hyJwvmA75r", "name": "North Carolina", "color": "greenLight2"}, {"id": "selZ04pu4G9HNip0n", "name": "New York", "color": "yellowLight2"}, {"id": "selUwNmOEUawXJS8y", "name": "Colorado", "color": "orangeLight2"}, {"id": "sel3k67MZ3sg3LsED", "name": "New Jersey", "color": "redLight2"}, {"id": "selindhTDQU2Mpeno", "name": "Missouri", "color": "pinkLight2"}, {"id": "sel8Ct6f8ZKCMYnfY", "name": "Utah", "color": "purpleLight2"}, {"id": "selKuOgIuCc8fDtc0", "name": "West Virginia", "color": "grayLight2"}, {"id": "selsoJ3vGl1qmwU53", "name": "Florida", "color": "blueLight1"}, {"id": "sell8OXSIPJMPhR6p", "name": "Massachusetts", "color": "cyanLight1"}, {"id": "selvINmREDt2uVCC7", "name": "Illinois", "color": "tealLight1"}, {"id": "selPrK7Zgui3G4zl6", "name": "Minnesota", "color": "greenLight1"}, {"id": "selMBpuUyaiNcBdbS", "name": "Oregon", "color": "yellowLight1"}, {"id": "selwhsinjYEjqMejR", "name": "Wisconsin", "color": "orangeLight1"}, {"id": "selqkWM7x6cirq0OE", "name": "Nevada", "color": "redLight1"}, {"id": "selzO1AENzHgxp7EQ", "name": "Arizona", "color": "pinkLight1"}, {"id": "sel59HRKGcrPXouTZ", "name": "Maryland", "color": "purpleLight1"}, {"id": "seluVfoVCRA3rW2ga", "name": "Connecticut", "color": "grayLight1"}, {"id": "seluKqegcoEkjng8f", "name": "Tennessee", "color": "blueBright"}, {"id": "sel9u0XUuqoNwxMhc", "name": "Virginia", "color": "cyanBright"}, {"id": "selDFTezIkdb6ks0g", "name": "South Carolina", "color": "tealBright"}, {"id": "selLOS0lsUHECbe2W", "name": "Vermont", "color": "greenBright"}, {"id": "selzZysIMYfR81bof", "name": "Washington", "color": "yellowBright"}, {"id": "selk7DHvPDufqHcX7", "name": "Maine", "color": "orangeBright"}, {"id": "selakj4V3HvNQlXO4", "name": "Bermuda", "color": "redBright"}, {"id": "selaWQFwERowbrQqC", "name": "Pennsylvania", "color": "pinkBright"}, {"id": "selbegoN7rWgyzV6c", "name": "New York ", "color": "purpleBright"}, {"id": "selHu3iWfMR4zIKlT", "name": "Ohio", "color": "grayBright"}, {"id": "selHYz3SYJVRobJbm", "name": "GA", "color": "blueDark1"}, {"id": "sel77EazQASW4g0bm", "name": "Oklahoma", "color": "cyanDark1"}, {"id": "selm5VBPNHQNGvhke", "name": "IL", "color": "tealDark1"}, {"id": "seligbPvUwZsTn5qg", "name": "District of Columbia", "color": "greenDark1"}, {"id": "selHIC0hf2O3kIsNa", "name": "CA", "color": "yellowDark1"}, {"id": "sela70uxjzfLFMBph", "name": "Oregon ", "color": "orangeDark1"}, {"id": "seltAPUmkDxSlM3zE", "name": "High Wycombe", "color": "redDark1"}, {"id": "selElvILuSvwmOZeA", "name": "MA", "color": "pinkDark1"}, {"id": "selw9PsG6TP6IC85G", "name": "FL", "color": "purpleDark1"}, {"id": "sel6xYCTQEnev0Wsk", "name": "MN", "color": "grayDark1"}, {"id": "selrUMIYh7WXmJA1Y", "name": "Ontario", "color": "blueLight2"}, {"id": "selg5lKGvW2jpqrqa", "name": "Michigan", "color": "cyanLight2"}, {"id": "sel0O8auNC3COTRM1", "name": "DC", "color": "tealLight2"}, {"id": "selauwJFvVWfzASnP", "name": "Georgia ", "color": "greenLight2"}, {"id": "selwnqKT82VujiTTA", "name": "OR", "color": "yellowLight2"}, {"id": "selhRKXJAvbcJj7Ws", "name": "Arkansas", "color": "orangeLight2"}, {"id": "selrZLc5Ml2C6TztQ", "name": "Georgia", "color": "redLight2"}, {"id": "seluykQl6hXDru8JJ", "name": "Utah ", "color": "pinkLight2"}, {"id": "selNHF48QeSmA5P4p", "name": "Washington ", "color": "purpleLight2"}, {"id": "sel5N1UpSypwMPONv", "name": "Kentucky", "color": "grayLight2"}, {"id": "selzPViOOGCgYhdKY", "name": "Alabama", "color": "blueLight1"}, {"id": "selHasFNZ6tliNMIV", "name": "British Columbia", "color": "cyanLight1"}, {"id": "selcn15LvgzTsGH7j", "name": "South Dakota", "color": "tealLight1"}, {"id": "selAuARh6FKMMLrzK", "name": "PA", "color": "greenLight1"}, {"id": "selUFG1A7HWHwBujE", "name": "Indiana", "color": "yellowLight1"}, {"id": "selgw1Hr65CvyGjlf", "name": "Idaho", "color": "orangeLight1"}, {"id": "sel6iwjEQ7iLbvt7K", "name": "Michigan ", "color": "redLight1"}, {"id": "selsa8luydEwbBGMF", "name": "Algiers", "color": "pinkLight1"}, {"id": "selHXaesbgVXYTl92", "name": "Rhode Island", "color": "purpleLight1"}, {"id": "selro7DLhd8Q9LW7t", "name": "New Jersey ", "color": "grayLight1"}]}` |
| 139 | `Step ID` | `singleLineText` | yes | `fldbBYRy6uNFPbDbk` | `step_id` |  |
| 140 | `Street Address` | `multilineText` | yes | `fldE0ceh8Of14dHh3` | `street_address` |  |
| 141 | `tags` | `singleLineText` | yes | `fldsPwb23H8tpbGbN` | `tags` |  |
| 142 | `Tagss` | `multipleSelects` | yes | `fldZhZpvpUmQZpvIS` | `tagss` | `{"choices": [{"id": "selLS2NcK2qgcBC7M", "name": "solar audit", "color": "blueLight2"}, {"id": "seluYjzPdme5GDyR3", "name": "quote", "color": "cyanLight2"}, {"id": "seliBzhcYKkLAX6OR", "name": "agency", "color": "tealLight2"}, {"id": "selgcpBvcNz49v5NS", "name": "ebook", "color": "greenLight2"}, {"id": "selCBPbboYWd9flzN", "name": "coaching", "color": "yellowLight2"}, {"id": "selyygXoqcTqr13bm", "name": "video lead", "color": "orangeLight2"}, {"id": "selT69HXg0OF5TivM", "name": "cold", "color": "redLight2"}, {"id": "selGZASr5ikOD3eM9", "name": "b2b", "color": "pinkLight2"}, {"id": "selABwM8i3guxZgJq", "name": "local search", "color": "purpleLight2"}, {"id": "selQeSO80X8m7i8cH", "name": "content", "color": "grayLight2"}, {"id": "sel7lHMOvWmfThWoS", "name": "install", "color": "blueLight1"}, {"id": "selknybwoscTkPRmV", "name": "ad lead", "color": "cyanLight1"}, {"id": "selgREmuzpPgtBlCO", "name": "video", "color": "tealLight1"}, {"id": "sel7r2SIFGAgRC2CD", "name": "network", "color": "greenLight1"}, {"id": "selEev3MFuISAYgX5", "name": "estimate", "color": "yellowLight1"}, {"id": "selEcjFbZ2m7lp96I", "name": "organic", "color": "orangeLight1"}, {"id": "selP7wYH5Dahga2bM", "name": "member", "color": "redLight1"}, {"id": "selY2sOabFNLu4TBF", "name": "ad", "color": "pinkLight1"}, {"id": "selN7ZZPOP2DYiZzA", "name": "consulting", "color": "purpleLight1"}, {"id": "selHP6slfuvWIYmdm", "name": "shorts", "color": "grayLight1"}]}` |
| 143 | `Telegram` | `multilineText` | yes | `fldng9RDecFVXJ6yD` | `telegram` |  |
| 144 | `Telegram - Chat Link` | `multilineText` | yes | `flddIli6YS8mZp3bq` | `telegram_chat_link` |  |
| 145 | `Tik Tok` | `multilineText` | yes | `fldMrXO8W2cHkuIHM` | `tik_tok` |  |
| 146 | `Tik Tok - Chat Link` | `multilineText` | yes | `fldqE6dUdXzRhWGvb` | `tik_tok_chat_link` |  |
| 147 | `Timestamp` | `singleLineText` | yes | `fldXHDPDxgDPJHl0D` | `timestamp` |  |
| 148 | `Timezone` | `singleSelect` | yes | `fldxGUTdLxvJ3Kwlj` | `timezone` | `{"choices": [{"id": "selekTmP7ZmJjpYxW", "name": "", "color": "blueLight2"}, {"id": "selM3htfEJOd8ElrO", "name": "EST", "color": "cyanLight2"}, {"id": "selmOSF5cBeStR9lH", "name": "CST", "color": "tealLight2"}, {"id": "sela3XtQPDd6EBD1C", "name": "SAST", "color": "greenLight2"}, {"id": "sellXwGRVLri8byf4", "name": "PST ", "color": "yellowLight2"}, {"id": "seldWSld0xmEAvKby", "name": "Korea Standard TIme", "color": "orangeLight2"}, {"id": "seln4br5NIqIKQHOA", "name": "CEST", "color": "redLight2"}, {"id": "selyiLIMP0dYhVORq", "name": "MT ", "color": "pinkLight2"}, {"id": "seljENIAVT8YcMa4P", "name": "Indochina Time", "color": "purpleLight2"}, {"id": "sel0s30DPxHUWIwso", "name": "Australian Western Standard Time", "color": "grayLight2"}, {"id": "sel788D4LdPBJFL1C", "name": "British Summer Time", "color": "blueLight1"}, {"id": "sel9a86oZ7Uy6QGDL", "name": "CET ", "color": "cyanLight1"}, {"id": "selwdGPyX0hbn8mpb", "name": "Israel Daylight Time", "color": "tealLight1"}, {"id": "selKN7qL8pYVeaUPA", "name": "Arizona Time", "color": "greenLight1"}, {"id": "selFoBuvof5z2FK4y", "name": "Gulf Standard Time", "color": "yellowLight1"}, {"id": "selutSrsgbhtI7wUW", "name": "Eastern European Standard Time", "color": "orangeLight1"}, {"id": "selTU31jtvmfowv76", "name": "Eastern European Summer Time", "color": "redLight1"}, {"id": "selkp3nrNJNaurufV", "name": "ADT", "color": "pinkLight1"}, {"id": "selz7bYKmMkNYzg8w", "name": "China Standard Time", "color": "purpleLight1"}, {"id": "selu2NkwXdybOmQIW", "name": "GMT ", "color": "grayLight1"}, {"id": "selRpoC4x9yuA4R9z", "name": "EET", "color": "blueBright"}, {"id": "sel47RyH35kq8Scwb", "name": "PHT", "color": "cyanBright"}]}` |
| 149 | `Traffic Type ` | `singleLineText` | yes | `fldns7l0XxS6FxhrQ` | `traffic_type` |  |
| 150 | `Traige Date` | `date` | yes | `fldhT3iHrBca0zu1U` | `traige_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 151 | `Units` | `multipleRecordLinks` | yes | `fldVUvRiXWrB84EDP` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldrmlNEPUNbrZVnp", "prefersSingleRecordLink": false}` |
| 152 | `UTM Campaign` | `multilineText` | yes | `fldi933PIFhk8rOFQ` | `utm_campaign` |  |
| 153 | `UTM Content` | `multilineText` | yes | `fldQfP17lc9GlksZu` | `utm_content` |  |
| 154 | `UTM Medium` | `multilineText` | yes | `fldK8PcjmH7apUPu7` | `utm_medium` |  |
| 155 | `UTM Source` | `multilineText` | yes | `fldRfML1bGmVVPMKf` | `utm_source` |  |
| 156 | `UTM Term ` | `multilineText` | yes | `fldwcvLWm4a72jqd9` | `utm_term` |  |
| 157 | `View Agentic Fields` | `checkbox` | yes | `fldjWFP5q7ASNKH00` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 158 | `View Count Fields` | `checkbox` | yes | `fldxY4lml6fyOpHaQ` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 159 | `View Date Fields` | `checkbox` | yes | `fldNjiksZQWdVLuLe` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 160 | `View Formula Fields` | `checkbox` | yes | `fld8WgomRN3pyLd6B` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 161 | `View ID Fields` | `checkbox` | yes | `fld95HSGapn2iusgO` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 162 | `View Info Fields` | `checkbox` | yes | `fldK9nv0NdXwAWA2C` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 163 | `View KPI Fields` | `checkbox` | yes | `fldtJaqv5eMD0kCSr` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 164 | `View Linked Fields` | `checkbox` | yes | `fldPGYpz0J0lx6tq0` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 165 | `View Standard Fields` | `checkbox` | yes | `fldLtJkjJI3PnK7fg` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 166 | `Website` | `multilineText` | yes | `fldJryCWB3Rm5Htpv` | `website` |  |
| 167 | `Whatsapp` | `multilineText` | yes | `fldEUQbwFtHFFdjrY` | `whatsapp` |  |
| 168 | `Whatsapp - Chat Link` | `multilineText` | yes | `fldGXmoWx5hxlA5Ke` | `whatsapp_chat_link` |  |
| 169 | `X` | `multilineText` | yes | `fldH4iPgrOuJRuv4M` | `x` |  |
| 170 | `X - Chat Link` | `multilineText` | yes | `fldzJxzqSk1ZvJGiE` | `x_chat_link` |  |
| 171 | `X - DMS Open` | `singleSelect` | yes | `fldjpnQ6kvlgOj2S9` | `x_dms_open` | `{"choices": [{"id": "selktVAPT96QhV08J", "name": "", "color": "blueLight2"}, {"id": "sel7YITNqWpG2cHc5", "name": "Waiting For Reply ", "color": "cyanLight2"}, {"id": "sel8gE74sE5We4bPA", "name": "Replied ", "color": "tealLight2"}]}` |
| 172 | `Youtube` | `multilineText` | yes | `flde7BIYAD0w6dyD3` | `youtube` |  |

## Conversion - Log (`tblvOss60bx1YaW0G`)

- Slug: `conversion_log`
- Primary field ID: `fldrmrceS1SoLSW56`
- Fields: 54
- Included fields: 54

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldoTGVXYbYe2Ghbg` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldEEFEQR7Cx6wUM0", "prefersSingleRecordLink": false}` |
| 2 | `Activity -  Log` | `multipleRecordLinks` | yes | `fld5bAnMxOFzZlOjW` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fld7BEuhEjqZNCisQ", "prefersSingleRecordLink": false}` |
| 3 | `Agreements` | `multipleRecordLinks` | yes | `fldfGLGUOppOGcX8N` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "flddGufk9oWTHfuAo", "prefersSingleRecordLink": false}` |
| 4 | `Channels` | `multipleRecordLinks` | yes | `fldW3pCimTTmtIgW7` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldZZT18MSW2BAHC9", "prefersSingleRecordLink": false}` |
| 5 | `Clients` | `multipleRecordLinks` | yes | `fldhjrasu0fuRZHXu` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldvg9q4bRL5xOP6G", "prefersSingleRecordLink": false}` |
| 6 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldyWN2H1an2G7EtR` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldZhe63iN335vGsZ", "prefersSingleRecordLink": false}` |
| 7 | `Companies` | `multipleRecordLinks` | yes | `fld5RBHcPxqNW2P1n` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldC6qHEDcdlGe9z7", "prefersSingleRecordLink": false}` |
| 8 | `Contacts` | `multipleRecordLinks` | yes | `fldLfgX3WhIqwzDKM` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldUFrneJO0pMfdHY", "prefersSingleRecordLink": false}` |
| 9 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldt9PqSLcdjPz0rJ` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldZo2lZmNsNolnYq", "prefersSingleRecordLink": false}` |
| 10 | `Conversation - Log 2` | `multipleRecordLinks` | yes | `fldxxOh5SA9BMzLih` | `conversation_log_2` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fld7FCH1sQzqmb2VB", "prefersSingleRecordLink": false}` |
| 11 | `Conversations` | `multipleRecordLinks` | yes | `fldGsCy73p514QAbk` | `conversations` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldHBwQ4r74ouG6BI", "prefersSingleRecordLink": false}` |
| 12 | `Conversion Create Date` | `date` | yes | `fldO4vYYsHBBKrUVO` | `conversion_create_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 13 | `conversion_id` | `multilineText` | yes | `fldrmrceS1SoLSW56` | `conversion_id` |  |
| 14 | `Conversion Last Modified Date` | `date` | yes | `fldp9TnqNVm6vlkg2` | `conversion_last_modified_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 15 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldAn9Uo5CxBJwwTV` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldvjyaXOAsCyA032", "prefersSingleRecordLink": false}` |
| 16 | `Conversion Review Date` | `date` | yes | `fldN9uZ99wqmYImEn` | `conversion_review_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 17 | `conversion_type` | `multilineText` | yes | `fld6QK7AF4w36BLEE` | `conversion_type` |  |
| 18 | `currency` | `multilineText` | yes | `fldxkZ5xl4A7daKMj` | `currency` |  |
| 19 | `Days Since Conversion` | `number` | yes | `fldytr40Iiz0apIvS` | `days_since_conversion` | `{"precision": 0}` |
| 20 | `Days Until Review` | `number` | yes | `fldDtC7GJeSzSYB8K` | `days_until_review` | `{"precision": 0}` |
| 21 | `Deals` | `multipleRecordLinks` | yes | `fldwrp5QrfOUCtqNu` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldVvsbnWnMiCjsWG", "prefersSingleRecordLink": false}` |
| 22 | `Enhanced Status` | `singleSelect` | yes | `fldYoPc66zHhWOBhe` | `enhanced_status` | `{"choices": [{"id": "seliJUjOR3rNhWYcI", "name": "Active", "color": "blueLight2"}, {"id": "seldstXGvTFTh5f7w", "name": "Inactive", "color": "cyanLight2"}, {"id": "selT9kfliK9M5HiX9", "name": "Pending", "color": "tealLight2"}, {"id": "sel5tht3Gn5Z4peBH", "name": "Paused", "color": "greenLight2"}, {"id": "selSHsRSB3NfxdOVp", "name": "At Risk", "color": "yellowLight2"}, {"id": "selTGflx5ohPYHmhj", "name": "Onboarding", "color": "orangeLight2"}, {"id": "selRRGw62Jtc79mub", "name": "Prospect", "color": "redLight2"}, {"id": "selU6vcJbUExkhkNz", "name": "Churned", "color": "pinkLight2"}, {"id": "sel0wh6OMBSIvo6iq", "name": "Client Success", "color": "purpleLight2"}, {"id": "selt63EidWugiu0IA", "name": "Renewal Due", "color": "grayLight2"}, {"id": "selRedpgq4DMcP0R9", "name": "Needs Attention", "color": "blueLight1"}]}` |
| 23 | `Events` | `multipleRecordLinks` | yes | `fldwadWYzq9xVK7Xz` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldlFeIVC5OWUBS8u", "prefersSingleRecordLink": false}` |
| 24 | `experience_bundle_id` | `multilineText` | yes | `fldCT7skqUl7JgNIn` | `experience_bundle_id` |  |
| 25 | `Formula: Is Active & Needs Review` | `number` | yes | `fldXoJ4CmErQZG2vN` | `formula_is_active_and_needs_review` | `{"precision": 0}` |
| 26 | `From field: Conversion - Log` | `multipleRecordLinks` | yes | `fldvjyaXOAsCyA032` | `from_field_conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldAn9Uo5CxBJwwTV", "prefersSingleRecordLink": false}` |
| 27 | `identity_id` | `multilineText` | yes | `fldY4rMogMZkQ9DvS` | `identity_id` |  |
| 28 | `KPI Score (Total)` | `number` | yes | `fldeyDxZPvqlRxZ9W` | `kpi_score_total` | `{"precision": 0}` |
| 29 | `metadata_json` | `multilineText` | yes | `fldPil8TGGeqE1VIf` | `metadata_json` |  |
| 30 | `Niche` | `multipleRecordLinks` | yes | `fldxld3St0mA2veKU` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldTLbqItkmxQccfN", "prefersSingleRecordLink": false}` |
| 31 | `Offers` | `multipleRecordLinks` | yes | `fldyv6u5Qm5egXu2m` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldqjCqKAmeQPYMTq", "prefersSingleRecordLink": false}` |
| 32 | `Posts` | `multipleRecordLinks` | yes | `fldOxu60aPOZNfW74` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldRDmEtVITDxWyAn", "prefersSingleRecordLink": false}` |
| 33 | `Posts copy` | `multipleRecordLinks` | yes | `fldjItwCLpLifKwdX` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldmOl45wiQWZr8Gg", "prefersSingleRecordLink": false}` |
| 34 | `Properties` | `multipleRecordLinks` | yes | `fldcUFYxIZEgMdTNs` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldvYANsaS8FhAjx3", "prefersSingleRecordLink": false}` |
| 35 | `Reporting` | `multipleRecordLinks` | yes | `fldLdOx7vR32QjNJA` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldQhBVKowzkdMgQ9", "prefersSingleRecordLink": false}` |
| 36 | `Research` | `multipleRecordLinks` | yes | `fldSftxlKPP8l1DJm` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldzWKXiGM7QFv59a", "prefersSingleRecordLink": false}` |
| 37 | `Sessions` | `singleLineText` | yes | `fldATpXbjogODoHhf` | `sessions` |  |
| 38 | `Sources` | `multipleRecordLinks` | yes | `fldH3gldUmlnsVpSk` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldCOjpaNK9a06pMG", "prefersSingleRecordLink": false}` |
| 39 | `Status` | `singleSelect` | yes | `fld0Daf47N3WJkd5m` | `status` | `{"choices": [{"id": "selunOYjlTxXu0OWx", "name": "Active", "color": "blueLight2"}, {"id": "selNGuqnqTtlUoQ6l", "name": "Inactive", "color": "cyanLight2"}, {"id": "selnS57H9i8Dz2wLJ", "name": "Pending", "color": "tealLight2"}, {"id": "selC8VgVfEh18tYIH", "name": "Paused", "color": "greenLight2"}, {"id": "seljYYL9sABNGurRe", "name": "Complete", "color": "yellowLight2"}, {"id": "sel2hDoMcBFVR5RMg", "name": "Needs Review", "color": "orangeLight2"}]}` |
| 40 | `template_family_id` | `multilineText` | yes | `fld2UEP6EDYnEtccw` | `template_family_id` |  |
| 41 | `timestamp` | `dateTime` | yes | `fld3tgEulXVCucG02` | `timestamp` | `{"timeZone": "client", "dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}, "timeFormat": {"name": "24hour", "format": "HH:mm"}}` |
| 42 | `token_profile_id` | `multilineText` | yes | `fld2OfRRPeM7XHLbc` | `token_profile_id` |  |
| 43 | `Units` | `multipleRecordLinks` | yes | `fld5KsvzFpJTkkINg` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldmmA4AL7kpvwkGS", "prefersSingleRecordLink": false}` |
| 44 | `value` | `number` | yes | `fldFfyrAHVD0vYK1y` | `value` | `{"precision": 0}` |
| 45 | `variant_id` | `multilineText` | yes | `fldoURyeXTVuWULCp` | `variant_id` |  |
| 46 | `View Agentic Fields` | `checkbox` | yes | `fldTpFvU0fRgwH8xV` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 47 | `View Count Fields` | `checkbox` | yes | `fldJRCqecuonCYehb` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 48 | `View Date Fields` | `checkbox` | yes | `fld7vBICoWcHaicoS` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 49 | `View Formula Fields` | `checkbox` | yes | `fldH0EtJx9OJa7g1h` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 50 | `View ID Fields` | `checkbox` | yes | `fld9ajLB3c2e3QLLP` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 51 | `View Info Fields` | `checkbox` | yes | `fld9QtP0QVT3ZfHV7` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 52 | `View KPI Fields` | `checkbox` | yes | `fldt7GmdkCu8HbooS` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `View Linked Fields` | `checkbox` | yes | `fldkKfXthoLK62p3B` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `View Standard Fields` | `checkbox` | yes | `fldnHeMu0DXBk6nT6` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Events (`tblQAh57FTPWBs1bF`)

- Slug: `events`
- Primary field ID: `fldUGsz5jJoQ8LvYw`
- Fields: 67
- Included fields: 67

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fld8f1SlWqaPesCep` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fld7w3yJFVVVyudiw", "prefersSingleRecordLink": false}` |
| 2 | `Activity Log` | `multipleRecordLinks` | yes | `fldOzcK711wmIQq55` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldM9BtusnFYXxy7S", "prefersSingleRecordLink": false}` |
| 3 | `Agreements` | `multipleRecordLinks` | yes | `fld8rusZWk06nkBl0` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldLFeG2cNlFTQ1nA", "prefersSingleRecordLink": false}` |
| 4 | `Brands` | `multilineText` | yes | `fldkQhm3Jyz64T55z` | `brands` |  |
| 5 | `Channels` | `multipleRecordLinks` | yes | `fld9LNkTpNsjUeUT3` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldIJmPBtsaIsfG3I", "prefersSingleRecordLink": false}` |
| 6 | `Clients` | `singleLineText` | yes | `fld9UmZQuZ6M1mOrg` | `clients` |  |
| 7 | `Communication Matrix` | `multipleRecordLinks` | yes | `fld7fNCt0FFByoc7e` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldHPu2cr1Vbnrzcw", "prefersSingleRecordLink": false}` |
| 8 | `Companies` | `multipleRecordLinks` | yes | `flduW3nUzia0Z91jk` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldiE7JlR60lKOnGW", "prefersSingleRecordLink": false}` |
| 9 | `Contacts` | `multipleRecordLinks` | yes | `fldVCtUoDwlmo7sGh` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldu1yMSz7xJhDTwh", "prefersSingleRecordLink": false}` |
| 10 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldsHk2ZQvZ3YYeND` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldrcSoAIMwz0iifU", "prefersSingleRecordLink": false}` |
| 11 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldlFeIVC5OWUBS8u` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldwadWYzq9xVK7Xz", "prefersSingleRecordLink": false}` |
| 12 | `Deals` | `multipleRecordLinks` | yes | `fldYKrfuRcuFNPTn0` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldlW1fyRMn7jfNqj", "prefersSingleRecordLink": false}` |
| 13 | `Event ID` | `multilineText` | yes | `fldUGsz5jJoQ8LvYw` | `event_id` |  |
| 14 | `Event Lifecycles` | `singleSelect` | yes | `fldS9dLVBa4iSYTJp` | `event_lifecycles` | `{"choices": [{"id": "sel0e7aha60NTUYv7", "name": "Browsing", "color": "blueLight2"}, {"id": "selDffKgITc85AFch", "name": "Sign up", "color": "cyanLight2"}, {"id": "selWfaNDxjpZTlvQT", "name": "Settings changed", "color": "tealLight2"}, {"id": "sel89BZdDHOvCYLOL", "name": "Add credit card", "color": "greenLight2"}, {"id": "selGWusiVYLZ6f95N", "name": "Core ordering", "color": "yellowLight2"}, {"id": "selrWCqJzuunVjchP", "name": "Coupons", "color": "orangeLight2"}, {"id": "selwv41BdSzgeHb5k", "name": "Other", "color": "redLight2"}, {"id": "sele3aIDuLSbMyGDV", "name": "Sharing", "color": "pinkLight2"}, {"id": "seliTbeSug5q30LPx", "name": "", "color": "purpleLight2"}]}` |
| 15 | `Event Properties & (Values)(describes the event)` | `multilineText` | yes | `fld5FIGQRBlzEqanN` | `event_properties_and_values_describes_the_event` |  |
| 16 | `Events` | `multipleRecordLinks` | yes | `fldxiMrJFONNWWL7m` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldwjYKoIWR7fVMSh", "prefersSingleRecordLink": false}` |
| 17 | `Events Status` | `singleSelect` | yes | `fldBiPkr5jitTYTDl` | `events_status` | `{"choices": [{"id": "selm1hxXVVBRHz2X0", "name": "WIP ", "color": "blueLight2"}, {"id": "selqagLWv6FcknGjN", "name": "", "color": "cyanLight2"}]}` |
| 18 | `Event Type` | `singleSelect` | yes | `fldh0Y4fKc0ObJbcn` | `event_type` | `{"choices": [{"id": "sely9P0ZxKaZaUF5S", "name": "Offline Events", "color": "blueLight2"}, {"id": "sel2SGATAxeGtj6lK", "name": "Doc ", "color": "cyanLight2"}, {"id": "selWW2xIopLsxgPNK", "name": "Meta - Events", "color": "tealLight2"}, {"id": "selINqwRLTTq7uTjh", "name": "CRM - Offline Events", "color": "greenLight2"}, {"id": "seloZvEucMRFM1Xkz", "name": "Heat Map - On Page Events", "color": "yellowLight2"}, {"id": "sel3cljJXbTqd6yDP", "name": "Lead Score", "color": "orangeLight2"}, {"id": "selD9JkCxaSjDOPFi", "name": "", "color": "redLight2"}]}` |
| 19 | `event_type` | `singleSelect` | yes | `fldAgMgMq6Futc5Nk` | `event_type` | `{"choices": [{"id": "selpB3QvadJSK8oA5", "name": "", "color": "blueLight2"}, {"id": "seltze3nzE9SUDnAn", "name": "page_view", "color": "cyanLight2"}, {"id": "seluygHvouBdsvshA", "name": "cta_click", "color": "tealLight2"}]}` |
| 20 | `experience_bundle_id` | `singleSelect` | yes | `fldAahNMauxWrd9D3` | `experience_bundle_id` | `{"choices": [{"id": "selLPUjFHv7V1PPFJ", "name": "EB_VISITOR_ANON_TOF", "color": "blueLight2"}, {"id": "selsrGKXJnRRAkMBJ", "name": "", "color": "cyanLight2"}]}` |
| 21 | `Fired when (event trigger condition)` | `singleSelect` | yes | `fldN8SYt2nETdCGLI` | `fired_when_event_trigger_condition` | `{"choices": [{"id": "selbkLeJtVUgQY92E", "name": "Fired when user first opens your mobile application", "color": "blueLight2"}, {"id": "selrRyqHZg6Egud4a", "name": "Each time the user loads the app", "color": "cyanLight2"}, {"id": "selOhzjApB65B2e9Z", "name": "Fired for each screen", "color": "tealLight2"}, {"id": "sele17wHniKZU28Ro", "name": "Fired every time Appsflyer is able to attribute an install and where it came from.", "color": "greenLight2"}, {"id": "selJ9ylxqEkOOR7DB", "name": "User clicked the \"sign up\" button to get started with the sign up.", "color": "yellowLight2"}, {"id": "sel8Sc04bS9ayvQdj", "name": "User enabled location.", "color": "orangeLight2"}, {"id": "selJh4nvgCs9PGsyj", "name": "User either (a) search for a city, or (b) they enable their current location.", "color": "redLight2"}, {"id": "selEGosq0jUHfDOZa", "name": "User confirmed their correct location and clicked “next” to continue.", "color": "pinkLight2"}, {"id": "selDFQfVMT8gYLW3s", "name": "User selected set of main interest categories and clicked “next” to continue.", "color": "purpleLight2"}, {"id": "selbaXqLy28NKKVUB", "name": "User selected set of sub interest categories and clicked “next” to continue.", "color": "grayLight2"}, {"id": "selX5M9FdrgyLtquG", "name": "User selected groups to join and clicked “next” to continue.", "color": "blueLight1"}, {"id": "selKaT3BkedezTjWB", "name": "User succesfully signed up for free account.", "color": "cyanLight1"}, {"id": "selJf6jUBzQPFo548", "name": "", "color": "tealLight1"}, {"id": "sel1WJC9Lohim764m", "name": "User successfully logged in to the application.", "color": "greenLight1"}, {"id": "selXp5PqzHdfUuezc", "name": "User clicked 'log out' button and confirmed log off action.", "color": "yellowLight1"}, {"id": "selkLhpi9Bx58VN8O", "name": "User updates personal profile.", "color": "orangeLight1"}, {"id": "selCWlXBGyMfcAmkS", "name": "User started a new group.", "color": "redLight1"}, {"id": "selnri0cEvizFebbW", "name": "User viewed group overview and details.", "color": "pinkLight1"}, {"id": "sel8qW8QCcA30CTAW", "name": "User requested to join a group.", "color": "purpleLight1"}, {"id": "selSFgYgy7BNaFlPT", "name": "User searched for upcoming meetings in their area.", "color": "grayLight1"}, {"id": "selMsfHYuWoUM5gjN", "name": "User views details of individual meetup.", "color": "blueBright"}, {"id": "selAPkqb3NDHbRKMX", "name": "User joined and RSVPed for meetup.", "color": "cyanBright"}, {"id": "sel5QZhh3Qv8me518", "name": "User saved meetup by clicking on the star icon.", "color": "tealBright"}, {"id": "sel9ZBpwpH2rY7uHy", "name": "User started a new conversation with another member.", "color": "greenBright"}, {"id": "selM3slcx7UZ86sqR", "name": "User successfully shared group with friends or family.", "color": "yellowBright"}, {"id": "selFTREN0QJHTOnOS", "name": "User successfully shared meetup with friends or family.", "color": "orangeBright"}, {"id": "sel5W7cplTFMYMtBZ", "name": "User's account changes by upgrading, downgrading or deleting account.", "color": "redBright"}, {"id": "selvgVhLlIItiCSf4", "name": "User tapped 'continue' button after selecting charge duration from the 'basic' subscription plan.", "color": "pinkBright"}, {"id": "sel8YFwTF2E28pPBX", "name": "User tapped 'continue' button after selecting charge duration from the 'unlimited' subscription plan.", "color": "purpleBright"}, {"id": "selYnk7xZANC7e0kR", "name": "User adds credit card details and successfully subscribed to paid plan.", "color": "grayBright"}, {"id": "selBeQUy0Ljm3tyOe", "name": "User downgraded from paid plan.", "color": "blueDark1"}, {"id": "selvDWjmQBIZ2z10u", "name": "A user clicked on the CTA button to watch the video.", "color": "cyanDark1"}, {"id": "seli7DCvC5WXWbaZ6", "name": "A user clicked on a CTA button.", "color": "tealDark1"}, {"id": "sel492AE1rrp8ZxUG", "name": "A user successfully submitted the contact form to reach out to Wistia's sales team.", "color": "greenDark1"}, {"id": "selrp3nXufxRkeUO8", "name": "A user successfully submitted the contact form to reach out to Wistia's support team.", "color": "yellowDark1"}, {"id": "sellPW4tmPOiK6ebJ", "name": "A user searched via the search function presented on the main blog page.", "color": "orangeDark1"}, {"id": "selAg7K7HlKPjp9f8", "name": "A user successfully signed up for wistia newsletter.", "color": "redDark1"}, {"id": "selzvBDUV0UfaYYvt", "name": "User clicked on the \"sign up\" button to start the sign up process.", "color": "pinkDark1"}, {"id": "selWA4Vxe2ReQNN2v", "name": "User successfully signed up for free subscription.", "color": "purpleDark1"}, {"id": "selZLNn8Da3vWOuFs", "name": "User completed the onboarding step where they are asked what  their main goal for using Wistia is.", "color": "grayDark1"}, {"id": "sel8qO0DAuVu4M97F", "name": "User completed onboarding step where they are asked about their experience with business video.", "color": "blueLight2"}, {"id": "selXo8TCSZ6wMuMvS", "name": "Users successfully created a new project.", "color": "cyanLight2"}, {"id": "selFgRDoYneMSn0pj", "name": "User successfully deleted project.", "color": "tealLight2"}, {"id": "selFeTlARfBOuTjpA", "name": "User successfully uploaded video to project.", "color": "greenLight2"}, {"id": "selQuekQpdLbabNex", "name": "User successfully customized their video and saved their changes.", "color": "yellowLight2"}, {"id": "selD7zNYdd5qznUKk", "name": "User successfully downloaded video.", "color": "orangeLight2"}, {"id": "selkzZpjvXmuc4EYe", "name": "User successfully deleted video.", "color": "redLight2"}, {"id": "selE80vKgmkT7SHXo", "name": "User successfully requested to join Wistia's slack channel.", "color": "pinkLight2"}, {"id": "selVPa0nWVJyYpOr9", "name": "User's account changes by upgrading, downgrading or letting it expire.", "color": "purpleLight2"}, {"id": "selMIsh7Esns49sVV", "name": "Fires every time the user's subscription usage limit is reached.", "color": "grayLight2"}, {"id": "sel2vA3BfYEno4ZWT", "name": "A user loads the page on the website.", "color": "blueLight1"}, {"id": "selfopfWdBw8JhUE9", "name": "User viewed a product list or category", "color": "cyanLight1"}, {"id": "selQkLf46tGR1ofF2", "name": "User filtered a product list or category", "color": "tealLight1"}, {"id": "selV54jYPsS2FF4yG", "name": "User created online account", "color": "greenLight1"}, {"id": "selXXDk2uDUzx0y4F", "name": "User updated account settings", "color": "yellowLight1"}, {"id": "selzr15rY7HNEU5XU", "name": "User added credit card to account", "color": "orangeLight1"}, {"id": "selFzN95s4JMqHfcw", "name": "User clicked on single product on main product list to view it", "color": "redLight1"}, {"id": "sel6DkutfGny7FgSo", "name": "User viewed a product details", "color": "pinkLight1"}, {"id": "selV5TDS0Fa6tcEvb", "name": "User added a product to their shopping cart", "color": "purpleLight1"}, {"id": "seley6v7Mn3jCjKUZ", "name": "User removed a product from their shopping cart", "color": "grayLight1"}, {"id": "selurM1CeaKVO6swH", "name": "User viewed their shopping cart", "color": "blueBright"}, {"id": "selzEjhwyoc2HCv9F", "name": "User initiated the order process (a transaction is created)", "color": "cyanBright"}, {"id": "selnVkJxWtCUXqsR3", "name": "User viewed a checkout step", "color": "tealBright"}, {"id": "selGYzOW9xg1Lfly0", "name": "User completed a checkout step", "color": "greenBright"}, {"id": "selB8CQocREt8ft8X", "name": "User added payment information", "color": "yellowBright"}, {"id": "selBIZAUgSf6YQmPK", "name": "User completed the order", "color": "orangeBright"}, {"id": "selODSmS67gKm2CSE", "name": "User refunded the order", "color": "redBright"}, {"id": "selukx1s4HnVHzm5X", "name": "User cancelled the order", "color": "pinkBright"}, {"id": "selNlfHWHPf0ED0Tq", "name": "User entered a coupon on a shopping cart or order", "color": "purpleBright"}, {"id": "seliBcnVY07osY3Ky", "name": "Coupon was applied on a user’s shopping cart or order", "color": "grayBright"}, {"id": "selASPtONadhll1J9", "name": "Coupon was denied from a user’s shopping cart or order", "color": "blueDark1"}, {"id": "selhRHYWawVutFpzn", "name": "User removed a coupon from a cart or order", "color": "cyanDark1"}, {"id": "selTB1cYFbTGymvXQ", "name": "A user successfully signed up for Indochino's newsletter.", "color": "tealDark1"}, {"id": "selAXmDEjZp6DyQPo", "name": "User successfully shared Indochino with their friends or family.", "color": "greenDark1"}, {"id": "sel7kPxtQIybwgQb2", "name": "Shared a product with one or more friends via either Facebook or Twitter", "color": "yellowDark1"}, {"id": "selx407fR3GcuHqwB", "name": "Fired when user successful confirmed their age.", "color": "orangeDark1"}, {"id": "selvFx7fVjK2gtmO0", "name": "Fired when user successfully entered their name and have selected a profile picture.", "color": "redDark1"}, {"id": "sele67gJGZwQtTJZa", "name": "User clicked to enter one of the many game areas.", "color": "pinkDark1"}, {"id": "selk1uD9DLJVRisbo", "name": "User completed level within game.", "color": "purpleDark1"}, {"id": "sellJoJEevxxXtFJG", "name": "User clicked on the help button within the individual game screen.", "color": "grayDark1"}, {"id": "selxhWMh8Ul1AX054", "name": "User successfully updated game settings.", "color": "blueLight2"}, {"id": "selmmbp0AvSpkvcd3", "name": "User clicked on magnifying glass to reveal hint.", "color": "cyanLight2"}, {"id": "seljG3wchttnM6kk3", "name": "User clicked on game store and enter the Bejeweled store.", "color": "tealLight2"}, {"id": "selecKWtQzbBf2ngK", "name": "User selected game store item to continue to the next step in the purchase process.", "color": "greenLight2"}, {"id": "sel7NpmhPfN7dXK93", "name": "User successfully purchased item within the game store.", "color": "yellowLight2"}, {"id": "selA6939bVPD1WA20", "name": "User completed game level and upgraded their profile stats. // it will be iniated by Bejeweled's back-end and is not directly updated by the user's input.", "color": "orangeLight2"}, {"id": "selAlBakhg7MFFrxc", "name": "User completed game level and unlocked a badge achievement. // it will be iniated by Bejeweled's back-end and is not directly updated by the user's input.", "color": "redLight2"}, {"id": "selcT5QhbPrklbxaB", "name": "User updated profile.", "color": "pinkLight2"}, {"id": "sel7Fznas5XR4EpBk", "name": "User updated game settings.", "color": "purpleLight2"}]}` |
| 22 | `Fired when (video example)` | `multilineText` | yes | `fldzNQm1pRX2F6xx5` | `fired_when_video_example` |  |
| 23 | `From field: Events` | `multipleRecordLinks` | yes | `fldwjYKoIWR7fVMSh` | `from_field_events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldxiMrJFONNWWL7m", "prefersSingleRecordLink": false}` |
| 24 | `identity_id` | `singleSelect` | yes | `fld6fTpXXALkFXUdg` | `identity_id` | `{"choices": [{"id": "sel3xpjAxjog0GvN5", "name": "anon_001", "color": "blueLight2"}, {"id": "sel3TBwFaFxSIGhM8", "name": "", "color": "cyanLight2"}]}` |
| 25 | `Locations` | `multipleRecordLinks` | yes | `fldmEY1nUYRIUR9tI` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldEnLZOrYSmI8PUe", "prefersSingleRecordLink": false}` |
| 26 | `Niche` | `multilineText` | yes | `fldVMiWWHO7KZkaUs` | `niche` |  |
| 27 | `Niche 2` | `multipleRecordLinks` | yes | `fldbJW5NlRcA5knH6` | `niche_2` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldgsYvCz24L5TNlU", "prefersSingleRecordLink": false}` |
| 28 | `Offer` | `multilineText` | yes | `fldNK43rinqPY14Ub` | `offer` |  |
| 29 | `Offers` | `multipleRecordLinks` | yes | `fldu2xoVcpenDIqiQ` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldfspFys6M4mxtIu", "prefersSingleRecordLink": false}` |
| 30 | `Path ` | `singleSelect` | yes | `fldHOVi6EDPJO2Cv0` | `path` | `{"choices": [{"id": "selYQp81ZBP6d4Z8e", "name": "", "color": "blueLight2"}, {"id": "selSNozklD1mtoXEx", "name": "/lp", "color": "cyanLight2"}]}` |
| 31 | `Posts` | `multipleRecordLinks` | yes | `fldpFAEtFZlJOQvL7` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldn7gkKsbkDsYHgc", "prefersSingleRecordLink": false}` |
| 32 | `Posts copy` | `multipleRecordLinks` | yes | `fldUQz45gzi2gl5R0` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldSifKm3LhWUthm5", "prefersSingleRecordLink": false}` |
| 33 | `Priority` | `multilineText` | yes | `fldIbamJ81V6u1jJi` | `priority` |  |
| 34 | `Products` | `multilineText` | yes | `fld4j9MzzyoDot2IL` | `products` |  |
| 35 | `Properties` | `multipleRecordLinks` | yes | `fldTpmxKE6RDrxuzs` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldTNbL2kSJ4CclKn", "prefersSingleRecordLink": false}` |
| 36 | `properties_json` | `multilineText` | yes | `fld5pWXk5Ennuy53F` | `properties_json` |  |
| 37 | `referrer` | `singleSelect` | yes | `fldgWu7s5djuzYUy3` | `referrer` | `{"choices": [{"id": "selW5FLinarS6WBNP", "name": "https://facebook.com/", "color": "blueLight2"}, {"id": "selBiUQZw8uXXda6l", "name": "", "color": "cyanLight2"}]}` |
| 38 | `Reporting` | `multipleRecordLinks` | yes | `fld9DpSVX20Cbu4Tj` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fld91PjTmJeiS3yVp", "prefersSingleRecordLink": false}` |
| 39 | `Research` | `multipleRecordLinks` | yes | `fld245XtcR1FKWY7M` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldLozD8GGcjTFBCj", "prefersSingleRecordLink": false}` |
| 40 | `Research 2` | `multipleRecordLinks` | yes | `fldwIiBBP1SperRiJ` | `research_2` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldQ2HgX3f6kgoxap", "prefersSingleRecordLink": false}` |
| 41 | `Score Amount` | `multilineText` | yes | `fldgVvTGdxmCU2KOr` | `score_amount` |  |
| 42 | `Score Rule ` | `multilineText` | yes | `fld8wH5rvrQEsY4Zp` | `score_rule` |  |
| 43 | `Score Type` | `multilineText` | yes | `fldRHSUXhaJmjjxUf` | `score_type` |  |
| 44 | `session_id` | `singleSelect` | yes | `fldF68Bh16lCBA2Aa` | `session_id` | `{"choices": [{"id": "selNRREDswJswG6Vg", "name": "S_anon_001_1", "color": "blueLight2"}, {"id": "selKhsf4kQicDoEOr", "name": "", "color": "cyanLight2"}]}` |
| 45 | `Sources` | `multipleRecordLinks` | yes | `fldYb4JL27ADgYiCg` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fld4cgD71vkSxutel", "prefersSingleRecordLink": false}` |
| 46 | `Target Section` | `singleSelect` | yes | `fldh5PoYwN1srwnaU` | `target_section` | `{"choices": [{"id": "selECbxe8e7YNu0fz", "name": "General", "color": "blueLight2"}, {"id": "selfVjVyMQ16GGNFI", "name": "Sign up screen", "color": "cyanLight2"}, {"id": "selzmPfOdy8z2UwEQ", "name": "Settings", "color": "tealLight2"}, {"id": "selIyogqxH83ytyfx", "name": "Login/logout", "color": "greenLight2"}, {"id": "selHvB1QVbfzgosnQ", "name": "Groups", "color": "yellowLight2"}, {"id": "selofySD3LKFhs0Ep", "name": "Meetups", "color": "orangeLight2"}, {"id": "sel9D6YlzAlzOzIYj", "name": "Messages", "color": "redLight2"}, {"id": "selNm1waeEYO7VRUk", "name": "Subscription change", "color": "pinkLight2"}, {"id": "sel2ETSxS3hJxXhEd", "name": "Video Played", "color": "purpleLight2"}, {"id": "selwSVDanvbIDKwtb", "name": "CTA button clicked", "color": "grayLight2"}, {"id": "selSJQPK3Et0DrSRA", "name": "Contact Form Completed - Sales", "color": "blueLight1"}, {"id": "selVcxOUyk1fZOo59", "name": "Contact Form Completed - Support", "color": "cyanLight1"}, {"id": "selDUnN5I5aIhxa4H", "name": "Blog Search Completed", "color": "tealLight1"}, {"id": "selGYjXSANBGDT6tq", "name": "Newsletter Sign Up Completed", "color": "greenLight1"}, {"id": "selTvbiIXNJkwpmm5", "name": "Sign Up Started", "color": "yellowLight1"}, {"id": "selniHiMO4ymqc9GN", "name": "Sign Up Completed", "color": "orangeLight1"}, {"id": "selKv0Jmhqrv2Vp7l", "name": "Onboarding - User Main Goal", "color": "redLight1"}, {"id": "selCRKAMnNxKqj7EB", "name": "Onboarding - Experience with Business Video", "color": "pinkLight1"}, {"id": "selUNMgZENNeFN8oU", "name": "Created New Project", "color": "purpleLight1"}, {"id": "sel7QaCHtIwD6qy6B", "name": "Deleted Project", "color": "grayLight1"}, {"id": "seloWlKejJU8ZtzQQ", "name": "Uploaded Video", "color": "blueBright"}, {"id": "selKSfyjijica4UeX", "name": "Customized Video", "color": "cyanBright"}, {"id": "selfZ7TOwTs7cAg8k", "name": "Downloaded Video", "color": "tealBright"}, {"id": "selBl7DohRiys98tu", "name": "Deleted Video", "color": "greenBright"}, {"id": "selY7VyIhcXBRAzA5", "name": "Login Completed", "color": "yellowBright"}, {"id": "selypAgQLF4wqisVN", "name": "Logout Completed", "color": "orangeBright"}, {"id": "selxPAxf4C2m5IB2M", "name": "Joined Slack Community", "color": "redBright"}, {"id": "sel06h0aPDvxCm6Zf", "name": "Subscription Updated", "color": "pinkBright"}, {"id": "selNdsML0uCNzSOxt", "name": "Subscription Limits Reached", "color": "purpleBright"}, {"id": "selxjgwXS7GztJihy", "name": "Sitewide", "color": "grayBright"}, {"id": "selcsuXdn9Ij015Wv", "name": "Main product category list", "color": "blueDark1"}, {"id": "selR4wyQIJXqncf39", "name": "Account", "color": "cyanDark1"}, {"id": "selt8250BUXdqHd2Q", "name": "Single product page", "color": "tealDark1"}, {"id": "selhUEnPXsHjtR33I", "name": "Cart", "color": "greenDark1"}, {"id": "selg1ZfbnwdLxsQUy", "name": "Payment checkout", "color": "yellowDark1"}, {"id": "sel5SpzUkMcL8dWYS", "name": "Refund", "color": "orangeDark1"}, {"id": "seldcRr1888XUA7Ny", "name": "Where presented on the site", "color": "redDark1"}, {"id": "selMLQ0yimqCZRWr6", "name": "Blog", "color": "pinkDark1"}, {"id": "selsH4YB41Pvb4qjW", "name": "Onboarding after app instalment", "color": "purpleDark1"}, {"id": "selJFH1l9UTgEFccS", "name": "Main menu screen", "color": "grayDark1"}, {"id": "sel7JMT7OzDrqhoyh", "name": "Individual game screen", "color": "blueLight2"}, {"id": "selqxFjMVog66qd3P", "name": "Game store", "color": "cyanLight2"}, {"id": "selZ8H9IG1mIUX15I", "name": "Profile", "color": "tealLight2"}, {"id": "selDT8yeUBhDrEYWI", "name": "Options", "color": "greenLight2"}, {"id": "selbAWrKMQhlSDYei", "name": "", "color": "yellowLight2"}]}` |
| 47 | `template_family_id` | `singleSelect` | yes | `fldyw5ie0kDP3e5jg` | `template_family_id` | `{"choices": [{"id": "selQ6zx5P1b4l5GVo", "name": "TF_LP_VISITOR_FASTSCAN_01", "color": "blueLight2"}, {"id": "sel6XA6Kb6A1Qdiem", "name": "", "color": "cyanLight2"}]}` |
| 48 | `Timestamp` | `dateTime` | yes | `fldWaYn0wMjIyPAnB` | `timestamp` | `{"timeZone": "client", "dateFormat": {"name": "us", "format": "M/D/YYYY"}, "timeFormat": {"name": "12hour", "format": "h:mma"}}` |
| 49 | `token_profile_id` | `singleSelect` | yes | `fldbomfDrgfUlteqc` | `token_profile_id` | `{"choices": [{"id": "seluWit61kVDtK0VP", "name": "TP_VISITOR_TOF", "color": "blueLight2"}, {"id": "selVRCxAhBDflt6Mv", "name": "", "color": "cyanLight2"}]}` |
| 50 | `Units` | `multipleRecordLinks` | yes | `fldxFG7Q75kovB1bH` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldgzVez02eMPh1y6", "prefersSingleRecordLink": false}` |
| 51 | `user_agent` | `singleSelect` | yes | `fld36IM0c2AGMJTCK` | `user_agent` | `{"choices": [{"id": "selHQALzw9wcaZWKP", "name": "Mozilla/5.0", "color": "blueLight2"}, {"id": "selMS12rQqxocvJ5C", "name": "", "color": "cyanLight2"}]}` |
| 52 | `User Traits & (Values) (details about the user)` | `multilineText` | yes | `fldcFEHJz13lRauU8` | `user_traits_and_values_details_about_the_user` |  |
| 53 | `utm_campaign` | `singleSelect` | yes | `fldnuRK6csiQKqKBn` | `utm_campaign` | `{"choices": [{"id": "selNDX0KZHgysyNSr", "name": "spring_test", "color": "blueLight2"}, {"id": "selftiIzJujEwT5c6", "name": "", "color": "cyanLight2"}]}` |
| 54 | `utm_content` | `singleSelect` | yes | `fldSZzbGIvK4qVhrH` | `utm_content` | `{"choices": [{"id": "sel5q8pVYm3HLootQ", "name": "VS_TEST_01", "color": "blueLight2"}, {"id": "selTvc2MTsTexqtV9", "name": "", "color": "cyanLight2"}]}` |
| 55 | `utm_medium` | `singleSelect` | yes | `fldCnWtS1R72yJnEY` | `utm_medium` | `{"choices": [{"id": "selsWlYphdvdGYaay", "name": "cpc", "color": "blueLight2"}, {"id": "sel2maxPD4ULI1dio", "name": "", "color": "cyanLight2"}]}` |
| 56 | `UTM Source` | `singleSelect` | yes | `fld8c8DGhzatdWYdp` | `utm_source` | `{"choices": [{"id": "selrLBPe5PyI4pwDf", "name": "meta", "color": "blueLight2"}, {"id": "selfR1XZqYN8t1aXE", "name": "", "color": "cyanLight2"}]}` |
| 57 | `variant_id` | `singleSelect` | yes | `fldYRtwwFrNOQHNpZ` | `variant_id` | `{"choices": [{"id": "selNoJWm3VO7ZhjC5", "name": "VS_TEST_01", "color": "blueLight2"}, {"id": "sely7OVmwGLlWWDHz", "name": "", "color": "cyanLight2"}]}` |
| 58 | `View Agentic Fields` | `checkbox` | yes | `fldtnZpZIegAphIB1` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 59 | `View Count Fields` | `checkbox` | yes | `fldHy5IgxmjWByyV3` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 60 | `View Date Fields` | `checkbox` | yes | `fldyir2wLXc1m1FZg` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 61 | `View Formula Fields` | `checkbox` | yes | `fldf9UnWISVIpDfro` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 62 | `View ID Fields` | `checkbox` | yes | `fldyr20ko3WDZUGiM` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 63 | `View Info Fields` | `checkbox` | yes | `fldupctXcwMr97nbw` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 64 | ` View KPI Fields` | `checkbox` | yes | `fld9RuLdI8tJXQbgN` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 65 | `View KPI Fields` | `checkbox` | yes | `fldgR3CsslxZCodsV` | `view_kpi_fields` | `{"icon": "thumbsUp", "color": "greenBright"}` |
| 66 | `View Linked Fields` | `checkbox` | yes | `fldmkNDticKVFMno7` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 67 | `View Standard Fields` | `checkbox` | yes | `fldfgplR47VO6VVb7` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Inbox (`tbl92o8fakqsqkQbs`)

- Slug: `inbox`
- Primary field ID: `fldo4VhJU88lKtHOO`
- Fields: 57
- Included fields: 57

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldxFmM9nCRjQJj4c` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldlU4nYZRmFnKEa6", "prefersSingleRecordLink": false}` |
| 2 | `Acivity - Log` | `multipleRecordLinks` | yes | `fldCUzEn4Tku9QSWM` | `acivity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldoNJ0rgYH1BO4xk", "prefersSingleRecordLink": false}` |
| 3 | `Active Contacts Linked` | `count` | yes | `fldefX6ygxrrDZG32` | `active_contacts_linked` | `{"isValid": true, "recordLinkFieldId": "fldN73VNNa8GZM7rr"}` |
| 4 | `Agreements` | `multipleRecordLinks` | yes | `fldEJATy8qEvNO96J` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldPLkcQq3lqAv3aq", "prefersSingleRecordLink": false}` |
| 5 | `Channels` | `multipleRecordLinks` | yes | `fld7iVLOn7c4N5JyF` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldrOYQV5Z7m6OLCr", "prefersSingleRecordLink": false}` |
| 6 | `Clients` | `multipleRecordLinks` | yes | `fldwCFiGDgVEBWSiW` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldbvsuxxszvIDggd", "prefersSingleRecordLink": false}` |
| 7 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldbStrImCd6WXXy8` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldCAvIiV5SPAknef", "prefersSingleRecordLink": false}` |
| 8 | `Companies` | `multipleRecordLinks` | yes | `fldkwigRl1sEv7s6u` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldwa3hqEVM2DV6dj", "prefersSingleRecordLink": false}` |
| 9 | `Contacts` | `multipleRecordLinks` | yes | `fldN73VNNa8GZM7rr` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldZdh8t0RVAhVN7H", "prefersSingleRecordLink": false}` |
| 10 | `Conversation End Date` | `date` | yes | `fldPE6ktcQgfGW9Wd` | `conversation_end_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 11 | `Conversation - Log B` | `multipleRecordLinks` | yes | `fldHBwQ4r74ouG6BI` | `conversation_log_b` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldGsCy73p514QAbk", "prefersSingleRecordLink": false}` |
| 12 | `Conversation Review Date` | `date` | yes | `fldBKr5h133CUu3IN` | `conversation_review_date` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 13 | `Conversation Start Date` | `date` | yes | `fld7bkCKg37BcllTL` | `conversation_start_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 14 | `Conversion - Log` | `multipleRecordLinks` | yes | `fld7FCH1sQzqmb2VB` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldxxOh5SA9BMzLih", "prefersSingleRecordLink": false}` |
| 15 | `Conversion - Log A` | `multipleRecordLinks` | yes | `fldZo2lZmNsNolnYq` | `conversion_log_a` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldt9PqSLcdjPz0rJ", "prefersSingleRecordLink": false}` |
| 16 | `Days Active` | `formula` | yes | `fldh0IGbZB71NOFTB` | `days_active` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "IF(AND({fld7bkCKg37BcllTL}, {fldPE6ktcQgfGW9Wd}),\n  DATETIME_DIFF({fldPE6ktcQgfGW9Wd}, {fld7bkCKg37BcllTL}, 'days'),\n  BLANK()\n)", "isValid": true, "referencedFieldIds": ["fld7bkCKg37BcllTL", "fldPE6ktcQgfGW9Wd"]}` |
| 17 | `Days Since Last Activity` | `number` | yes | `fldi1MdqcQmxwQfVq` | `days_since_last_activity` | `{"precision": 0}` |
| 18 | `Deals` | `multipleRecordLinks` | yes | `fld3u1Dl2W4pbDDnG` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldaD5aWAUeyOgEGb", "prefersSingleRecordLink": false}` |
| 19 | `Enhanced Status` | `singleSelect` | yes | `fldVSc1lOQ4BQyoq9` | `enhanced_status` | `{"choices": [{"id": "selRDX2ujyU9cuvwF", "name": "Active", "color": "blueLight2"}, {"id": "selB55jFRhr4j2HmO", "name": "Inactive", "color": "cyanLight2"}, {"id": "selfMEyuRM9xcbPjw", "name": "Pending", "color": "tealLight2"}, {"id": "selJbZG1AnZ0sqU0q", "name": "Paused", "color": "greenLight2"}, {"id": "selFNtWBKosSSoylS", "name": "At Risk", "color": "yellowLight2"}, {"id": "selyWlEERTqgt1029", "name": "Onboarding", "color": "orangeLight2"}, {"id": "selxMv0zNYjLrxyDp", "name": "Prospect", "color": "redLight2"}, {"id": "sel7ykP8K0d82hzyw", "name": "Churned", "color": "pinkLight2"}, {"id": "sel1HjnBqbtI6LuhM", "name": "Client Success", "color": "purpleLight2"}, {"id": "selQwSUKLeNFIQ7pr", "name": "Renewal Due", "color": "grayLight2"}, {"id": "selqRfTi1i7fH4Wq6", "name": "Needs Attention", "color": "blueLight1"}]}` |
| 20 | `Events` | `multipleRecordLinks` | yes | `fldrcSoAIMwz0iifU` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldsHk2ZQvZ3YYeND", "prefersSingleRecordLink": false}` |
| 21 | `Formula: Days Until Review` | `formula` | yes | `fldzMZRwt6IDHzJqb` | `formula_days_until_review` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "DATETIME_DIFF({fldEvHDUbTK3fDusQ}, TODAY(), 'days')", "isValid": true, "referencedFieldIds": ["fldEvHDUbTK3fDusQ"]}` |
| 22 | `Formula: Is Active & Needs Review` | `formula` | yes | `fldbGLLRohUFSf9BZ` | `formula_is_active_and_needs_review` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "AND({fldLb3WUZuuVOrgCW} = 'Active', {fldEvHDUbTK3fDusQ} < TODAY(), {fldEvHDUbTK3fDusQ} != BLANK())", "isValid": true, "referencedFieldIds": ["fldLb3WUZuuVOrgCW", "fldEvHDUbTK3fDusQ"]}` |
| 23 | `KPI Score (Total)` | `number` | yes | `fldEWFBqqqqOZkN5S` | `kpi_score_total` | `{"precision": 0}` |
| 24 | `Last Activity Date` | `date` | yes | `fldB6YFX0sroxReUy` | `last_activity_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 25 | `Linked Client(s)` | `multipleRecordLinks` | yes | `fldZkjVJJtzFMnOX3` | `linked_client_s` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldMrGEYeXlDAvG3r", "prefersSingleRecordLink": false}` |
| 26 | `Linked Company(s)` | `multipleRecordLinks` | yes | `fldKMJu2PNd38rsGv` | `linked_company_s` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldgbTSg5Sboi8NzI", "prefersSingleRecordLink": false}` |
| 27 | `Linked Location(s)` | `multipleRecordLinks` | yes | `fld4GKVmMGyyQKfEJ` | `linked_location_s` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldBqc10hLXGK2sd1", "prefersSingleRecordLink": false}` |
| 28 | `Linked Property(s)` | `multipleRecordLinks` | yes | `fldzfDXZKeDiuN4bt` | `linked_property_s` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldtc2ZwalRncPyR0", "prefersSingleRecordLink": false}` |
| 29 | `Linked Unit(s)` | `multipleRecordLinks` | yes | `fldadZNFBzI2qa3AD` | `linked_unit_s` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldAj2dVQzgvk8GJq", "prefersSingleRecordLink": false}` |
| 30 | `Locations` | `multipleRecordLinks` | yes | `fldGNfT8AnZAdqecL` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldLlcDl4MkbnwU5N", "prefersSingleRecordLink": false}` |
| 31 | `Name` | `singleLineText` | yes | `fldo4VhJU88lKtHOO` | `name` |  |
| 32 | `Next Review Date` | `date` | yes | `fldEvHDUbTK3fDusQ` | `next_review_date` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 33 | `Niche` | `multipleRecordLinks` | yes | `fldZKNrPAeZws8FGy` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldr2oGH94bU9dGHA", "prefersSingleRecordLink": false}` |
| 34 | `Offers` | `multipleRecordLinks` | yes | `fldiwl3SINoiICm07` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fld2JHfqPeiJWlgIc", "prefersSingleRecordLink": false}` |
| 35 | `Posts` | `multipleRecordLinks` | yes | `fldJ3FZpljWOVJsXP` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldu9fXdPny8JZrzY", "prefersSingleRecordLink": false}` |
| 36 | `Posts copy` | `multipleRecordLinks` | yes | `fldeeEp1WTT7ne23I` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldZkenPqXvrbu1FR", "prefersSingleRecordLink": false}` |
| 37 | `Properties` | `multipleRecordLinks` | yes | `fldaPuOEklIk4aty3` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldrClDqdpsfBCPYB", "prefersSingleRecordLink": false}` |
| 38 | `Reporting` | `multipleRecordLinks` | yes | `fldfVNiy94O7HkKiz` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldLwtGrkJyAzJF8x", "prefersSingleRecordLink": false}` |
| 39 | `Research` | `multipleRecordLinks` | yes | `fld6MhhKdZ8nu2al9` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "flduIUKwOsqqas2It", "prefersSingleRecordLink": false}` |
| 40 | `Sources` | `multipleRecordLinks` | yes | `fldwcTyIxEUX4QzHg` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldv5nxS8S2ZJoO4N", "prefersSingleRecordLink": false}` |
| 41 | `Status` | `singleSelect` | yes | `fldLb3WUZuuVOrgCW` | `status` | `{"choices": [{"id": "selzCAf7ZEgiGvlZx", "name": "Active", "color": "blueLight2"}, {"id": "selCOKjTEqM7QMBIr", "name": "Inactive", "color": "cyanLight2"}, {"id": "seleack1izPEyoCFL", "name": "Pending", "color": "tealLight2"}, {"id": "selXBPXtgLaIDH1be", "name": "Paused", "color": "greenLight2"}, {"id": "seldyqRaVwAnIJzkf", "name": "Complete", "color": "yellowLight2"}, {"id": "selR0szHGgZBmgrnt", "name": "Needs Review", "color": "orangeLight2"}]}` |
| 42 | `Total Agreements Linked` | `count` | yes | `fldWBkxNVjYLVrjoz` | `total_agreements_linked` | `{"isValid": true, "recordLinkFieldId": "fldEJATy8qEvNO96J"}` |
| 43 | `Total Contacts Linked` | `count` | yes | `fldGX3NSmYgidCxPT` | `total_contacts_linked` | `{"isValid": true, "recordLinkFieldId": "fldN73VNNa8GZM7rr"}` |
| 44 | `Total Deals Linked` | `count` | yes | `fldkMDQlNbzwcyL54` | `total_deals_linked` | `{"isValid": true, "recordLinkFieldId": "fld3u1Dl2W4pbDDnG"}` |
| 45 | `Total Locations Linked` | `count` | yes | `fldCJLOvuhsl074NW` | `total_locations_linked` | `{"isValid": true, "recordLinkFieldId": "fldGNfT8AnZAdqecL"}` |
| 46 | `Total Posts Linked` | `count` | yes | `fldkHFtjwVai1HIZo` | `total_posts_linked` | `{"isValid": true, "recordLinkFieldId": "fldJ3FZpljWOVJsXP"}` |
| 47 | `Total Units Linked` | `count` | yes | `fldxXkBwY3qns1B8E` | `total_units_linked` | `{"isValid": true, "recordLinkFieldId": "fldrUPqgeVRnjx8HD"}` |
| 48 | `Units` | `multipleRecordLinks` | yes | `fldrUPqgeVRnjx8HD` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldCPU4bQLTduaRfj", "prefersSingleRecordLink": false}` |
| 49 | `View Agentic Fields` | `checkbox` | yes | `flddhOHmQzkFG3lat` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 50 | `View Count Fields` | `checkbox` | yes | `fldvhIq5ucj0ZDMh9` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 51 | `View Date Fields` | `checkbox` | yes | `fldvbxBRGtxIYP5Vt` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 52 | `View Formula Fields` | `checkbox` | yes | `fldw9S11gSLqUgRzc` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `View ID Fields` | `checkbox` | yes | `fldUTjVPgayCpg9H7` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `View Info Fields` | `checkbox` | yes | `fldwVZgz9dJxcRjni` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 55 | `View KPI Fields` | `checkbox` | yes | `flduTIr26SdySn2A5` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 56 | `View Linked Fields` | `checkbox` | yes | `fldcle2fOFvjM0jSZ` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 57 | `View Standard Fields` | `checkbox` | yes | `fldYg9EtNHv3aY0tJ` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## <-, Jobs (Merge with Posts) (`tblNBHyJMfPdFWbUT`)

- Slug: `jobs_merge_with_posts`
- Primary field ID: `fldu2qIF63LhDN5m9`
- Fields: 55
- Included fields: 55

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `About the Job` | `richText` | yes | `fldEM889uPoTOchQE` | `about_the_job` |  |
| 2 | `Accounts` | `multipleRecordLinks` | yes | `fldde2wnhCSxNtqg1` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldqjbA11urO02cDj", "prefersSingleRecordLink": false}` |
| 3 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldsRtN7DZ3rI3JSY` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldaSy4RtahKAwPZX", "prefersSingleRecordLink": false}` |
| 4 | `Agreements` | `multipleRecordLinks` | yes | `fldLPbxZ1PkEddIzf` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldMdTyaSNMDLClr1", "prefersSingleRecordLink": false}` |
| 5 | `Channels` | `multipleRecordLinks` | yes | `fldLYjLVv9AuCDDLr` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldrLGpUbwpSbjaia", "prefersSingleRecordLink": false}` |
| 6 | `Clients` | `multipleRecordLinks` | yes | `fldXsxMq3FDotR6jK` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldMGFetpljO8N4wa", "prefersSingleRecordLink": false}` |
| 7 | `Communication Matrix` | `multipleRecordLinks` | yes | `fld8P0bkMDVTLbEmB` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldm9BymEMpxuUqU1", "prefersSingleRecordLink": false}` |
| 8 | `Companies` | `multipleRecordLinks` | yes | `fldYLO8rdATqSCmUJ` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldMFsp2BTX9d2kkX", "prefersSingleRecordLink": false}` |
| 9 | `Contacts` | `multipleRecordLinks` | yes | `fldaxYFZGS10qA8p9` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldx4Centi9AVYBCC", "prefersSingleRecordLink": false}` |
| 10 | `Content ` | `richText` | yes | `fldpgs2UXzGTvCzXl` | `content` |  |
| 11 | `Content Create Date` | `date` | yes | `fldRdQhTBRS6DFtTl` | `content_create_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 12 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldZkenPqXvrbu1FR` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldeeEp1WTT7ne23I", "prefersSingleRecordLink": false}` |
| 13 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldmOl45wiQWZr8Gg` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldjItwCLpLifKwdX", "prefersSingleRecordLink": false}` |
| 14 | `Deals` | `multipleRecordLinks` | yes | `fldVkLligZGvJfUt2` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldCYwbQDqGvAlJS5", "prefersSingleRecordLink": false}` |
| 15 | `Events` | `multipleRecordLinks` | yes | `fldSifKm3LhWUthm5` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldUQz45gzi2gl5R0", "prefersSingleRecordLink": false}` |
| 16 | `From field: Posts` | `multipleRecordLinks` | yes | `fldD9FW6DVOnLPP6c` | `from_field_posts` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldP4VT6vjIArikYX", "prefersSingleRecordLink": false}` |
| 17 | `From field: Posts 2` | `multipleRecordLinks` | yes | `fldcUoWtIkEbPVXdS` | `from_field_posts_2` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fld0qjaqY7EU0jLPi", "prefersSingleRecordLink": false}` |
| 18 | `Full Time / Part Time` | `multilineText` | yes | `fldZ99tvUz1ur66P3` | `full_time_part_time` |  |
| 19 | `Group Post Attachment ` | `multipleAttachments` | yes | `fldYJtpmKlOEZh5tq` | `group_post_attachment` | `{"isReversed": false}` |
| 20 | `Job Status` | `singleSelect` | yes | `fldGAvBpGFA5tib71` | `job_status` | `{"choices": [{"id": "selCZKOCybdIUNac5", "name": "Pulled ", "color": "blueLight2"}, {"id": "seloke3DhlMTplP22", "name": "Found Contact", "color": "cyanLight2"}, {"id": "selelrI1bDElUwAwT", "name": "Enrich Contact", "color": "greenLight2"}, {"id": "selgl3p03h9lCTYKt", "name": "Get in Contact", "color": "tealLight2"}, {"id": "selQjEfGvEvTiJjHo", "name": "Inactive ", "color": "yellowLight2"}]}` |
| 21 | `Job Title ` | `multilineText` | yes | `fldpLuH4jT4wCu2xq` | `job_title` |  |
| 22 | `Job Type` | `singleSelect` | yes | `fld5Lx8vxeYV1aFRL` | `job_type` | `{"choices": [{"id": "selVQSONIQJT6qLFJ", "name": "Marketing ", "color": "blueLight2"}, {"id": "selo30r8TCiHmo9zS", "name": "Operations ", "color": "cyanLight2"}, {"id": "selLthW6dkHA5ySWd", "name": "Finance", "color": "tealLight2"}]}` |
| 23 | `Link` | `multilineText` | yes | `fldfbDHg0d4KKDOf8` | `link` |  |
| 24 | `Link to Messaging ` | `url` | yes | `fldYpVyzzYIDV1jBS` | `link_to_messaging` |  |
| 25 | `List Status` | `singleSelect` | yes | `fldlLEvVY1BReNq62` | `list_status` | `{"choices": [{"id": "selCZKOCybdIUNac5", "name": "Pulled ", "color": "blueLight2"}, {"id": "seloke3DhlMTplP22", "name": "Found Contact", "color": "cyanLight2"}, {"id": "selelrI1bDElUwAwT", "name": "Enrich Contact", "color": "greenLight2"}, {"id": "selgl3p03h9lCTYKt", "name": "Get in Contact", "color": "tealLight2"}, {"id": "selQjEfGvEvTiJjHo", "name": "Inactive ", "color": "yellowLight2"}]}` |
| 26 | `Location` | `multipleSelects` | yes | `fldToyVji9REPds0P` | `location` | `{"choices": [{"id": "selHtYsChNhjFISD4", "name": "Philadelphia PA", "color": "blueLight2"}, {"id": "selYDivm2L1JcrEmH", "name": "Manhattan", "color": "cyanLight2"}, {"id": "selXCjFririLfjt1c", "name": "NY", "color": "tealLight2"}, {"id": "sela4dcGdvOxu8NZi", "name": "Austin TX", "color": "greenLight2"}, {"id": "selVhQZi70n14weTG", "name": "Salt Lake City", "color": "yellowLight2"}, {"id": "selLNtUDhGfdfD3Ew", "name": "Chesapeake", "color": "orangeLight2"}, {"id": "selP2TKZNKlNzdKD4", "name": "VA", "color": "redLight2"}, {"id": "selnuNE4R1JaheIPk", "name": "Hollywood", "color": "pinkLight2"}, {"id": "selxNmhELGHidgUaM", "name": "FL", "color": "purpleLight2"}]}` |
| 27 | `Locations` | `multipleRecordLinks` | yes | `fld9bj4b7vOR3MDKj` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldsuiuKXki2eWV67", "prefersSingleRecordLink": false}` |
| 28 | `Name` | `multilineText` | yes | `fldu2qIF63LhDN5m9` | `name` |  |
| 29 | `Niche` | `multipleRecordLinks` | yes | `fldM31gk406AQuvZ4` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldPTAEkLx6VNpBio", "prefersSingleRecordLink": false}` |
| 30 | `Offers` | `multipleRecordLinks` | yes | `fldjuFs2B3O2WytkD` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldUxOVPhADBxwora", "prefersSingleRecordLink": false}` |
| 31 | `Open to Remote` | `multilineText` | yes | `fldaQ0DQPp81Oj4Jf` | `open_to_remote` |  |
| 32 | `Post Date` | `date` | yes | `fldFcwRyUvEUuMaB7` | `post_date` | `{"dateFormat": {"name": "us", "format": "M/D/YYYY"}}` |
| 33 | `Posted Date` | `date` | yes | `fldJAo6afqu0ypW8T` | `posted_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 34 | `Post Gather Date` | `date` | yes | `fldbodhgO7AwbNUeR` | `post_gather_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 35 | `Posts` | `multipleRecordLinks` | yes | `fldP4VT6vjIArikYX` | `posts` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldD9FW6DVOnLPP6c", "prefersSingleRecordLink": false}` |
| 36 | `Posts 2` | `multipleRecordLinks` | yes | `fld0qjaqY7EU0jLPi` | `posts_2` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldcUoWtIkEbPVXdS", "prefersSingleRecordLink": false}` |
| 37 | `Post Type` | `singleSelect` | yes | `flddsrfbFSsshLeHm` | `post_type` | `{"choices": [{"id": "sel6UQ4wUdduSq5PN", "name": "Top of Funnel", "color": "blueLight2"}, {"id": "selqiGVyXDqnmclxH", "name": "Middle of Funnel", "color": "cyanLight2"}, {"id": "selzZwfVEL5lHLYq6", "name": "Bottom of Funnel", "color": "tealLight2"}, {"id": "selgMOCHVphOLPtuB", "name": "Offer", "color": "greenLight2"}, {"id": "selLAlUm1VC2G2kVP", "name": "Case Study", "color": "yellowLight2"}, {"id": "selKJ0VropBzyiPhB", "name": "Testimonial", "color": "orangeLight2"}, {"id": "seldBdb7gP3wlj687", "name": "Educational", "color": "redLight2"}, {"id": "seldajhJLv6SOdPwM", "name": "Story", "color": "pinkLight2"}, {"id": "sel6VRaJ45IpsTNpJ", "name": "Meme", "color": "purpleLight2"}, {"id": "selDZc8ptqOsuiirf", "name": "Announcement", "color": "grayLight2"}]}` |
| 38 | `Properties` | `multipleRecordLinks` | yes | `fldMGt104flmYywLp` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldKsMd6AUIcyaVFY", "prefersSingleRecordLink": false}` |
| 39 | `Published At` | `date` | yes | `fldS6Qf4LrahxHr8X` | `published_at` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 40 | `Reporting` | `multipleRecordLinks` | yes | `fldUbxQ5yl9D6G92r` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldJWr15XtLuOjB2F", "prefersSingleRecordLink": false}` |
| 41 | `Reporting Date` | `date` | yes | `fld2JDc6m5doIzy1C` | `reporting_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 42 | `Research` | `multipleRecordLinks` | yes | `fldM6zD49AsGjMBUy` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldQQZ6VUDwbHYMJP", "prefersSingleRecordLink": false}` |
| 43 | `Salary Range` | `multilineText` | yes | `fldkZDLeifME2D7kf` | `salary_range` |  |
| 44 | `Schedule Post Date` | `date` | yes | `fldjVefU6IU7bdxnX` | `schedule_post_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 45 | `Sources` | `multipleRecordLinks` | yes | `fldyUL9AvYEEtWJn3` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldM6RC5BIAZK5YuU", "prefersSingleRecordLink": false}` |
| 46 | `Units` | `multipleRecordLinks` | yes | `fldpgRSFJ804672D1` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldht6TH2kXuWjRNJ", "prefersSingleRecordLink": false}` |
| 47 | `View Agentic Fields` | `checkbox` | yes | `fldTxrqg9H1doYTYN` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 48 | `View Count Fields` | `checkbox` | yes | `fldrShPQj26INTxYp` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 49 | `View Date Fields` | `checkbox` | yes | `fldlpK75lzpiYpLhj` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 50 | `View Formula Fields` | `checkbox` | yes | `fld8Djh4FkBMmsGvD` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 51 | `View ID Fields` | `checkbox` | yes | `fldN7mqjWg87CGTke` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 52 | `View Info Fields` | `checkbox` | yes | `fldLwbRUAmeUUn8DT` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `View KPI Fields` | `checkbox` | yes | `fld9fdXjp3uBxiiUz` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `View Linked Fields` | `checkbox` | yes | `fldHUnLHtKGkAqjeV` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 55 | `View Standard Fields` | `checkbox` | yes | `fldU803Q8xM6JIl86` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Locations (`tblxhqyQs21WSD7Gr`)

- Slug: `locations`
- Primary field ID: `fldvuTrGuKETXSJfs`
- Fields: 110
- Included fields: 110

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldzO49jxPeJ8ZHaN` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldjjblhKqmuLhOPW", "prefersSingleRecordLink": false}` |
| 2 | `Account Start Date` | `date` | yes | `fld5aj3CmkXuJQfuI` | `account_start_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 3 | `Acquisition Date` | `date` | yes | `fldjYKzg70Xyv4OB4` | `acquisition_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 4 | `Active GHL (Yes/No)` | `multilineText` | yes | `fldbcelg68tQq32PS` | `active_ghl_yes_no` |  |
| 5 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldtj3hl8YgzuIi8k` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldv80KhZ4eyUqmIn", "prefersSingleRecordLink": false}` |
| 6 | `Agreements` | `multipleRecordLinks` | yes | `fldfImL2OzHnbUPkb` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldfQjKCuLKo53JMd", "prefersSingleRecordLink": false}` |
| 7 | `API Key` | `multilineText` | yes | `fldsA8KQFm03Om3Im` | `api_key` |  |
| 8 | `Channels` | `multipleRecordLinks` | yes | `fldezuEzaCNQhx0CP` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldEMuooRO2G0qrZr", "prefersSingleRecordLink": false}` |
| 9 | `city` | `multilineText` | yes | `fld3bjDjyNyzoVHlt` | `city` |  |
| 10 | `CITY->State` | `multipleRecordLinks` | yes | `fldg31WudNT54Kleb` | `city_state` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldYIo47PkclZLxeA", "prefersSingleRecordLink": true}` |
| 11 | `Clients` | `multipleRecordLinks` | yes | `fldHtdpV8vLwhhwIA` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldCCNpxPr4LoKD6w", "prefersSingleRecordLink": false}` |
| 12 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldYysKne2Vogp4tg` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldMVqdiZIG1RYFd0", "prefersSingleRecordLink": false}` |
| 13 | `Companies` | `multipleRecordLinks` | yes | `fldoHqXD32MOyysTW` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldVDLTrIj8fCAM9u", "prefersSingleRecordLink": false}` |
| 14 | `Companies Linked to Location` | `count` | yes | `fldv1GDMXWQk5WYVc` | `companies_linked_to_location` | `{"isValid": true, "recordLinkFieldId": "fldoHqXD32MOyysTW"}` |
| 15 | `Complient ` | `multilineText` | yes | `fldUL2ITRZ7n4MMkF` | `complient` |  |
| 16 | `Contacts` | `multipleRecordLinks` | yes | `fldpHltpW3iLADjSr` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fld6nWRwo4Y0hGwbv", "prefersSingleRecordLink": false}` |
| 17 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldBqc10hLXGK2sd1` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fld4GKVmMGyyQKfEJ", "prefersSingleRecordLink": false}` |
| 18 | `Conversations - Log` | `multipleRecordLinks` | yes | `fldLlcDl4MkbnwU5N` | `conversations_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldGNfT8AnZAdqecL", "prefersSingleRecordLink": false}` |
| 19 | `country` | `multilineText` | yes | `fldUsNaO0rRCWeh8z` | `country` |  |
| 20 | `Created` | `dateTime` | yes | `fldF8zdQsdhLYVbXV` | `created` | `{"timeZone": "client", "dateFormat": {"name": "us", "format": "M/D/YYYY"}, "timeFormat": {"name": "12hour", "format": "h:mma"}}` |
| 21 | `Custom Fields (Imported)` | `multilineText` | yes | `fldmrrGtEHGrHqQPA` | `custom_fields_imported` |  |
| 22 | `Custom Values Updated (Yes/No)` | `multilineText` | yes | `fldGKoiLucw2MMmdH` | `custom_values_updated_yes_no` |  |
| 23 | `Days Since Last Activity` | `formula` | yes | `fldMh6LSV36x44EDm` | `days_since_last_activity` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "DATETIME_DIFF(TODAY(), {fldUc6zQPYHMz3PcX}, 'days')", "isValid": true, "referencedFieldIds": ["fldUc6zQPYHMz3PcX"]}` |
| 24 | `Deactivation Date` | `date` | yes | `fldyzvRVXDXaBKGxS` | `deactivation_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 25 | `Deals` | `multipleRecordLinks` | yes | `fldTt1DMGN5lSollG` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldqWWXNWsijmuSpK", "prefersSingleRecordLink": false}` |
| 26 | `Docs` | `multilineText` | yes | `fldl8ryCl1gVxAIPm` | `docs` |  |
| 27 | `Enhanced Status` | `singleSelect` | yes | `fldaoDvVPQfN5XFLy` | `enhanced_status` | `{"choices": [{"id": "sel6mrq2NfQ9gXLbc", "name": "Active", "color": "blueLight2"}, {"id": "selhgFeELImMGPN6W", "name": "Inactive", "color": "cyanLight2"}, {"id": "selnF8egtZSr4pq4a", "name": "Pending", "color": "tealLight2"}, {"id": "selljAEslKrwVjyNV", "name": "Paused", "color": "greenLight2"}, {"id": "selsXyy0Y7Vu1UAnY", "name": "At Risk", "color": "yellowLight2"}, {"id": "seldYnzsK5HY3akNc", "name": "Onboarding", "color": "orangeLight2"}, {"id": "selW8BVd0PhQJxlSS", "name": "Prospect", "color": "redLight2"}, {"id": "selxFZ4GIGynm9Jov", "name": "Churned", "color": "pinkLight2"}, {"id": "sel6ZLZFMgoC0jKnG", "name": "Client Success", "color": "purpleLight2"}, {"id": "selJdFuJr7uw7cutj", "name": "Renewal Due", "color": "grayLight2"}, {"id": "selbLtC89Td5Kg1zK", "name": "Needs Attention", "color": "blueLight1"}]}` |
| 28 | `Events` | `multipleRecordLinks` | yes | `fldEnLZOrYSmI8PUe` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldmEY1nUYRIUR9tI", "prefersSingleRecordLink": false}` |
| 29 | `# Forwarding To` | `multilineText` | yes | `fldUd2YMBgAQVxNxl` | `forwarding_to` |  |
| 30 | `From field: Locations` | `multipleRecordLinks` | yes | `fldvvPwZGp157mh5F` | `from_field_locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldmEnf1iMTw12XH6", "prefersSingleRecordLink": false}` |
| 31 | `From field: Town Link ` | `multipleRecordLinks` | yes | `fldPRLsjJ6KTLNuyM` | `from_field_town_link` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldAk3f324zjQoSh8", "prefersSingleRecordLink": false}` |
| 32 | `GHL Account` | `multilineText` | yes | `fldKP0gC1gTBBwquM` | `ghl_account` |  |
| 33 | `GHL Account Name` | `multilineText` | yes | `flduBibUEqOUDIPZ6` | `ghl_account_name` |  |
| 34 | `GHL Link` | `multilineText` | yes | `fldv9KNid9c8Y9x1Q` | `ghl_link` |  |
| 35 | `GHL Sub Account Cleaned` | `multilineText` | yes | `fldgq86BusMmfHyZ4` | `ghl_sub_account_cleaned` |  |
| 36 | `Inital Snapshot Loaded` | `multilineText` | yes | `fldep4Phsh340gSZE` | `inital_snapshot_loaded` |  |
| 37 | `Last Activity Date` | `date` | yes | `fldJKM3ymKvzlOTj7` | `last_activity_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 38 | `Last Activity Date (from Clients)` | `rollup` | yes | `fld4zy9owyFYnvGZd` | `last_activity_date_from_clients` | `{"result": {"type": "number", "options": {"precision": 0}}, "isValid": true, "recordLinkFieldId": "fldHtdpV8vLwhhwIA", "referencedFieldIds": [], "fieldIdInLinkedTable": "fldavhRSnvV3SRgK9"}` |
| 39 | `Last GHL Sub Account Cleaned Date` | `date` | yes | `fld0qwSCYLlX3Wqje` | `last_ghl_sub_account_cleaned_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 40 | `Last Modified` | `date` | yes | `fldUc6zQPYHMz3PcX` | `last_modified` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 41 | `Last Modified Formula` | `formula` | yes | `flddAFd1HxRVv3ojG` | `last_modified_formula` | `{"result": {"type": "singleLineText"}, "formula": "DATETIME_FORMAT({fldUc6zQPYHMz3PcX}, 'YYYY-MM-DD hh:mm')", "isValid": true, "referencedFieldIds": ["fldUc6zQPYHMz3PcX"]}` |
| 42 | `Location Address` | `multilineText` | yes | `fldMOc6ZGRUVrczFH` | `location_address` |  |
| 43 | `Location City` | `multilineText` | yes | `fldgRgSFRZ8ftzfa5` | `location_city` |  |
| 44 | `Location Code` | `multilineText` | yes | `fldajlHrZX9UpO1cG` | `location_code` |  |
| 45 | `Location Email` | `multilineText` | yes | `fldHZTvhDSvnk558n` | `location_email` |  |
| 46 | `Location Full Address` | `multilineText` | yes | `fldUKFBcbOQxXCsih` | `location_full_address` |  |
| 47 | `Location Health` | `multilineText` | yes | `fldNlFBybkNtQRQNm` | `location_health` |  |
| 48 | `Location ID ` | `multilineText` | yes | `fldJu4o4RO8NaaQY2` | `location_id` |  |
| 49 | `Location Label` | `singleLineText` | yes | `fld6P1HAorExDB1mi` | `location_label` |  |
| 50 | `Location Phone` | `multilineText` | yes | `fldM6yscMXgdOpOOs` | `location_phone` |  |
| 51 | `Locations` | `multipleRecordLinks` | yes | `fldmEnf1iMTw12XH6` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldvvPwZGp157mh5F", "prefersSingleRecordLink": false}` |
| 52 | `Locations Name` | `multilineText` | yes | `fldvuTrGuKETXSJfs` | `locations_name` |  |
| 53 | `Location State` | `multilineText` | yes | `fldDCim6ccetbnd3k` | `location_state` |  |
| 54 | `Location Type` | `singleSelect` | yes | `fldylSwKrVY8Ow3PS` | `location_type` | `{"choices": [{"id": "selnSKsaO0NE5lr91", "name": "Office", "color": "cyanLight2"}, {"id": "selJzFkdVgoK23xPP", "name": "", "color": "blueLight2"}, {"id": "selAzo8vYUxgME3Sc", "name": "Service Area", "color": "tealLight2"}, {"id": "selCPH3eFJ6AwkL4C", "name": "CRM ", "color": "blueDark1"}, {"id": "selvXloA6Q1YgTLNC", "name": "Target", "color": "pinkLight1"}, {"id": "selPmbIhHgEHSwby6", "name": "City/Township ", "color": "tealBright"}, {"id": "selbcRrj1OcGY3G8c", "name": "State / Provice ", "color": "yellowLight1"}, {"id": "sel2Ikjl1tYfxX4dW", "name": "County ", "color": "purpleLight2"}, {"id": "selKAUTpgygx4Ymxh", "name": "Contient ", "color": "yellowLight2"}, {"id": "sel92TcXVkexCOlsp", "name": "Population ", "color": "greenLight2"}, {"id": "selFZ8FolrveX1ePL", "name": "Country", "color": "yellowDark1"}]}` |
| 55 | `Location Zip Code` | `multilineText` | yes | `fldthWdsHHNWaoNpE` | `location_zip_code` |  |
| 56 | `My Staff User Set` | `multilineText` | yes | `fldE0tmUcRt8L4y8a` | `my_staff_user_set` |  |
| 57 | `Niche` | `multipleRecordLinks` | yes | `fldGqzrRmvQqKScuf` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldJFiTevUQWzewWD", "prefersSingleRecordLink": false}` |
| 58 | `Occupancy %` | `number` | yes | `fldRRL8Z75cYd3b1b` | `occupancy` | `{"precision": 0}` |
| 59 | `Offers` | `multipleRecordLinks` | yes | `fld4DZtmOvvNj1THN` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fld4XjRERRoTWGsZR", "prefersSingleRecordLink": false}` |
| 60 | `Onboarding Completed Date` | `date` | yes | `fldvW1RvoGx6OPrYP` | `onboarding_completed_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 61 | `Onboarding Start Date` | `date` | yes | `fldHtGNdshqpM8jIP` | `onboarding_start_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 62 | `Pipelines (Imported)` | `multilineText` | yes | `fldebBcXXfNYNytHX` | `pipelines_imported` |  |
| 63 | `population` | `number` | yes | `fldL2tTa1elK9ofeV` | `population` | `{"precision": 1}` |
| 64 | `Posts` | `multipleRecordLinks` | yes | `fldXjj48mKlJMrl0e` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldE0kEzwVRyBh3Eq", "prefersSingleRecordLink": false}` |
| 65 | `Posts copy` | `multipleRecordLinks` | yes | `fldsuiuKXki2eWV67` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fld9bj4b7vOR3MDKj", "prefersSingleRecordLink": false}` |
| 66 | `Properties` | `multipleRecordLinks` | yes | `fldZ801Wrok6KXYlb` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldkIPbs23gIhpF3B", "prefersSingleRecordLink": false}` |
| 67 | `Properties Linked` | `multipleRecordLinks` | yes | `fldnhKGgUbR9PmaLo` | `properties_linked` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldDIt6w4Y366i7f4", "prefersSingleRecordLink": false}` |
| 68 | `Properties Linked to List` | `count` | yes | `fldGxynEH3XBZ0Qso` | `properties_linked_to_list` | `{"isValid": true, "recordLinkFieldId": "fldnhKGgUbR9PmaLo"}` |
| 69 | `Properties Linked to Location` | `count` | yes | `fldJmI2KWiWeVpLHC` | `properties_linked_to_location` | `{"isValid": true, "recordLinkFieldId": "fldZ801Wrok6KXYlb"}` |
| 70 | `Property Status` | `singleSelect` | yes | `fldt0P6Z77BFgckT8` | `property_status` | `{"choices": [{"id": "selkhIYS4jbUyk2Mi", "name": "", "color": "blueLight2"}, {"id": "selUeB1OaRQTCuD9F", "name": "Active", "color": "cyanLight2"}, {"id": "seln3QW5JDfPnNb92", "name": "Under Contract", "color": "tealLight2"}, {"id": "sel8SUhn6S04UQWMF", "name": "Sold", "color": "greenLight2"}, {"id": "selc8xEqDKus8ZzV6", "name": "Inactive", "color": "yellowLight2"}]}` |
| 71 | `Property Type` | `singleSelect` | yes | `fldGO6fskHfJgnM6W` | `property_type` | `{"choices": [{"id": "selGsHQWuTeK59HrD", "name": "", "color": "blueLight2"}, {"id": "selBQkVbwd1ArRhdl", "name": "Single Family", "color": "cyanLight2"}, {"id": "selkhSc2PoRvJO4xx", "name": "Multi-Family", "color": "tealLight2"}, {"id": "sel3Yl5AQqGtETEU7", "name": "Commercial", "color": "greenLight2"}, {"id": "selAO33Wts9XvDMJO", "name": "Mixed Use", "color": "yellowLight2"}, {"id": "selXUIcZlK1I64wRQ", "name": "Land", "color": "orangeLight2"}]}` |
| 72 | `Record URL` | `singleLineText` | yes | `fldHoqJUhZYUqLePM` | `record_url` |  |
| 73 | `Removed Date.` | `date` | yes | `fldJiryZq5UGDCx2k` | `removed_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 74 | `Reporting` | `multipleRecordLinks` | yes | `fld3jVMydPI2oFYIE` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fld8kEYOw18MPLx50", "prefersSingleRecordLink": false}` |
| 75 | `Research` | `multipleRecordLinks` | yes | `fldbbj1btQu1GMb4w` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldZDH3SBUTccib0k", "prefersSingleRecordLink": false}` |
| 76 | `Snapshot Load Date` | `date` | yes | `fldRvrmHTBUSzKIF6` | `snapshot_load_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 77 | `Sources` | `multipleRecordLinks` | yes | `fldLZO1hIoTwcZZzC` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "flddlTMI3TVjplSCz", "prefersSingleRecordLink": false}` |
| 78 | `STATE -> City` | `multipleRecordLinks` | yes | `fldYIo47PkclZLxeA` | `state_city` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldg31WudNT54Kleb", "prefersSingleRecordLink": true}` |
| 79 | `State <- Country` | `multipleRecordLinks` | yes | `fldJHChVcuTP6THwj` | `state_country` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldWB0QiKcpKtU5eC", "prefersSingleRecordLink": false}` |
| 80 | `State -> Coutry` | `multipleRecordLinks` | yes | `fldWB0QiKcpKtU5eC` | `state_coutry` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldJHChVcuTP6THwj", "prefersSingleRecordLink": false}` |
| 81 | `State Link` | `multipleRecordLinks` | yes | `fldazmVWSI9V3GoCz` | `state_link` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldBwAedtdCWWN2JB", "prefersSingleRecordLink": false}` |
| 82 | `State Link 2` | `multipleRecordLinks` | yes | `fldBwAedtdCWWN2JB` | `state_link_2` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldazmVWSI9V3GoCz", "prefersSingleRecordLink": false}` |
| 83 | `state/province` | `multilineText` | yes | `fld93lCL6ekNBg0wl` | `state_province` |  |
| 84 | `Status` | `multilineText` | yes | `fldx5r5oUosNYZ0Im` | `status` |  |
| 85 | `Status copy` | `multilineText` | yes | `fldhzxpcIeqmjdaOZ` | `status_copy` |  |
| 86 | `Tags Imported (Yes/No)` | `multilineText` | yes | `fldDjP0IQvyIowkf5` | `tags_imported_yes_no` |  |
| 87 | `Total Agreements Linked` | `count` | yes | `fldRryc984doNWZnh` | `total_agreements_linked` | `{"isValid": true, "recordLinkFieldId": "fldfImL2OzHnbUPkb"}` |
| 88 | `Total Clients Linked` | `count` | yes | `fldnzC38y0Y1M0d31` | `total_clients_linked` | `{"isValid": true, "recordLinkFieldId": "fldHtdpV8vLwhhwIA"}` |
| 89 | `Total Contacts Linked` | `count` | yes | `fld0YmP4Dbr3NXGoq` | `total_contacts_linked` | `{"isValid": true, "recordLinkFieldId": "fldpHltpW3iLADjSr"}` |
| 90 | `Total Countys` | `count` | yes | `fldSlLawQpMworTFh` | `total_countys` | `{"isValid": true, "recordLinkFieldId": "fldZ801Wrok6KXYlb"}` |
| 91 | `Total Deals Linked` | `count` | yes | `fldC4pGAuWjlQJRGQ` | `total_deals_linked` | `{"isValid": true, "recordLinkFieldId": "fldTt1DMGN5lSollG"}` |
| 92 | `Total Posts Linked` | `count` | yes | `fldNix3NBsVVDG7Mp` | `total_posts_linked` | `{"isValid": true, "recordLinkFieldId": "fldXjj48mKlJMrl0e"}` |
| 93 | `Total Properties` | `count` | yes | `fld1zT3xixNqZqFJR` | `total_properties` | `{"isValid": true, "recordLinkFieldId": "fldZ801Wrok6KXYlb"}` |
| 94 | `Total Properties Linked` | `count` | yes | `fldhWdhCKaX2BwROg` | `total_properties_linked` | `{"isValid": true, "recordLinkFieldId": "fldZ801Wrok6KXYlb"}` |
| 95 | `Total States` | `count` | yes | `fld7tO4jhuZKQ2Jgs` | `total_states` | `{"isValid": true, "recordLinkFieldId": "fldazmVWSI9V3GoCz"}` |
| 96 | `Total Towns` | `count` | yes | `fldPizIFJYDIxkksR` | `total_towns` | `{"isValid": true, "recordLinkFieldId": "fldAk3f324zjQoSh8"}` |
| 97 | `Town Link ` | `multipleRecordLinks` | yes | `fldAk3f324zjQoSh8` | `town_link` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldPRLsjJ6KTLNuyM", "prefersSingleRecordLink": false}` |
| 98 | `TXT Vendor` | `multilineText` | yes | `fldjjvfabj5Ha9WpE` | `txt_vendor` |  |
| 99 | `Units` | `multipleRecordLinks` | yes | `fld8XhVi1uk5fMm1d` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldLHu3CYfthHvUVN", "prefersSingleRecordLink": false}` |
| 100 | `Updated Pipelines` | `multilineText` | yes | `fldJglUMdVOHUU8mp` | `updated_pipelines` |  |
| 101 | `View Agentic Fields` | `checkbox` | yes | `flddbJTt8ZwGhTChs` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 102 | `View Count Fields` | `checkbox` | yes | `fldynLvnApV3COkEB` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 103 | `View Date Fields` | `checkbox` | yes | `fldNJTIkaJC75qQTx` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 104 | `View Formula Fields` | `checkbox` | yes | `fldaW7v1dIKsyfNJy` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 105 | `View ID Fields` | `checkbox` | yes | `fld6QnySIzZaZ7sCj` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 106 | `View Info Fields` | `checkbox` | yes | `fld7bUjJdcPMOwKUH` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 107 | `View KPI Fields` | `checkbox` | yes | `fld8QvyodVFE6Z7PS` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 108 | `View Linked Fields` | `checkbox` | yes | `fldjUVJ4mVxtpeZEw` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 109 | `View Standard Fields` | `checkbox` | yes | `fld5crKe87e4xOlSb` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 110 | `Workflows (Imported)` | `multilineText` | yes | `fldtHV06RNYr8OX6D` | `workflows_imported` |  |

## Niche (`tblMyYb6oCNyTHUA8`)

- Slug: `niche`
- Primary field ID: `fldMLQketmlqwGcN6`
- Fields: 49
- Included fields: 49

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldFm5AK1CHz0snKQ` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldoFvABnBjDSwzC2", "prefersSingleRecordLink": false}` |
| 2 | `Activity -  Log` | `multipleRecordLinks` | yes | `fld6XmqKSW4NyGjHj` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldoSt6rTJMv1ZO0g", "prefersSingleRecordLink": false}` |
| 3 | `ACV` | `number` | yes | `fldIAHuTsuvJj6A4O` | `acv` | `{"precision": 1}` |
| 4 | `Agreements` | `multipleRecordLinks` | yes | `fldHkM8qtSeoiWAdB` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldjpgaSTrCdYGENR", "prefersSingleRecordLink": false}` |
| 5 | `Cash Conversion Rate` | `number` | yes | `fldNVDIIzvVBeJj4X` | `cash_conversion_rate` | `{"precision": 1}` |
| 6 | `Channels` | `multipleRecordLinks` | yes | `fldcn5qolLbqatDax` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldihUf9STpk8oxDn", "prefersSingleRecordLink": false}` |
| 7 | `Clients` | `multipleRecordLinks` | yes | `fld1cBwGG7kRTiCVU` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldRjRSk6pTszTmps", "prefersSingleRecordLink": false}` |
| 8 | `COGS` | `number` | yes | `fldVRLamY8zG7Qejo` | `cogs` | `{"precision": 1}` |
| 9 | `Communication Matrix` | `multipleRecordLinks` | yes | `fld7oTGDshrKn5yCB` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldpwRSxBMtjNRebi", "prefersSingleRecordLink": false}` |
| 10 | `Companies` | `multipleRecordLinks` | yes | `fldBNKREN4CKlylVI` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldvVvVGhaiuTXQHJ", "prefersSingleRecordLink": false}` |
| 11 | `Contacts` | `multipleRecordLinks` | yes | `fldiDc8SmGjqKiCIw` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldzjDbejtbHukBYf", "prefersSingleRecordLink": false}` |
| 12 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldr2oGH94bU9dGHA` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldZKNrPAeZws8FGy", "prefersSingleRecordLink": false}` |
| 13 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldTLbqItkmxQccfN` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldxld3St0mA2veKU", "prefersSingleRecordLink": false}` |
| 14 | `Cost  Per Appointment` | `number` | yes | `fldvG2Kc0sp9PWnRZ` | `cost_per_appointment` | `{"precision": 1}` |
| 15 | `Cost Per Closed Deal` | `number` | yes | `fldPU9nE2jijg0U6u` | `cost_per_closed_deal` | `{"precision": 1}` |
| 16 | `Cost Per Lead` | `number` | yes | `fldG5LwE8eGhDZlfo` | `cost_per_lead` | `{"precision": 1}` |
| 17 | `Cost  Per Offer Accepeted` | `number` | yes | `fldrV3Anw4Dujq7so` | `cost_per_offer_accepeted` | `{"precision": 1}` |
| 18 | `CPA` | `number` | yes | `fld95HVVQ4AK6MfFY` | `cpa` | `{"precision": 1}` |
| 19 | `Created Date` | `createdTime` | yes | `fldjcorSOAApD6zlL` | `created_date` | `{"result": {"type": "dateTime", "options": {"timeZone": "utc", "dateFormat": {"name": "us", "format": "M/D/YYYY"}, "timeFormat": {"name": "12hour", "format": "h:mma"}}}}` |
| 20 | `Deals` | `multipleRecordLinks` | yes | `fldcXD8zqJNxvz68F` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldE0JYNpqGmJkfTk", "prefersSingleRecordLink": false}` |
| 21 | `Events` | `multipleRecordLinks` | yes | `fldgsYvCz24L5TNlU` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldbJW5NlRcA5knH6", "prefersSingleRecordLink": false}` |
| 22 | `From field: Niche` | `multipleRecordLinks` | yes | `fldeuMXUilx6aN6V8` | `from_field_niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldAXwa1y1nVfx45w", "prefersSingleRecordLink": false}` |
| 23 | `From field: Niche Link` | `multipleRecordLinks` | yes | `fldlv20Z2WR0p6YvE` | `from_field_niche_link` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fld5y03UQgBKMQnwK", "prefersSingleRecordLink": false}` |
| 24 | `Last Modified Date` | `lastModifiedTime` | yes | `fldIj7CEqEhIX2cq7` | `last_modified_date` | `{"result": {"type": "date", "options": {"dateFormat": {"name": "us", "format": "M/D/YYYY"}}}, "isValid": true, "referencedFieldIds": []}` |
| 25 | `Locations` | `multipleRecordLinks` | yes | `fldJFiTevUQWzewWD` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldGqzrRmvQqKScuf", "prefersSingleRecordLink": false}` |
| 26 | `Name` | `multilineText` | yes | `fldMLQketmlqwGcN6` | `name` |  |
| 27 | `Niche` | `multipleRecordLinks` | yes | `fldAXwa1y1nVfx45w` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldeuMXUilx6aN6V8", "prefersSingleRecordLink": false}` |
| 28 | `Niche Link` | `multipleRecordLinks` | yes | `fld5y03UQgBKMQnwK` | `niche_link` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldlv20Z2WR0p6YvE", "prefersSingleRecordLink": false}` |
| 29 | `Niche Status ` | `singleSelect` | yes | `fldhi9oJBIeBKnCxY` | `niche_status` | `{"choices": [{"id": "selZJAj46PrCiJOd3", "name": "Work In Progrewss", "color": "blueLight2"}, {"id": "selNuFhuNUfQsMd3z", "name": "Placing ", "color": "cyanLight2"}]}` |
| 30 | `Offers` | `multipleRecordLinks` | yes | `fldTHoqY0iBTq57Us` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldDf02sy7bkdXPDl", "prefersSingleRecordLink": false}` |
| 31 | `Posts` | `multipleRecordLinks` | yes | `fldkIBeIaX9ClU1cv` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldhS2QItq9hoZVTb", "prefersSingleRecordLink": false}` |
| 32 | `Posts copy` | `multipleRecordLinks` | yes | `fldPTAEkLx6VNpBio` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldM31gk406AQuvZ4", "prefersSingleRecordLink": false}` |
| 33 | `Properties` | `multipleRecordLinks` | yes | `fldYLEiI2gAbZ0knB` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldjE7OGMPyQ8jDgl", "prefersSingleRecordLink": false}` |
| 34 | `Reporting` | `multipleRecordLinks` | yes | `fldpLSoZM7QIEeiDO` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fld33z0BhbPF8yHLZ", "prefersSingleRecordLink": false}` |
| 35 | `Research` | `multipleRecordLinks` | yes | `fldsS1XuzG5CZpTwA` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldPZcQyVGn0bAsQ5", "prefersSingleRecordLink": false}` |
| 36 | `Revenue` | `number` | yes | `fld2KCzWe6g2zEAc2` | `revenue` | `{"precision": 1}` |
| 37 | `Sources` | `multipleRecordLinks` | yes | `fldn5utfacDO9G9sz` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldEedLvfysrlhWsN", "prefersSingleRecordLink": false}` |
| 38 | `Spend` | `number` | yes | `fldvggIBWMLWzlPeU` | `spend` | `{"precision": 1}` |
| 39 | `Status Updated Date` | `dateTime` | yes | `fld3gTBfXk2B538So` | `status_updated_date` | `{"timeZone": "utc", "dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}, "timeFormat": {"name": "24hour", "format": "HH:mm"}}` |
| 40 | `Units` | `multipleRecordLinks` | yes | `flduIpJdYZKIsMzap` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldpZVp39jKIIw12R", "prefersSingleRecordLink": false}` |
| 41 | `View Agentic Fields` | `checkbox` | yes | `fldXQZDncSVI0QyZx` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 42 | `View Count Fields` | `checkbox` | yes | `fld75PuQGJ3ZURYzi` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 43 | `View Date Fields` | `checkbox` | yes | `fldHmh73adTRIHuJu` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 44 | `View Formula Fields` | `checkbox` | yes | `fldvnMdl0ZlcaZ8O8` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 45 | `View ID Fields` | `checkbox` | yes | `fldMnYpAh2AjGJ61z` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 46 | `View Info Fields` | `checkbox` | yes | `fldRoz6u6zfgaLn8b` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 47 | `View KPI Fields` | `checkbox` | yes | `fldn5FGOkj5CLVshv` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 48 | `View Linked Fields` | `checkbox` | yes | `fld9sPfOLAaIBzhuu` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 49 | `View Standard Fields` | `checkbox` | yes | `fld81HAZTH8TaFWKq` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Offers (`tbl26TNPasX3BOSku`)

- Slug: `offers`
- Primary field ID: `fldv4QZPInzYQoWrS`
- Fields: 79
- Included fields: 79

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldedWzPMivPPqCUK` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldeFan1ZLP0qkgC2", "prefersSingleRecordLink": false}` |
| 2 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldqKyLDI8zv3litV` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldxmuruGhLwS63La", "prefersSingleRecordLink": false}` |
| 3 | `Agreements` | `multipleRecordLinks` | yes | `fldfHTjk0aVC9NicW` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldGsQE1GcXTpaamR", "prefersSingleRecordLink": false}` |
| 4 | `Brand ID ` | `multilineText` | yes | `fldhg96Acenl6P6h4` | `brand_id` |  |
| 5 | `Channels` | `multilineText` | yes | `fldtxU524oiDXYQXd` | `channels` |  |
| 6 | `Channels 2` | `multipleRecordLinks` | yes | `fldKOsDuZsEg6TpYt` | `channels_2` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldjkSJjetaBJlzgK", "prefersSingleRecordLink": false}` |
| 7 | `Clients` | `multipleRecordLinks` | yes | `fldLYeEIjFhfry6SS` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldNYI4jcgp9yYNxu", "prefersSingleRecordLink": false}` |
| 8 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldEm0dG7MdhNHLfo` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fld2txuxVr7HSnaa1", "prefersSingleRecordLink": false}` |
| 9 | `Comp Amount` | `multilineText` | yes | `fldtfcypJfQZFOVTg` | `comp_amount` |  |
| 10 | `Companies` | `multipleRecordLinks` | yes | `fldkKeDgWJoElHZif` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fld8ZbIJzegSxoHpR", "prefersSingleRecordLink": false}` |
| 11 | `constraints_json` | `multilineText` | yes | `fldtgo42uDgD2dkd2` | `constraints_json` |  |
| 12 | `Contacts` | `multipleRecordLinks` | yes | `fld6DoAYniDxrhf7n` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldHNnTYfUndmzwg2", "prefersSingleRecordLink": false}` |
| 13 | `Conversation - Log` | `multipleRecordLinks` | yes | `fld2JHfqPeiJWlgIc` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldiwl3SINoiICm07", "prefersSingleRecordLink": false}` |
| 14 | `Conversion` | `singleSelect` | yes | `fldw8PXgnKQ9KCs2o` | `conversion` | `{"choices": [{"id": "sellLacAe906AGNfN", "name": "1", "color": "tealLight1"}, {"id": "selkh1WKJLfaqcM0o", "name": "0", "color": "tealBright"}]}` |
| 15 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldqjCqKAmeQPYMTq` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldyv6u5Qm5egXu2m", "prefersSingleRecordLink": false}` |
| 16 | `Created Date` | `createdTime` | yes | `fldXNbaorqdkZ6N7n` | `created_date` | `{"result": {"type": "dateTime", "options": {"timeZone": "utc", "dateFormat": {"name": "us", "format": "M/D/YYYY"}, "timeFormat": {"name": "12hour", "format": "h:mma"}}}}` |
| 17 | `Days Until Expiration` | `formula` | yes | `fld7LgN4uCdKEHpEn` | `days_until_expiration` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "IF({fldLZUxhQQFaERO40}, DATETIME_DIFF({fldLZUxhQQFaERO40}, TODAY(), 'days'), BLANK())", "isValid": true, "referencedFieldIds": ["fldLZUxhQQFaERO40"]}` |
| 18 | `Deals` | `multipleRecordLinks` | yes | `fldMSpOf4kyf6xkKf` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fld049KZDNwnLU7YW", "prefersSingleRecordLink": false}` |
| 19 | `Delivery Approach` | `singleSelect` | yes | `fldorHxdsfeOUSycE` | `delivery_approach` | `{"choices": [{"id": "selA07ZzFshsmqBYg", "name": "Co Hort Based", "color": "blueLight2"}, {"id": "sela6bA5y9FC7kOHa", "name": "1 to 1", "color": "cyanLight2"}, {"id": "selSNcmTvgJCpqSUd", "name": "1 to Many", "color": "tealLight2"}]}` |
| 20 | `Delivery Type` | `singleSelect` | yes | `fldJNbkplMzruPeL7` | `delivery_type` | `{"choices": [{"id": "sel4bOuNDWClKyciW", "name": "DIY", "color": "blueLight2"}, {"id": "selxgPHPS4X6Z0eyI", "name": "DWY", "color": "cyanLight2"}, {"id": "selm4zSE93gAh4ylN", "name": "DFY", "color": "tealLight2"}]}` |
| 21 | `Details` | `richText` | yes | `fldbsKfjSA5xkwKyV` | `details` |  |
| 22 | `Distro` | `singleSelect` | yes | `fldDwz2wUJHqS7YLf` | `distro` | `{"choices": [{"id": "sel2CGCdq83EGopno", "name": "1", "color": "purpleLight1"}, {"id": "selPhIfICg5BGrmGZ", "name": "0", "color": "pinkLight1"}]}` |
| 23 | `Events` | `multipleRecordLinks` | yes | `fldfspFys6M4mxtIu` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldu2xoVcpenDIqiQ", "prefersSingleRecordLink": false}` |
| 24 | `Expiration Date` | `dateTime` | yes | `fldLZUxhQQFaERO40` | `expiration_date` | `{"timeZone": "utc", "dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}, "timeFormat": {"name": "12hour", "format": "h:mma"}}` |
| 25 | `From field: Offers` | `multipleRecordLinks` | yes | `fldETnO2aV4hOFtsW` | `from_field_offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fld0oeTGXpFvFxQvd", "prefersSingleRecordLink": false}` |
| 26 | `Fullfilment` | `singleSelect` | yes | `fld4jYcNdG8l8FSTm` | `fullfilment` | `{"choices": [{"id": "sel6XKqqcdbLi6nDx", "name": "1", "color": "redLight1"}, {"id": "selGL2GEk3yUMj1YL", "name": "0", "color": "tealLight1"}]}` |
| 27 | `Last Modified Date` | `lastModifiedTime` | yes | `fldYIXTxPPyMi3NFq` | `last_modified_date` | `{"result": {"type": "date", "options": {"dateFormat": {"name": "us", "format": "M/D/YYYY"}}}, "isValid": true, "referencedFieldIds": []}` |
| 28 | `Linked Agreements` | `multipleRecordLinks` | yes | `fldw2FFlYtzuL64uy` | `linked_agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fld4i2hPi94CkZr7c", "prefersSingleRecordLink": false}` |
| 29 | `Linked Clients` | `singleLineText` | yes | `fldnnLK1e8zssPac6` | `linked_clients` |  |
| 30 | `Linked Deals` | `multipleRecordLinks` | yes | `fldJuKjLfWbPnKENI` | `linked_deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldRKuUolPXuLoHtI", "prefersSingleRecordLink": false}` |
| 31 | `Linked Properties` | `multipleRecordLinks` | yes | `fld1uvRn7ugEb6zNm` | `linked_properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldqfiZyYyDDBMaf0", "prefersSingleRecordLink": false}` |
| 32 | `Linked Units` | `multipleRecordLinks` | yes | `flds39G6jY59iUNqg` | `linked_units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldXrCsMAqYc1n3g1", "prefersSingleRecordLink": false}` |
| 33 | `Locations` | `multipleRecordLinks` | yes | `fld4XjRERRoTWGsZR` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fld4DZtmOvvNj1THN", "prefersSingleRecordLink": false}` |
| 34 | `Niche 2` | `multipleRecordLinks` | yes | `fldDf02sy7bkdXPDl` | `niche_2` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldTHoqY0iBTq57Us", "prefersSingleRecordLink": false}` |
| 35 | `Offer Created By` | `createdBy` | yes | `fldJRZTHNFMvJ07df` | `offer_created_by` |  |
| 36 | `Offer Created Month` | `formula` | yes | `fldg9aZtnPPPnLnyi` | `offer_created_month` | `{"result": {"type": "singleLineText"}, "formula": "DATETIME_FORMAT({fldXNbaorqdkZ6N7n}, 'YYYY-MM')", "isValid": true, "referencedFieldIds": ["fldXNbaorqdkZ6N7n"]}` |
| 37 | `Offer Duration (days)` | `formula` | yes | `fldl5jrcoWpe1Mrzw` | `offer_duration_days` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "DATETIME_DIFF({fldYIXTxPPyMi3NFq}, {fldXNbaorqdkZ6N7n}, 'days')", "isValid": true, "referencedFieldIds": ["fldYIXTxPPyMi3NFq", "fldXNbaorqdkZ6N7n"]}` |
| 38 | `Offer Expired?` | `formula` | yes | `fldaCXazUUN1IoxQR` | `offer_expired` | `{"result": {"type": "singleLineText"}, "formula": "IF({fldLZUxhQQFaERO40}, {fldLZUxhQQFaERO40} < TODAY(), 'Yes', 'No')", "isValid": true, "referencedFieldIds": ["fldLZUxhQQFaERO40"]}` |
| 39 | `Offer ID` | `multilineText` | yes | `fldRwExVwOhlRnQCS` | `offer_id` |  |
| 40 | `Offer KPI 1` | `number` | yes | `fldd7TyjltituTOd4` | `offer_kpi_1` | `{"precision": 0}` |
| 41 | `Offer KPI 2` | `number` | yes | `fldYACuTpTQPg7s0j` | `offer_kpi_2` | `{"precision": 0}` |
| 42 | `Offer KPI 3` | `number` | yes | `fldWxlvM7HsPf8nSR` | `offer_kpi_3` | `{"precision": 0}` |
| 43 | `Offer Last Modified By` | `lastModifiedBy` | yes | `fldwnxQW8Tp2dLGbr` | `offer_last_modified_by` |  |
| 44 | `Offer Name` | `multilineText` | yes | `fldv4QZPInzYQoWrS` | `offer_name` |  |
| 45 | `Offer Performance Score (AI)` | `number` | yes | `fld9CskU2HFybTIJV` | `offer_performance_score_ai` | `{"precision": 0}` |
| 46 | `Offers` | `multipleRecordLinks` | yes | `fld0oeTGXpFvFxQvd` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldETnO2aV4hOFtsW", "prefersSingleRecordLink": false}` |
| 47 | `Offer Status` | `singleSelect` | yes | `fldTxLxLwKvPCm8l4` | `offer_status` | `{"choices": [{"id": "sele2ylEzdlEZDubn", "name": "Testing ", "color": "blueLight2"}, {"id": "selxrgYebcLx72fDo", "name": "Archive", "color": "cyanLight2"}, {"id": "selb3u7CfYNJ0WqVS", "name": "Active", "color": "tealLight2"}]}` |
| 48 | `Offer Status (AI Categorized)` | `singleSelect` | yes | `fldRGj3PpmFfgTrf6` | `offer_status_ai_categorized` | `{"choices": [{"id": "selM0VKUBwsNzU3aA", "name": "Testing", "color": "blueLight2"}, {"id": "selM0xzy32aGaLble", "name": "Archive", "color": "cyanLight2"}, {"id": "selpWiHSZEuyiAYbM", "name": "Active", "color": "tealLight2"}]}` |
| 49 | `Offer URL` | `url` | yes | `fldbUz2LHmAvlHa4f` | `offer_url` |  |
| 50 | `Owner/Assignee` | `singleCollaborator` | yes | `fldekvGvIbBUtVDYZ` | `owner_assignee` |  |
| 51 | `Performance Metrics` | `multilineText` | yes | `fldkjdmn81EWaZXym` | `performance_metrics` |  |
| 52 | `Performance Type` | `singleSelect` | yes | `fldh51tRColOpE5Vh` | `performance_type` | `{"choices": [{"id": "sel0C3OEsrO8TRVkH", "name": "None", "color": "blueLight2"}, {"id": "selAWwHFwxRI6SaNO", "name": "% of Profit", "color": "cyanLight2"}, {"id": "selZ6rlS17nikLkiY", "name": "Milestone Based", "color": "tealLight2"}, {"id": "selaF9N6RP2UucVq3", "name": "% of Spend", "color": "greenLight2"}]}` |
| 53 | `Posts` | `multipleRecordLinks` | yes | `fldpmPvdG0Gi51Olh` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldOjG2q0tRJu3TeK", "prefersSingleRecordLink": false}` |
| 54 | `Posts copy` | `multipleRecordLinks` | yes | `fldUxOVPhADBxwora` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldjuFs2B3O2WytkD", "prefersSingleRecordLink": false}` |
| 55 | `Price` | `multilineText` | yes | `fldJ8QFfWQPKPTRKD` | `price` |  |
| 56 | `primary_outcome` | `multilineText` | yes | `fldTWvEqrTeDc6R5l` | `primary_outcome` |  |
| 57 | `Properties` | `multipleRecordLinks` | yes | `fldLNPQtmnhedEeS5` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldAKFfeVWezquGLI", "prefersSingleRecordLink": false}` |
| 58 | `Reporting` | `multipleRecordLinks` | yes | `fldn8N4VYdbDXYxDf` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldUWMCDQqoUFj05v", "prefersSingleRecordLink": false}` |
| 59 | `Research 2` | `multipleRecordLinks` | yes | `fldFd7VaxwyI91uGu` | `research_2` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldr8hzmBaEnmuCFb", "prefersSingleRecordLink": false}` |
| 60 | `Service Payment Method` | `singleSelect` | yes | `fldwUVqoF4yUyMld7` | `service_payment_method` | `{"choices": [{"id": "selQZd3rZOOmMa404", "name": "Performance", "color": "blueLight2"}, {"id": "selb6lCfoLBWPZNTV", "name": "Deposit + Performance", "color": "cyanLight2"}, {"id": "seluhmtR0rHjIf8dn", "name": "Retainer", "color": "tealLight2"}, {"id": "selIorFbOYtOXXo4s", "name": "Retainer + Performance", "color": "greenLight2"}, {"id": "selhkMaspkei7gFsw", "name": " Equity + Distributions ", "color": "yellowLight2"}]}` |
| 61 | `Service Type` | `singleSelect` | yes | `fldZRNwzfeJdsM2LG` | `service_type` | `{"choices": [{"id": "selPZHoAOQAicMg7o", "name": "Software", "color": "blueLight2"}, {"id": "selxSVPpDB54NS9DB", "name": "Digital - Coaching ", "color": "cyanLight2"}, {"id": "selidV5PAveNPPKZj", "name": "E Commerce", "color": "tealLight2"}, {"id": "selechajbPSDjbEuF", "name": "Digital - Sevice ", "color": "greenLight2"}, {"id": "seloaffWExffAMmzU", "name": "", "color": "yellowLight2"}, {"id": "selM1sXm19dXoKUOC", "name": "Physical Service ", "color": "orangeLight2"}, {"id": "sel3CsQTv8IHdg7Fb", "name": "Solar - Physcial ", "color": "redLight2"}, {"id": "selbeC3azE4UQBzlf", "name": "Advertising ", "color": "grayDark1"}, {"id": "selwKEtYrcfGjuhjy", "name": "Asset  Transfer", "color": "pinkLight2"}, {"id": "selUvvRgtvteH9kwl", "name": "Agent ", "color": "blueLight2"}, {"id": "selVm2LAzAwMsKBgh", "name": "Services", "color": "cyanLight2"}, {"id": "selSXJbs0PmVrpj94", "name": "Digital Product", "color": "tealLight2"}, {"id": "selOvcwQJNX9IUTgq", "name": "Hardware", "color": "greenLight2"}, {"id": "selHbdjZERouSCCOA", "name": "Physical Product ", "color": "yellowLight2"}, {"id": "sel4mRfmO3DgQQ8bP", "name": "Game ", "color": "orangeLight2"}, {"id": "selxNPOJQgWcY7XmX", "name": "Event ", "color": "redLight2"}, {"id": "sel0Nz2TjySAAOiRG", "name": "Fundraise ", "color": "pinkLight2"}, {"id": "selYsV8So8oPWqUrC", "name": "Public Relations ", "color": "purpleLight2"}]}` |
| 62 | `Sources` | `multipleRecordLinks` | yes | `fldNtZ2kfTvbOiQ5C` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldGLJG1eJoYCrry0", "prefersSingleRecordLink": false}` |
| 63 | `Status` | `singleSelect` | yes | `fldvoVIQ6DZXt65uW` | `status` | `{"choices": [{"id": "sel0C3OEsrO8TRVkH", "name": "Active", "color": "blueLight2"}, {"id": "selAWwHFwxRI6SaNO", "name": "Inactive", "color": "cyanLight2"}, {"id": "selZ6rlS17nikLkiY", "name": "Pending", "color": "tealLight2"}, {"id": "selaF9N6RP2UucVq3", "name": "Paused", "color": "greenLight2"}, {"id": "selOGoWsPqwEMPZDS", "name": "At Risk", "color": "yellowLight2"}, {"id": "seldzuO3yMmTy1yLU", "name": "Onboarding", "color": "orangeLight2"}, {"id": "selct6KfT2JaiTcjd", "name": "Prospect", "color": "redLight2"}, {"id": "sel049La5V7iL8pS8", "name": "Churned", "color": "pinkLight2"}, {"id": "selNfPZp1l5oEwzPK", "name": "In Queue", "color": "purpleLight2"}]}` |
| 64 | `Support` | `multipleSelects` | yes | `fldqblUdmiHB3wLRR` | `support` | `{"choices": [{"id": "selC40uGgV1wQAIZm", "name": "Slack Channel", "color": "blueLight2"}, {"id": "selTnNJNO0vPhNr17", "name": "Account Manager", "color": "cyanLight2"}, {"id": "selvRXUT8UnX6eGDv", "name": "Web Chat Support", "color": "tealLight2"}, {"id": "selqykKcOclcldayr", "name": "Project Manager", "color": "greenLight2"}, {"id": "selJ8nW16JICcPqnQ", "name": "None", "color": "yellowLight2"}]}` |
| 65 | `Template Stage` | `singleSelect` | yes | `fldIUUx1qfJZsQJKt` | `template_stage` | `{"choices": [{"id": "selFL9seIv9vKjDNL", "name": "Onboarding", "color": "blueLight2"}, {"id": "sel7LunAStgmVjsdp", "name": "Research ", "color": "cyanLight2"}, {"id": "sel7fafNxkkEtf3UQ", "name": "Strategy ", "color": "tealLight2"}, {"id": "selUhieAyXKWSa2i6", "name": "Being Created ", "color": "greenLight2"}, {"id": "selIarbXI8iyftFNW", "name": "In Review ", "color": "yellowLight2"}, {"id": "seln7wP35MDpqc06e", "name": "Completed", "color": "orangeLight2"}, {"id": "selkVFYZL4NcsDS4l", "name": "Launched", "color": "redLight2"}, {"id": "selD0N6ZjcGcWvndT", "name": "Report ", "color": "pinkLight2"}, {"id": "sel8c77uMLNChSq9H", "name": "Archive", "color": "purpleLight2"}]}` |
| 66 | `Total Agreements` | `count` | yes | `fldCkW1D0Eyp3TPTf` | `total_agreements` | `{"isValid": true, "recordLinkFieldId": "fldfHTjk0aVC9NicW"}` |
| 67 | `Total Clients` | `count` | yes | `fldgsJFC67NZbc0BA` | `total_clients` | `{"isValid": true, "recordLinkFieldId": "fldLYeEIjFhfry6SS"}` |
| 68 | `Total Deals` | `count` | yes | `flduQTvFhxY3I6HgN` | `total_deals` | `{"isValid": true, "recordLinkFieldId": "fldMSpOf4kyf6xkKf"}` |
| 69 | `Total Posts` | `count` | yes | `fldMI0tXbgmOqbH81` | `total_posts` | `{"isValid": true, "recordLinkFieldId": "fldpmPvdG0Gi51Olh"}` |
| 70 | `Units` | `multipleRecordLinks` | yes | `fldgGNtzSwsLAp3Ud` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldY7GsphQwZjFLwi", "prefersSingleRecordLink": false}` |
| 71 | `View Agentic Fields` | `checkbox` | yes | `fldWTOX3xgiQflFPO` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 72 | `View Count Fields` | `checkbox` | yes | `fldwhtmiOJ4jlEKEh` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 73 | `View Date Fields` | `checkbox` | yes | `fld04sNiom8OOEAld` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 74 | `View Formula Fields` | `checkbox` | yes | `fldmtsqdrscEs69dz` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 75 | `View ID Fields` | `checkbox` | yes | `fldgGnOBuws27Ytdd` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 76 | `View Info Fields` | `checkbox` | yes | `fld7TsRLoarfVo1tX` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 77 | `View KPI Fields` | `checkbox` | yes | `flddlXufOcxv28p7E` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 78 | `View Linked Fields` | `checkbox` | yes | `fld1s10oZsvpPmex1` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 79 | `View Standard Fields` | `checkbox` | yes | `fldPtFOmS3k4xQayY` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Pipeline (`tblXIROJtXiTiVjuH`)

- Slug: `pipeline`
- Primary field ID: `fldjD04TjlkEfKK7T`
- Fields: 59
- Included fields: 59

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fld969954vnZQfuqt` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldqPIYAslq4epgvR", "prefersSingleRecordLink": false}` |
| 2 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldT8uHuosTLwHqwX` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldUoTslBGVRQh4uZ", "prefersSingleRecordLink": false}` |
| 3 | `Agreements` | `multipleRecordLinks` | yes | `fldouPce9mojOJ5bS` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldl1wTNujVIhYvA2", "prefersSingleRecordLink": false}` |
| 4 | `Amount` | `number` | yes | `fldddOmLsoeWNUcMy` | `amount` | `{"precision": 0}` |
| 5 | `Channels` | `multipleRecordLinks` | yes | `fldFwKyAh7AvuVKA2` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldyF3hgQcFvG5iiz", "prefersSingleRecordLink": false}` |
| 6 | `Clients` | `multipleRecordLinks` | yes | `fldmAOK8foLO6Nvp7` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fld2w8eF1sQbeb32S", "prefersSingleRecordLink": false}` |
| 7 | `Clients 2` | `multipleRecordLinks` | yes | `fldApja3ynIcfuKeS` | `clients_2` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldq4CGG0yvwlrg61", "prefersSingleRecordLink": false}` |
| 8 | `Comapny  1` | `multilineText` | yes | `fldmXucNNX62yfipV` | `comapny_1` |  |
| 9 | `Comapny 2` | `multilineText` | yes | `fldpKrjqWNM2C1cRj` | `comapny_2` |  |
| 10 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldM0BDOwqZJsl9RR` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldBePSexIIajrt01", "prefersSingleRecordLink": false}` |
| 11 | `Companies` | `multipleRecordLinks` | yes | `fldmc6xx4gedh9I0b` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldQakZtgGg5YkluD", "prefersSingleRecordLink": false}` |
| 12 | `Contacts` | `multipleRecordLinks` | yes | `flde5080oah4Bb4iR` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldcB8HVM3s9pp7Kj", "prefersSingleRecordLink": false}` |
| 13 | `Conversations` | `multipleRecordLinks` | yes | `fldaD5aWAUeyOgEGb` | `conversations` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fld3u1Dl2W4pbDDnG", "prefersSingleRecordLink": false}` |
| 14 | `Conversion  - Log` | `multipleRecordLinks` | yes | `fldVvsbnWnMiCjsWG` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldwrp5QrfOUCtqNu", "prefersSingleRecordLink": false}` |
| 15 | `Deal Age Days` | `multilineText` | yes | `fldhlkyliIDW67PNV` | `deal_age_days` |  |
| 16 | `Deal Health` | `multilineText` | yes | `flddu5tWh4H0NT72S` | `deal_health` |  |
| 17 | `Deal Name` | `multilineText` | yes | `fldjD04TjlkEfKK7T` | `deal_name` |  |
| 18 | `Deals` | `multipleRecordLinks` | yes | `fldCDsCI02E2vYpJe` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldoHMo7nruzz0Wmv", "prefersSingleRecordLink": false}` |
| 19 | `Deal Type` | `singleSelect` | yes | `fldtCetxRjzzSnDCp` | `deal_type` | `{"choices": [{"id": "sel6V9E8x8N8EKO68", "name": "", "color": "blueLight2"}, {"id": "selcKmoiqGmaBEjZv", "name": "New Business", "color": "cyanLight2"}, {"id": "selLtBUd5OycDZVU7", "name": "Renewal", "color": "tealLight2"}, {"id": "sel4uKza7DBozL7ur", "name": "Expansion", "color": "greenLight2"}, {"id": "selzOnuLaEis7b4Li", "name": "Service", "color": "yellowLight2"}, {"id": "self2Doy0ClYIF7Zq", "name": "Project", "color": "orangeLight2"}, {"id": "sel1bs0HRjs75X4Vf", "name": "B2B Partnership", "color": "pinkLight1"}, {"id": "selyO9GRDf2PvU70R", "name": "Real Esate ", "color": "blueBright"}]}` |
| 20 | `Descion Maker at Company 2` | `multilineText` | yes | `fldMcRzigLbjvxhWG` | `descion_maker_at_company_2` |  |
| 21 | `Entered Pipeline At` | `date` | yes | `fldMGez2zRkLyss0S` | `entered_pipeline_at` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 22 | `Events` | `multipleRecordLinks` | yes | `fldlW1fyRMn7jfNqj` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldYKrfuRcuFNPTn0", "prefersSingleRecordLink": false}` |
| 23 | `Expected Close Date` | `date` | yes | `fldDClqHIM2lpbJ0t` | `expected_close_date` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 24 | `Forecast Category` | `singleSelect` | yes | `fldPrHqFV5HanChPc` | `forecast_category` | `{"choices": [{"id": "selvpgkOGH8z8WSfl", "name": "Commit", "color": "cyanLight2"}, {"id": "selFqFI0jnXIQtZ21", "name": "Best Case", "color": "tealLight2"}, {"id": "selC1fdAWVqfUCOZ2", "name": "Pipeline", "color": "greenLight2"}, {"id": "selfTvO0Qlwfi1Ab1", "name": "Omitted", "color": "yellowLight2"}]}` |
| 25 | `From field: Deals` | `multipleRecordLinks` | yes | `fldoHMo7nruzz0Wmv` | `from_field_deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldCDsCI02E2vYpJe", "prefersSingleRecordLink": false}` |
| 26 | `Gatekeeper Contact at Company 2` | `multilineText` | yes | `fldFeKwBU00hCyftd` | `gatekeeper_contact_at_company_2` |  |
| 27 | `Is Closed?` | `multilineText` | yes | `fldHCdaOdK0yi22Ol` | `is_closed` |  |
| 28 | `Locations` | `multipleRecordLinks` | yes | `fldqWWXNWsijmuSpK` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldTt1DMGN5lSollG", "prefersSingleRecordLink": false}` |
| 29 | `Next Task Due` | `multilineText` | yes | `fldamawrdIS8OALaU` | `next_task_due` |  |
| 30 | `Next Task Overdue?` | `multilineText` | yes | `fldG8FgkgeEnUUIyU` | `next_task_overdue` |  |
| 31 | `Niche` | `multipleRecordLinks` | yes | `fldE0JYNpqGmJkfTk` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldcXD8zqJNxvz68F", "prefersSingleRecordLink": false}` |
| 32 | `Offers` | `multipleRecordLinks` | yes | `fld049KZDNwnLU7YW` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldMSpOf4kyf6xkKf", "prefersSingleRecordLink": false}` |
| 33 | `Offers 2` | `multipleRecordLinks` | yes | `fldRKuUolPXuLoHtI` | `offers_2` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldJuKjLfWbPnKENI", "prefersSingleRecordLink": false}` |
| 34 | `Posts` | `multipleRecordLinks` | yes | `fld7NxLe2QJc8Q9Mc` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldq9MVGFpJchKkn9", "prefersSingleRecordLink": false}` |
| 35 | `Posts copy` | `multipleRecordLinks` | yes | `fldCYwbQDqGvAlJS5` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldVkLligZGvJfUt2", "prefersSingleRecordLink": false}` |
| 36 | `Primary Contact` | `multilineText` | yes | `fldzq891PTrRyZ04P` | `primary_contact` |  |
| 37 | `Properties` | `multipleRecordLinks` | yes | `fldPzjrC7DkkZq9dP` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldRxFMfQki6H2w12", "prefersSingleRecordLink": false}` |
| 38 | `Record URL` | `multilineText` | yes | `fldDIphzpS6BXXW0C` | `record_url` |  |
| 39 | `Reffer Contact` | `multilineText` | yes | `fldlwzEOfzi6u4zyH` | `reffer_contact` |  |
| 40 | `Reporting` | `multipleRecordLinks` | yes | `flddmVzpmLPl2wRQq` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldEwXjhe0rdqI8KN", "prefersSingleRecordLink": false}` |
| 41 | `Research` | `multipleRecordLinks` | yes | `fldbfsxr13lbd6VJ8` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fld9jySd1sHD1M7XG", "prefersSingleRecordLink": false}` |
| 42 | `SLA Days Allowed` | `multilineText` | yes | `fldrw4d9w6Tgzlzap` | `sla_days_allowed` |  |
| 43 | `SLA Flag` | `multilineText` | yes | `fldS3yTZ5FZI1LReg` | `sla_flag` |  |
| 44 | `Sources` | `multipleRecordLinks` | yes | `fldiPNT5BlVXoJeDy` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldbq9LDWtOkqSlja", "prefersSingleRecordLink": false}` |
| 45 | `Stage` | `singleSelect` | yes | `fldDNT8RC4z2rzgjH` | `stage` | `{"choices": [{"id": "selTx2Gcnd763NYDA", "name": "Inbound", "color": "cyanLight2"}, {"id": "sel1FU4rXE3JzTf2c", "name": "Contacted", "color": "tealLight2"}, {"id": "selXWMjfl35D1XUwb", "name": "Discovery", "color": "greenLight2"}, {"id": "selBq2eUD6losQN3z", "name": "Qualified", "color": "yellowLight2"}, {"id": "sel2SpICE68UqEjm2", "name": "Proposal", "color": "orangeLight2"}, {"id": "selfJWzsvCCMns0E6", "name": "Negotiation", "color": "redLight2"}, {"id": "seliv2i53ArbAAuI2", "name": "Verbal Commit", "color": "pinkLight2"}, {"id": "selfUmJxI1qXoRFbt", "name": "Closed Won", "color": "purpleLight2"}, {"id": "selSytya8c15ex6FR", "name": "Closed Lost", "color": "grayLight2"}]}` |
| 46 | `Stage Age Days` | `multilineText` | yes | `fldAeOxou3WreXZjm` | `stage_age_days` |  |
| 47 | `Stage Entered At` | `date` | yes | `fldUseEHkPIGY0cov` | `stage_entered_at` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 48 | `Units` | `multipleRecordLinks` | yes | `fldkWD7EzpqPHSLEa` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldHxypOqHBk0mqJx", "prefersSingleRecordLink": false}` |
| 49 | `View Agentic Fields` | `checkbox` | yes | `fldn4tLG0cGofYc0s` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 50 | `View Count Fields` | `checkbox` | yes | `fldMYflKX94sDahYX` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 51 | `View Date Fields` | `checkbox` | yes | `fldUllKJmPjN0P7G5` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 52 | `View Formula Fields` | `checkbox` | yes | `fldtM7XuKjg5LXwvD` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `View ID Fields` | `checkbox` | yes | `fld3F657gqEso3jXD` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `View Info Fields` | `checkbox` | yes | `fldCvNgxyEulu1BaV` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 55 | `View KPI Fields` | `checkbox` | yes | `fldRHpdKFVGWFwglr` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 56 | `View Linked Fields` | `checkbox` | yes | `fldWPC2IsvAjAw6Vt` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 57 | `View Standard Fields` | `checkbox` | yes | `fldNyba81RYTnc9K4` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 58 | `Weighted Pipeline $` | `multilineText` | yes | `fldhFWVOc7sUbr3mY` | `weighted_pipeline` |  |
| 59 | `Win Probability %` | `number` | yes | `fld5Odk6680Y71Zkq` | `win_probability` | `{"precision": 0}` |

## Posts (`tbliqI87bFSUdrBO0`)

- Slug: `posts`
- Primary field ID: `fldZRri3vtOYbivgg`
- Fields: 64
- Included fields: 64

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `About the Job` | `multilineText` | yes | `fld9B9IxTfrAmHHKL` | `about_the_job` |  |
| 2 | `Accounts` | `multipleRecordLinks` | yes | `fldI336LG2VelYQa8` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldV8capqUuvyxCxq", "prefersSingleRecordLink": false}` |
| 3 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldXGunv2p68gy9M5` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldFHzEfSAkr81fT4", "prefersSingleRecordLink": false}` |
| 4 | `Agreements` | `multipleRecordLinks` | yes | `fldgEc7nqfnlLI8tm` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldh2U8yhdPkj7Ll8", "prefersSingleRecordLink": false}` |
| 5 | `Asset Links` | `url` | yes | `fldDauXARPdFeeXjt` | `asset_links` |  |
| 6 | `Channels` | `multipleRecordLinks` | yes | `fldgNkljUzDba83Fy` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldWAHZiAWszJOAch", "prefersSingleRecordLink": false}` |
| 7 | `Clients` | `multipleRecordLinks` | yes | `fldshymOs5G51mwdR` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldhvGOROLmvGiuqh", "prefersSingleRecordLink": false}` |
| 8 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldDE1LIb3YAjG4gI` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldRYC8K3cse2pQO8", "prefersSingleRecordLink": false}` |
| 9 | `Companies` | `multipleRecordLinks` | yes | `fldtAPIPC0W7q7MOQ` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldhutZq0j0QLxKe4", "prefersSingleRecordLink": false}` |
| 10 | `Contacts` | `multipleRecordLinks` | yes | `fldFmZfn5i4HY5yjg` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fld2TDOLSIchtt1wJ", "prefersSingleRecordLink": false}` |
| 11 | `Content ` | `richText` | yes | `fldU5tCimZJA37ZRs` | `content` |  |
| 12 | `Content Create Date` | `date` | yes | `fldm2RRh0hVNbaTNs` | `content_create_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 13 | `Content Status` | `singleSelect` | yes | `fldEo10GNHxAANSnz` | `content_status` | `{"choices": [{"id": "selCZKOCybdIUNac5", "name": "Gather", "color": "blueLight2"}, {"id": "selTZU9l2RSW3je3e", "name": "Content Create", "color": "cyanLight2"}, {"id": "selU9tsUpuetpG1tY", "name": "Schduled", "color": "tealLight2"}, {"id": "selRyqtWMyABKGHJl", "name": "Posted ", "color": "greenLight2"}, {"id": "selSMtbEdhLCvgw6S", "name": "Reporting ", "color": "yellowLight2"}]}` |
| 14 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldu9fXdPny8JZrzY` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldJ3FZpljWOVJsXP", "prefersSingleRecordLink": false}` |
| 15 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldRDmEtVITDxWyAn` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldOxu60aPOZNfW74", "prefersSingleRecordLink": false}` |
| 16 | `Deals` | `multipleRecordLinks` | yes | `fldq9MVGFpJchKkn9` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fld7NxLe2QJc8Q9Mc", "prefersSingleRecordLink": false}` |
| 17 | `Events` | `multipleRecordLinks` | yes | `fldn7gkKsbkDsYHgc` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldpFAEtFZlJOQvL7", "prefersSingleRecordLink": false}` |
| 18 | `From field: Posts` | `multipleRecordLinks` | yes | `fld8YGwu2lR4jkf0j` | `from_field_posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldkTWtuUJLhZNKS4", "prefersSingleRecordLink": false}` |
| 19 | `From field: Posts 2` | `multipleRecordLinks` | yes | `fldHJpwR7KHSnqn7Z` | `from_field_posts_2` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldvfkKOnxHByObJp", "prefersSingleRecordLink": false}` |
| 20 | `Full Time / Part Time` | `multilineText` | yes | `flduYa3TjZ4bZBwJa` | `full_time_part_time` |  |
| 21 | `Group Post` | `multilineText` | yes | `fldaJVyZciRKjBp2x` | `group_post` |  |
| 22 | `Group Post Attachment ` | `multipleAttachments` | yes | `fldtyuZK9LRlxMvnx` | `group_post_attachment` | `{"isReversed": false}` |
| 23 | `Job Status` | `singleSelect` | yes | `fldbpwbN55DM1NB18` | `job_status` | `{"choices": [{"id": "selCZKOCybdIUNac5", "name": "Pulled ", "color": "blueLight2"}, {"id": "seloke3DhlMTplP22", "name": "Found Contact", "color": "cyanLight2"}, {"id": "selelrI1bDElUwAwT", "name": "Enrich Contact", "color": "greenLight2"}, {"id": "selgl3p03h9lCTYKt", "name": "Get in Contact", "color": "tealLight2"}, {"id": "selQjEfGvEvTiJjHo", "name": "Inactive ", "color": "yellowLight2"}]}` |
| 24 | `Job Title ` | `multilineText` | yes | `fldUAvhsIj7daZsrx` | `job_title` |  |
| 25 | `Link` | `multilineText` | yes | `fldK0EhEpD7ri8e9f` | `link` |  |
| 26 | `Link to Messaging ` | `url` | yes | `fldteW8XYoLktwJvZ` | `link_to_messaging` |  |
| 27 | `List Status` | `singleSelect` | yes | `fldQAF5jnrEyMiQ09` | `list_status` | `{"choices": [{"id": "selCZKOCybdIUNac5", "name": "Pulled ", "color": "blueLight2"}, {"id": "seloke3DhlMTplP22", "name": "Found Contact", "color": "cyanLight2"}, {"id": "selelrI1bDElUwAwT", "name": "Enrich Contact", "color": "greenLight2"}, {"id": "selgl3p03h9lCTYKt", "name": "Get in Contact", "color": "tealLight2"}, {"id": "selQjEfGvEvTiJjHo", "name": "Inactive ", "color": "yellowLight2"}]}` |
| 28 | `Location` | `multipleSelects` | yes | `fldodzvHHzUlnISUW` | `location` | `{"choices": [{"id": "selHtYsChNhjFISD4", "name": "Philadelphia PA", "color": "blueLight2"}, {"id": "selYDivm2L1JcrEmH", "name": "Manhattan", "color": "cyanLight2"}, {"id": "selXCjFririLfjt1c", "name": "NY", "color": "tealLight2"}, {"id": "sela4dcGdvOxu8NZi", "name": "Austin TX", "color": "greenLight2"}, {"id": "selVhQZi70n14weTG", "name": "Salt Lake City", "color": "yellowLight2"}, {"id": "selLNtUDhGfdfD3Ew", "name": "Chesapeake", "color": "orangeLight2"}, {"id": "selP2TKZNKlNzdKD4", "name": "VA", "color": "redLight2"}, {"id": "selnuNE4R1JaheIPk", "name": "Hollywood", "color": "pinkLight2"}, {"id": "selxNmhELGHidgUaM", "name": "FL", "color": "purpleLight2"}]}` |
| 29 | `Locations` | `multipleRecordLinks` | yes | `fldE0kEzwVRyBh3Eq` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldXjj48mKlJMrl0e", "prefersSingleRecordLink": false}` |
| 30 | `Name` | `multilineText` | yes | `fldZRri3vtOYbivgg` | `name` |  |
| 31 | `Niche` | `multipleRecordLinks` | yes | `fldhS2QItq9hoZVTb` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldkIBeIaX9ClU1cv", "prefersSingleRecordLink": false}` |
| 32 | `Offers` | `multipleRecordLinks` | yes | `fldOjG2q0tRJu3TeK` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldpmPvdG0Gi51Olh", "prefersSingleRecordLink": false}` |
| 33 | `Open to Remote` | `multilineText` | yes | `fldFF1deePbImOuDm` | `open_to_remote` |  |
| 34 | `Platform` | `singleSelect` | yes | `fldreZF2g00fpcxcg` | `platform` | `{"choices": [{"id": "seluaM121a5Fj48AU", "name": "Facebook", "color": "blueLight2"}, {"id": "sel51dtPF2lzHIkTh", "name": "Instagram", "color": "cyanLight2"}, {"id": "selbr4KsXt5BVE8Bt", "name": "TikTok", "color": "tealLight2"}, {"id": "seleTGFboLts7PKEc", "name": "YouTube", "color": "greenLight2"}, {"id": "selJQmNOZ4G4qaDZC", "name": "LinkedIn", "color": "yellowLight2"}, {"id": "selqnZYIUFcraxNCN", "name": "X", "color": "orangeLight2"}, {"id": "selgNZk5n33CsBHed", "name": "Reddit", "color": "redLight2"}]}` |
| 35 | `Post Date` | `date` | yes | `flda1xrWjVHB2hAve` | `post_date` | `{"dateFormat": {"name": "us", "format": "M/D/YYYY"}}` |
| 36 | `Posted Date` | `date` | yes | `fldeppGyEQxH6Um20` | `posted_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 37 | `Post Gather Date` | `date` | yes | `fldGdeREdxDdJik8Y` | `post_gather_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 38 | `Post Label` | `singleLineText` | yes | `fldEcAUarefAFhyEV` | `post_label` |  |
| 39 | `Posts` | `multipleRecordLinks` | yes | `fldkTWtuUJLhZNKS4` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fld8YGwu2lR4jkf0j", "prefersSingleRecordLink": false}` |
| 40 | `Posts 2` | `multipleRecordLinks` | yes | `fldvfkKOnxHByObJp` | `posts_2` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldHJpwR7KHSnqn7Z", "prefersSingleRecordLink": false}` |
| 41 | `Post Status` | `singleSelect` | yes | `fldkLWjdDdK9V7D2h` | `post_status` | `{"choices": [{"id": "selCZKOCybdIUNac5", "name": "Gather", "color": "blueLight2"}, {"id": "selTZU9l2RSW3je3e", "name": "Content Create", "color": "cyanLight2"}, {"id": "selU9tsUpuetpG1tY", "name": "Schduled", "color": "tealLight2"}, {"id": "selRyqtWMyABKGHJl", "name": "Posted ", "color": "greenLight2"}, {"id": "selSMtbEdhLCvgw6S", "name": "Reporting ", "color": "yellowLight2"}]}` |
| 42 | `Post Type` | `singleSelect` | yes | `fldIhsPz4iv9PgEBt` | `post_type` | `{"choices": [{"id": "sel6UQ4wUdduSq5PN", "name": "Top of Funnel", "color": "blueLight2"}, {"id": "selqiGVyXDqnmclxH", "name": "Middle of Funnel", "color": "cyanLight2"}, {"id": "selzZwfVEL5lHLYq6", "name": "Bottom of Funnel", "color": "tealLight2"}, {"id": "selgMOCHVphOLPtuB", "name": "Offer", "color": "greenLight2"}, {"id": "selLAlUm1VC2G2kVP", "name": "Case Study", "color": "yellowLight2"}, {"id": "selKJ0VropBzyiPhB", "name": "Testimonial", "color": "orangeLight2"}, {"id": "seldBdb7gP3wlj687", "name": "Educational", "color": "redLight2"}, {"id": "seldajhJLv6SOdPwM", "name": "Story", "color": "pinkLight2"}, {"id": "sel6VRaJ45IpsTNpJ", "name": "Meme", "color": "purpleLight2"}, {"id": "selDZc8ptqOsuiirf", "name": "Announcement", "color": "grayLight2"}]}` |
| 43 | `Post Type ` | `singleSelect` | yes | `fldAAyITWE1CzF5LS` | `post_type` | `{"choices": [{"id": "selyBhlS79VEDl48n", "name": "List to Outreach ", "color": "tealLight2"}, {"id": "selQ2LcMrp6VkfNrV", "name": "Group Post ", "color": "cyanLight2"}, {"id": "selNvGdBAEP3ZnuDe", "name": "Organic Content", "color": "greenLight2"}, {"id": "selVQSONIQJT6qLFJ", "name": "Job Posts ", "color": "blueLight2"}]}` |
| 44 | `Properties` | `multipleRecordLinks` | yes | `fldhvuBotFo3w3WFw` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldfhNNuZkLT6Flz5", "prefersSingleRecordLink": false}` |
| 45 | `Published At` | `date` | yes | `fldnVRPsaRdY5cR24` | `published_at` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 46 | `Record URL` | `multilineText` | yes | `fldvQeHhCietFvBUw` | `record_url` |  |
| 47 | `Reporting` | `multipleRecordLinks` | yes | `fldp0yqtXLckEbzWy` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldeLsBtmTObmO1WM", "prefersSingleRecordLink": false}` |
| 48 | `Reporting Date` | `date` | yes | `fldxyEMuLvg5g4YVJ` | `reporting_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 49 | `Research` | `multipleRecordLinks` | yes | `fldhVAdsy0vnRh1OF` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldlF0Gjj3zSftcDW", "prefersSingleRecordLink": false}` |
| 50 | `Salary Range` | `multilineText` | yes | `fldPOElCHFPlA8xem` | `salary_range` |  |
| 51 | `Schedule Post Date` | `date` | yes | `fldOKfPiv8XOJIXh4` | `schedule_post_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 52 | `Sources` | `multipleRecordLinks` | yes | `fld3JMJYUoHl1r9ha` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldhVSct08DGiAoo1", "prefersSingleRecordLink": false}` |
| 53 | `Status` | `singleSelect` | yes | `fldvhKxbN3HB7ViXN` | `status` | `{"choices": [{"id": "selV5UCNU7vZOOPQH", "name": "Draft", "color": "blueLight2"}, {"id": "selrC4ovjlEFAuJYl", "name": "Scheduled", "color": "cyanLight2"}, {"id": "sel6eKjPf50P6Qu7K", "name": "Posted", "color": "tealLight2"}, {"id": "sellJZ6eCOnnlU93n", "name": "Archived", "color": "greenLight2"}]}` |
| 54 | `Units` | `multipleRecordLinks` | yes | `fldU5Ss38y3LECsx8` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldMi7t5rK0buOhHQ", "prefersSingleRecordLink": false}` |
| 55 | `View Agentic Fields` | `checkbox` | yes | `fldoms0Ey74UWtjSU` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 56 | `View Count Fields` | `checkbox` | yes | `fldSWMChKu4fhnwYg` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 57 | `View Date Fields` | `checkbox` | yes | `fldQeLHtKZsZwUbbq` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 58 | `View Date Fields copy 6` | `checkbox` | yes | `fldWHipeIs9ploXSw` | `view_date_fields_copy_6` | `{"icon": "check", "color": "greenBright"}` |
| 59 | `View Formula Fields` | `checkbox` | yes | `fldDskRs4KEtUX6pK` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 60 | `View ID Fields` | `checkbox` | yes | `fldiWn0HlGbOabjel` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 61 | `View Info Fields` | `checkbox` | yes | `fldem4uiC9vr6TCn4` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 62 | `View KPI Fields` | `checkbox` | yes | `fldE4exHOtxi5NIOG` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 63 | `View Linked Fields` | `checkbox` | yes | `fldcJol5SaJ18VJ82` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 64 | `View Standard Fields` | `checkbox` | yes | `fldpX1DexXPNhdL2d` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Properties (`tblanu4DcORiRZW0x`)

- Slug: `properties`
- Primary field ID: `fldl9YWHjspO6uQ09`
- Fields: 59
- Included fields: 59

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldhiV1nzwjFoHphK` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldk2PUvvSZ0kG2LS", "prefersSingleRecordLink": false}` |
| 2 | `Acquisition Date` | `date` | yes | `fldC6R5VdNDfLhmOO` | `acquisition_date` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 3 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldWnbUY7CNsXL742` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldgfcXnq0yqGkNPX", "prefersSingleRecordLink": false}` |
| 4 | `Agreements` | `multipleRecordLinks` | yes | `fldM1xT9LL2sSJU2j` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldF2JbAw6Y6iEO6E", "prefersSingleRecordLink": false}` |
| 5 | `Channels` | `multipleRecordLinks` | yes | `flddIdJD3UHiBEOn8` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldqtLceVnoOuQjE3", "prefersSingleRecordLink": false}` |
| 6 | `City` | `multilineText` | yes | `fldRXmtR3tQEJwydi` | `city` |  |
| 7 | `Clients` | `multipleRecordLinks` | yes | `fldzWD7DvD7suAzHY` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldmkR0Az3x9nEa0R", "prefersSingleRecordLink": false}` |
| 8 | `Communication Matrix` | `multipleRecordLinks` | yes | `fld1YjR7U3z2UCnFn` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fld5N5l4iT9diI6gn", "prefersSingleRecordLink": false}` |
| 9 | `Companies` | `multipleRecordLinks` | yes | `fldtAKVqd9UlvrOnD` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldthBBQZkM9AH0Pv", "prefersSingleRecordLink": false}` |
| 10 | `Contacts` | `multipleRecordLinks` | yes | `fldwO21fb6RZfXgT7` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldqgbREaRzUAAGkx", "prefersSingleRecordLink": false}` |
| 11 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldtc2ZwalRncPyR0` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldzfDXZKeDiuN4bt", "prefersSingleRecordLink": false}` |
| 12 | `Conversations - Log` | `multipleRecordLinks` | yes | `fldrClDqdpsfBCPYB` | `conversations_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldaPuOEklIk4aty3", "prefersSingleRecordLink": false}` |
| 13 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldvYANsaS8FhAjx3` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldcUFYxIZEgMdTNs", "prefersSingleRecordLink": false}` |
| 14 | `Deals` | `multipleRecordLinks` | yes | `fldRxFMfQki6H2w12` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldPzjrC7DkkZq9dP", "prefersSingleRecordLink": false}` |
| 15 | `Events` | `multipleRecordLinks` | yes | `fldTNbL2kSJ4CclKn` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldTpmxKE6RDrxuzs", "prefersSingleRecordLink": false}` |
| 16 | `From field: Mailing Address` | `multipleRecordLinks` | yes | `fldA7dmz871T6dVRS` | `from_field_mailing_address` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldUPQrM9KOp93rgn", "prefersSingleRecordLink": false}` |
| 17 | `From field: Properties` | `multipleRecordLinks` | yes | `fld1kLKBSZVnWyJxE` | `from_field_properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldmKQSicxKxAkdvY", "prefersSingleRecordLink": false}` |
| 18 | `Location` | `multilineText` | yes | `fldV6HsJhYvjHKZ9t` | `location` |  |
| 19 | `Locations` | `multipleRecordLinks` | yes | `fldkIPbs23gIhpF3B` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldZ801Wrok6KXYlb", "prefersSingleRecordLink": false}` |
| 20 | `Mail Address - Same` | `multilineText` | yes | `fldNL9BKxEBZjEtRS` | `mail_address_same` |  |
| 21 | `Mail City` | `multilineText` | yes | `fldAbFPqxzvQ8nBML` | `mail_city` |  |
| 22 | `Mailing Address` | `multipleRecordLinks` | yes | `fldUPQrM9KOp93rgn` | `mailing_address` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldA7dmz871T6dVRS", "prefersSingleRecordLink": false}` |
| 23 | `Mail State` | `multilineText` | yes | `fldsHM7FWtlu9zKco` | `mail_state` |  |
| 24 | `Mail Street Address` | `multilineText` | yes | `fldirdwaaLcBfCTCP` | `mail_street_address` |  |
| 25 | `Mail Zip` | `multilineText` | yes | `fldSzRmigN8x8ej4d` | `mail_zip` |  |
| 26 | `Manager Company` | `multilineText` | yes | `fld73vVEagoOVUGCV` | `manager_company` |  |
| 27 | `Niche` | `multipleRecordLinks` | yes | `fldjE7OGMPyQ8jDgl` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldYLEiI2gAbZ0knB", "prefersSingleRecordLink": false}` |
| 28 | `Notes` | `multilineText` | yes | `fld50xy0tmlSf55bc` | `notes` |  |
| 29 | `Occupancy %` | `multilineText` | yes | `fldSTqyaXXcglDeQF` | `occupancy` |  |
| 30 | `Occupancy Label` | `multilineText` | yes | `fldkMv8CkGvHaPY5d` | `occupancy_label` |  |
| 31 | `Occupied Units #` | `multilineText` | yes | `fldIyE1YuPimxB2Fx` | `occupied_units` |  |
| 32 | `Offers` | `multipleRecordLinks` | yes | `fldAKFfeVWezquGLI` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldLNPQtmnhedEeS5", "prefersSingleRecordLink": false}` |
| 33 | `Offers 2` | `multipleRecordLinks` | yes | `fldqfiZyYyDDBMaf0` | `offers_2` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fld1uvRn7ugEb6zNm", "prefersSingleRecordLink": false}` |
| 34 | `Owner Account` | `multilineText` | yes | `fldDuR40N0DFzege9` | `owner_account` |  |
| 35 | `Posts` | `multipleRecordLinks` | yes | `fldfhNNuZkLT6Flz5` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldhvuBotFo3w3WFw", "prefersSingleRecordLink": false}` |
| 36 | `Posts copy` | `multipleRecordLinks` | yes | `fldKsMd6AUIcyaVFY` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldMGt104flmYywLp", "prefersSingleRecordLink": false}` |
| 37 | `Properties` | `multipleRecordLinks` | yes | `fldmKQSicxKxAkdvY` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fld1kLKBSZVnWyJxE", "prefersSingleRecordLink": false}` |
| 38 | `Property Status` | `singleSelect` | yes | `fldJtcTxj75PoOekp` | `property_status` | `{"choices": [{"id": "selw7NajglPDOla8g", "name": "", "color": "blueLight2"}, {"id": "selxYtIuMSFNFaD04", "name": "Active", "color": "cyanLight2"}, {"id": "sel5bUWQ8qViDGVDg", "name": "Under Contract", "color": "tealLight2"}, {"id": "sel8qfYQos7GGwfJn", "name": "Sold", "color": "greenLight2"}, {"id": "selSD0Wo1kVsjLaXC", "name": "Inactive", "color": "yellowLight2"}]}` |
| 39 | `Property Type` | `singleSelect` | yes | `fldLmeFykoplA4imJ` | `property_type` | `{"choices": [{"id": "sel18YR09azaDtNLq", "name": "", "color": "blueLight2"}, {"id": "selW5bAKFKCaeWYT3", "name": "Single Family", "color": "cyanLight2"}, {"id": "selo54QMGjw2cb0wb", "name": "Multi-Family", "color": "tealLight2"}, {"id": "sel73eZ1CHAhe61II", "name": "Commercial", "color": "greenLight2"}, {"id": "selFyxc3DHI4adKay", "name": "Mixed Use", "color": "yellowLight2"}, {"id": "selgnC1DD8aiZQZQC", "name": "Land", "color": "orangeLight2"}, {"id": "selfxyV1eMxrpg85q", "name": "Mailing Address", "color": "cyanLight1"}]}` |
| 40 | `Purchase Price` | `number` | yes | `fldE46K2EaGCaaCmx` | `purchase_price` | `{"precision": 0}` |
| 41 | `Record URL` | `multilineText` | yes | `fldnkl4caqWXR0UAY` | `record_url` |  |
| 42 | `Reporting` | `multipleRecordLinks` | yes | `fldfExTARmK3RYAWt` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldeYB1v0lfxmmtWe", "prefersSingleRecordLink": false}` |
| 43 | `Research` | `multipleRecordLinks` | yes | `fld1rmFciS3Q3Ifkx` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldiVhyCv6ipSGIOb", "prefersSingleRecordLink": false}` |
| 44 | `Sources` | `multipleRecordLinks` | yes | `fldHxUrlJFOH5CTgI` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldvFrklw9aSCLpji", "prefersSingleRecordLink": false}` |
| 45 | `State` | `multilineText` | yes | `fldl0O0ErEGfbxh9H` | `state` |  |
| 46 | `Street Address` | `multilineText` | yes | `fldl9YWHjspO6uQ09` | `street_address` |  |
| 47 | `Target Location` | `multipleRecordLinks` | yes | `fldDIt6w4Y366i7f4` | `target_location` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldnhKGgUbR9PmaLo", "prefersSingleRecordLink": false}` |
| 48 | `Units` | `multipleRecordLinks` | yes | `fld76lzugeQlnhOVG` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldHpqCUpxFRqIomZ", "prefersSingleRecordLink": false}` |
| 49 | `Units #` | `multilineText` | yes | `fldd7FoovrfegoZv1` | `units` |  |
| 50 | `View Agentic Fields` | `checkbox` | yes | `fld1xRiNVgpyJkAAk` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 51 | `View Count Fields` | `checkbox` | yes | `fldWROj6RRtz4u0TH` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 52 | `View Date Fields` | `checkbox` | yes | `fld4sUmIpKKMEoHPV` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `View Formula Fields` | `checkbox` | yes | `fldZrFxeQBvUls9u2` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `View ID Fields` | `checkbox` | yes | `fldO2SDMTkky1hQVk` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 55 | `View Info Fields` | `checkbox` | yes | `fldoF7R8LJUKgGeCZ` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 56 | `View KPI Fields` | `checkbox` | yes | `fld4baNK9H4ifAbGb` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 57 | `View Linked Fields` | `checkbox` | yes | `fldsMas6m2fTLqyg4` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 58 | `View Standard Fields` | `checkbox` | yes | `fld1Wr1ooulo2CY0U` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 59 | `Zip` | `multilineText` | yes | `fldwurjKMC7Lm6Ltt` | `zip` |  |

## Reporting (`tblJVAWfmR1l3qWEH`)

- Slug: `reporting`
- Primary field ID: `fldRxeqZxlN9bVHww`
- Fields: 153
- Included fields: 153

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldlIyuXSQtlKGOVn` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldMzGrJN9umlCAzA", "prefersSingleRecordLink": false}` |
| 2 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldYkfaULDsi2KEek` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldkOxOQWgA1SZC0b", "prefersSingleRecordLink": false}` |
| 3 | `Agreements` | `multipleRecordLinks` | yes | `fldPgcDoM7gZTQvz4` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldkhP9nMAEphxUlh", "prefersSingleRecordLink": false}` |
| 4 | `AOV` | `multilineText` | yes | `fldx8NWkOk3uqHEXz` | `aov` |  |
| 5 | `Booked Appointments` | `multilineText` | yes | `fld1SWxx6KbsDTT8H` | `booked_appointments` |  |
| 6 | `Business Objectives` | `multilineText` | yes | `fldrQcTmoMF6oteIz` | `business_objectives` |  |
| 7 | `CAC` | `multilineText` | yes | `fldS1szVIy7EWsx6H` | `cac` |  |
| 8 | `Cancel Rate (Days)` | `multilineText` | yes | `fldMlO3AMa4EI1Uiq` | `cancel_rate_days` |  |
| 9 | `Cash Conversion TimeLine ` | `multilineText` | yes | `fldR2Uo3vp3q7A9Ia` | `cash_conversion_timeline` |  |
| 10 | `Channels 2` | `multipleRecordLinks` | yes | `fldIZSbZKyDH8bjWG` | `channels_2` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldb2cvUU0z1XvjUu", "prefersSingleRecordLink": false}` |
| 11 | `Clarity` | `multilineText` | yes | `fld0XwoEBsDCtS6ZK` | `clarity` |  |
| 12 | `Clicks` | `multilineText` | yes | `fldejY8JvnNLQYxBd` | `clicks` |  |
| 13 | `Clients` | `multipleRecordLinks` | yes | `fldF3q8IBv0AwjmiU` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldg7lXvP58HlTUMf", "prefersSingleRecordLink": false}` |
| 14 | `Closed` | `multilineText` | yes | `fldc8zGyG6NOOTOd1` | `closed` |  |
| 15 | `Closing Timeline ` | `multilineText` | yes | `fldix39rXd0d9LlQq` | `closing_timeline` |  |
| 16 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldlFWSgzw9j5y6WQ` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fld3eIa0Fb6lrOP6Q", "prefersSingleRecordLink": false}` |
| 17 | `Companies` | `multipleRecordLinks` | yes | `fldvLcDA8zfN5FmPB` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldDrOHCtRpWI9eG7", "prefersSingleRecordLink": false}` |
| 18 | `Connection Rate` | `multilineText` | yes | `fldL0x4yHmLtZ1Sxf` | `connection_rate` |  |
| 19 | `Consults ` | `multilineText` | yes | `fldOSo0vzmnj7KXpj` | `consults` |  |
| 20 | `Consults - Booked` | `multilineText` | yes | `fldIiaWGy8cKHmw9Z` | `consults_booked` |  |
| 21 | `Consults - Showed` | `multilineText` | yes | `fldLx9yyUUVu1cEaf` | `consults_showed` |  |
| 22 | `Contacts` | `multipleRecordLinks` | yes | `fldQGpkIaS6cMn9bG` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldJzzCoX25JhL5zG", "prefersSingleRecordLink": false}` |
| 23 | `Contacts Loaded Into Campagin` | `multilineText` | yes | `fldBnzQf8WNSmnQQG` | `contacts_loaded_into_campagin` |  |
| 24 | `Conversations - Log` | `multipleRecordLinks` | yes | `fldLwtGrkJyAzJF8x` | `conversations_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldfVNiy94O7HkKiz", "prefersSingleRecordLink": false}` |
| 25 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldQhBVKowzkdMgQ9` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldLdOx7vR32QjNJA", "prefersSingleRecordLink": false}` |
| 26 | `Cost Per Landing Page View` | `multilineText` | yes | `fldphPfFeGBqCr2WT` | `cost_per_landing_page_view` |  |
| 27 | `Cost Per Lead` | `singleLineText` | yes | `fld5xSUEWKk8x4P3n` | `cost_per_lead` |  |
| 28 | `Cost Per Optin ` | `multilineText` | yes | `fldGXeHXHqkPilGs0` | `cost_per_optin` |  |
| 29 | `CPA` | `multilineText` | yes | `fld1V9a0xVvpwOnGM` | `cpa` |  |
| 30 | `CPAs` | `singleLineText` | yes | `fldRo14AS78kZZZpl` | `cpas` |  |
| 31 | `CPC` | `multilineText` | yes | `fldYnyRiJs5Dj0ABh` | `cpc` |  |
| 32 | `CPLC` | `multilineText` | yes | `fldfd6t5fAuPlKqrq` | `cplc` |  |
| 33 | `CPM` | `multilineText` | yes | `fldN8SgbJgup9qjNs` | `cpm` |  |
| 34 | `Created By` | `createdBy` | yes | `fldZNb4cZ4UgHBMgq` | `created_by` |  |
| 35 | `Creative Report ID` | `multilineText` | yes | `fld1TGJ7v2X91rzUw` | `creative_report_id` |  |
| 36 | `Creativity` | `multilineText` | yes | `fld3FSx9XlJ5jJKPs` | `creativity` |  |
| 37 | `CTR` | `multilineText` | yes | `fldGa3AYYHStm07wg` | `ctr` |  |
| 38 | `Daily Budget ` | `multilineText` | yes | `fldu1Utxh0m3fYmvD` | `daily_budget` |  |
| 39 | `Daily Spend - Google` | `multilineText` | yes | `fldfkCxDvIcnMiXAL` | `daily_spend_google` |  |
| 40 | `Daily Spend - Meta` | `multilineText` | yes | `fld7CiIwfNIbYhI6c` | `daily_spend_meta` |  |
| 41 | `Daily Spend - Tik Tok ` | `multilineText` | yes | `fldLenNtGFqnvgEWY` | `daily_spend_tik_tok` |  |
| 42 | `Daily Spend Update - ` | `multilineText` | yes | `fldL3BLvGEJt8styw` | `daily_spend_update` |  |
| 43 | `Date` | `multilineText` | yes | `fldvzqGZCCFjMFr4l` | `date` |  |
| 44 | `Deals` | `multipleRecordLinks` | yes | `fldiEcK6Bue43Zvoj` | `deals` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldARWWTLMjpmC3q7", "prefersSingleRecordLink": false}` |
| 45 | `Deals 2` | `multipleRecordLinks` | yes | `fldEwXjhe0rdqI8KN` | `deals_2` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "flddmVzpmLPl2wRQq", "prefersSingleRecordLink": false}` |
| 46 | `Emotionally` | `multilineText` | yes | `flduNzO6PF5xh9lyM` | `emotionally` |  |
| 47 | `Energy` | `multilineText` | yes | `fldAMYanPzcu2gCOP` | `energy` |  |
| 48 | `Enriched Contacts` | `multilineText` | yes | `fldJAiiTKNkreJYKO` | `enriched_contacts` |  |
| 49 | `Events` | `multipleRecordLinks` | yes | `fld91PjTmJeiS3yVp` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fld9DpSVX20Cbu4Tj", "prefersSingleRecordLink": false}` |
| 50 | `Finance Report ID` | `multilineText` | yes | `fldSdigiR5336nzUv` | `finance_report_id` |  |
| 51 | `Follow Ups ` | `multilineText` | yes | `fld5XqffMCCHMs3AL` | `follow_ups` |  |
| 52 | `From field: Reporting` | `multipleRecordLinks` | yes | `fldLfDMzOS7TbO8pu` | `from_field_reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldzDaqnKIcUj7BgQ", "prefersSingleRecordLink": false}` |
| 53 | `Funnel - CVR` | `multilineText` | yes | `fldgT2g0cKPQS36zS` | `funnel_cvr` |  |
| 54 | `Google - Account ` | `multilineText` | yes | `fld1LjJyYWzBWAvHJ` | `google_account` |  |
| 55 | `Hook Rate ` | `multilineText` | yes | `fldMGlPRqXmetBabI` | `hook_rate` |  |
| 56 | `Integration Last Run ` | `multilineText` | yes | `fldUBOUEWaAJjPf8Y` | `integration_last_run` |  |
| 57 | `Landing Page Views` | `multilineText` | yes | `fldl6PrAGX0qsEtep` | `landing_page_views` |  |
| 58 | `Last 30 Days - Google  ` | `multilineText` | yes | `fldjfFJk6gFytRMD5` | `last_30_days_google` |  |
| 59 | `Last 30 Days - Meta` | `multilineText` | yes | `fld6QcW0N6VLVvvpi` | `last_30_days_meta` |  |
| 60 | `Last 30 Days - Tik Tok ` | `multilineText` | yes | `fldZYRFSSc75M65C6` | `last_30_days_tik_tok` |  |
| 61 | `Last 7 Days - Google  ` | `multilineText` | yes | `fld98RT51VRLVBKTe` | `last_7_days_google` |  |
| 62 | `Last 7 Days - Meta` | `multilineText` | yes | `fldv76p3HOXPZlpCt` | `last_7_days_meta` |  |
| 63 | `Last 7 Days - Tik Tok ` | `multilineText` | yes | `fldpBpByuVQJ3E76v` | `last_7_days_tik_tok` |  |
| 64 | `Last Budget Update - Google  ` | `multilineText` | yes | `fldB1KGqdocqkaXCB` | `last_budget_update_google` |  |
| 65 | `Last Budget Update - Meta` | `multilineText` | yes | `fldotkcUTw2NhXecn` | `last_budget_update_meta` |  |
| 66 | `Last Budget Update - Paid Traffic ` | `multilineText` | yes | `fldV7zXTjXCFtSdBN` | `last_budget_update_paid_traffic` |  |
| 67 | `Last Budget Update - Tik Tok  ` | `multilineText` | yes | `fldnBGKB6yk3J6Xhx` | `last_budget_update_tik_tok` |  |
| 68 | `Leads ` | `multilineText` | yes | `fldeCel6Y4f59XpjU` | `leads` |  |
| 69 | `Link Clicks` | `multilineText` | yes | `fldBRUfetc0hgE41M` | `link_clicks` |  |
| 70 | `Locations` | `multipleRecordLinks` | yes | `fld8kEYOw18MPLx50` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fld3jVMydPI2oFYIE", "prefersSingleRecordLink": false}` |
| 71 | `LTV` | `multilineText` | yes | `fldlXcQdHAYRHSxd0` | `ltv` |  |
| 72 | `Marketing - Revenue Generated` | `multilineText` | yes | `fldp8r4g0ZLj14Fnh` | `marketing_revenue_generated` |  |
| 73 | `Marketing Velocity` | `multilineText` | yes | `fld5awSznNTAr4QzA` | `marketing_velocity` |  |
| 74 | `MER` | `multilineText` | yes | `fldH6zJSdxgHwZBiV` | `mer` |  |
| 75 | `Meta - Account ` | `multilineText` | yes | `fldA0LnXT6WrfBj8u` | `meta_account` |  |
| 76 | `Monthly Budget` | `multilineText` | yes | `fldulqKnsrERsdxFS` | `monthly_budget` |  |
| 77 | `Months ` | `singleLineText` | yes | `fld2q6TKvlh9SuL4A` | `months` |  |
| 78 | `Name` | `multilineText` | yes | `fldvHwV10Y9TnXZ4n` | `name` |  |
| 79 | `New Contacts Pulled` | `multilineText` | yes | `fld9HhHK3TeGdcmBn` | `new_contacts_pulled` |  |
| 80 | `New Outreachs` | `multilineText` | yes | `fldp00VPf1DS4aHUa` | `new_outreachs` |  |
| 81 | `Niche` | `multipleRecordLinks` | yes | `fld33z0BhbPF8yHLZ` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldpLSoZM7QIEeiDO", "prefersSingleRecordLink": false}` |
| 82 | `No Showed` | `multilineText` | yes | `fldfvybwdDUsccb2h` | `no_showed` |  |
| 83 | `Offers` | `multipleRecordLinks` | yes | `fldUWMCDQqoUFj05v` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldn8N4VYdbDXYxDf", "prefersSingleRecordLink": false}` |
| 84 | `Offers Made ` | `multilineText` | yes | `fldrq9cLM36uYDO3Q` | `offers_made` |  |
| 85 | `Optins` | `multilineText` | yes | `fld5siadJeV1ejCon` | `optins` |  |
| 86 | `Past Quarter - Google  ` | `multilineText` | yes | `fldS0CDh3kCYTYGoI` | `past_quarter_google` |  |
| 87 | `Past Quarter - Meta` | `multilineText` | yes | `fldxyYBdkoAy3Gx8y` | `past_quarter_meta` |  |
| 88 | `Past Quarter - Tik Tok ` | `multilineText` | yes | `fldzWD48fvo0mwePV` | `past_quarter_tik_tok` |  |
| 89 | `Past Year - Google  ` | `multilineText` | yes | `fldVqi5JLLZUMs4av` | `past_year_google` |  |
| 90 | `Past Year - Meta` | `multilineText` | yes | `fldeeW9DMFOGpfS0E` | `past_year_meta` |  |
| 91 | `Past Year - Tik Tok ` | `multilineText` | yes | `fldx5tYC06pc8Gl5t` | `past_year_tik_tok` |  |
| 92 | `Performance` | `multilineText` | yes | `fldzPyMUQqrkCHsKj` | `performance` |  |
| 93 | `Posts` | `multipleRecordLinks` | yes | `fldeLsBtmTObmO1WM` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldp0yqtXLckEbzWy", "prefersSingleRecordLink": false}` |
| 94 | `Posts copy` | `multipleRecordLinks` | yes | `fldJWr15XtLuOjB2F` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldUbxQ5yl9D6G92r", "prefersSingleRecordLink": false}` |
| 95 | `Problems / Blockers` | `multilineText` | yes | `fldThQU6UA7FpCjt7` | `problems_blockers` |  |
| 96 | `Project Report ID` | `multilineText` | yes | `fld3AaC1z34f6wSfW` | `project_report_id` |  |
| 97 | `Properties` | `multipleRecordLinks` | yes | `fldeYB1v0lfxmmtWe` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldfExTARmK3RYAWt", "prefersSingleRecordLink": false}` |
| 98 | `Purchases` | `multilineText` | yes | `fldXfFEXMhFAqA8G1` | `purchases` |  |
| 99 | `QTD - Google  ` | `multilineText` | yes | `fldgQkWsDc1XcnPBK` | `qtd_google` |  |
| 100 | `QTD - Meta` | `multilineText` | yes | `fldgybxoxboh34pNO` | `qtd_meta` |  |
| 101 | `QTD - Tik Tok ` | `multilineText` | yes | `fldtkpLlnyMPdWiQI` | `qtd_tik_tok` |  |
| 102 | `Qualified Leads` | `multilineText` | yes | `fldhPA2KLVFG1Kas5` | `qualified_leads` |  |
| 103 | `Quartly Budget` | `multilineText` | yes | `fldIg3dFD7PlGEkVG` | `quartly_budget` |  |
| 104 | `Report Freq` | `singleSelect` | yes | `fldzEgOqJDXiXKfEA` | `report_freq` | `{"choices": [{"id": "selagDssVNzGNRIyB", "name": "On Request ", "color": "redLight2"}, {"id": "selBAc7uWXc7LDkft", "name": "Daily ", "color": "yellowLight1"}, {"id": "sel73ExfLADO17Szm", "name": "Weekly ", "color": "greenLight1"}, {"id": "sel2gWZe5jJKDj4Oe", "name": "Fortnite ", "color": "grayLight1"}, {"id": "selOVFryIOB5WGLdO", "name": "Monthly ", "color": "tealLight1"}, {"id": "selaY6uza7s3Juzot", "name": "Quarterly", "color": "pinkLight2"}]}` |
| 105 | `Report ID` | `multilineText` | yes | `fldRxeqZxlN9bVHww` | `report_id` |  |
| 106 | `Reporting` | `multipleRecordLinks` | yes | `fldzDaqnKIcUj7BgQ` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldLfDMzOS7TbO8pu", "prefersSingleRecordLink": false}` |
| 107 | `Report Template Status` | `singleSelect` | yes | `fldz8YQIDeHSauOCv` | `report_template_status` | `{"choices": [{"id": "selndzADOqT2XqREa", "name": "Creating ", "color": "grayLight1"}, {"id": "selhGczGOXveZBKGD", "name": "Reviewed ", "color": "blueLight2"}, {"id": "selQ0E5RJDiIxwXyE", "name": "Completed", "color": "pinkDark1"}]}` |
| 108 | `Report Type` | `singleSelect` | yes | `fldQIAZkfi9PEoD1X` | `report_type` | `{"choices": [{"id": "selQTLOVlftRvHhcQ", "name": "Project Report ", "color": "tealLight2"}, {"id": "selAc6lRxJXIlo63C", "name": "Sales Report", "color": "redLight1"}, {"id": "selVhGsNJ2NemeqLg", "name": "Team Report ", "color": "blueDark1"}, {"id": "seljvC3hWKQppZvuL", "name": "Creative Report", "color": "blueBright"}, {"id": "selP2y3m5bFNTxpTK", "name": "Finance Report", "color": "grayLight1"}, {"id": "sel4omv9VCzSHfHl3", "name": "Client Report", "color": "blueLight2"}, {"id": "selk9a31wL58dRNr3", "name": "Management Report", "color": "pinkLight2"}, {"id": "seli3olNdrZ04SQEg", "name": "Niche ", "color": "purpleBright"}]}` |
| 109 | `Research -` | `multipleRecordLinks` | yes | `fldlHgfCbmqa9tmhd` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldTPAV62k0vr1UfD", "prefersSingleRecordLink": false}` |
| 110 | `ROAS` | `singleLineText` | yes | `fldXIbwjrDXe3KfRM` | `roas` |  |
| 111 | `Role` | `multilineText` | yes | `fldOBA4TfbWr0JCKd` | `role` |  |
| 112 | `Sales - Cash Collected` | `multilineText` | yes | `fldzEvOjnmJfymeru` | `sales_cash_collected` |  |
| 113 | `Sales - CVR` | `multilineText` | yes | `fldGTwb0Mbeph02pu` | `sales_cvr` |  |
| 114 | `Sales Velocity` | `multilineText` | yes | `fldie6SgLrbMjZkE4` | `sales_velocity` |  |
| 115 | `Sent Contracts` | `multilineText` | yes | `fldiMZPSF0YJuDCHw` | `sent_contracts` |  |
| 116 | `Showed` | `multilineText` | yes | `fldxXzOoJBo5l4dZ9` | `showed` |  |
| 117 | `Showed Triage Calls` | `multilineText` | yes | `fld43Oer91EtmzDDI` | `showed_triage_calls` |  |
| 118 | `Signed Contracts` | `multilineText` | yes | `fld9tDhaJNEU28mor` | `signed_contracts` |  |
| 119 | `Sources` | `multipleRecordLinks` | yes | `fldoJjfk08U2OOuRG` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldszJDzXB2tpeUvA", "prefersSingleRecordLink": false}` |
| 120 | `Speed To Lead` | `multilineText` | yes | `fldohb6RlBju5oR6P` | `speed_to_lead` |  |
| 121 | `Spend ` | `multilineText` | yes | `fldr7ROuknf2dyYce` | `spend` |  |
| 122 | `Spend This Month ` | `multilineText` | yes | `fldG6sJ0TzogSSA33` | `spend_this_month` |  |
| 123 | `Stop Rate` | `multilineText` | yes | `fldpA6fKrTDsdiQOU` | `stop_rate` |  |
| 124 | `TCV` | `multilineText` | yes | `fldUmmVI0xyvSrOrE` | `tcv` |  |
| 125 | `This Month - Google  ` | `multilineText` | yes | `fldbRE2KtkSqogllZ` | `this_month_google` |  |
| 126 | `This Month - Meta` | `multilineText` | yes | `fldScQO0U91sS0NGO` | `this_month_meta` |  |
| 127 | `This Month - Tik Tok ` | `multilineText` | yes | `fldfqG5X2nK9mzPma` | `this_month_tik_tok` |  |
| 128 | `This Week - Google  ` | `multilineText` | yes | `fldlj2zKiKHNx6WaZ` | `this_week_google` |  |
| 129 | `This Week - Meta` | `multilineText` | yes | `fldu8cIfeocUoc8Ma` | `this_week_meta` |  |
| 130 | `This Week - Tik Tok ` | `multilineText` | yes | `fld11GBYQ3mvthmOA` | `this_week_tik_tok` |  |
| 131 | `Tik Tok - Account ` | `multilineText` | yes | `fldWYKputUPj7Iing` | `tik_tok_account` |  |
| 132 | `Time/Productivity` | `multilineText` | yes | `fldNNJVL2HvfDKN8k` | `time_productivity` |  |
| 133 | `Total Cash Collected` | `multilineText` | yes | `fldYs4lupBpyCxm1k` | `total_cash_collected` |  |
| 134 | `Total Daily Spend ` | `multilineText` | yes | `fld1MnE3v9wWAa6Ec` | `total_daily_spend` |  |
| 135 | `Triages - Booked` | `multilineText` | yes | `fldEKVAk0c6DjjTlU` | `triages_booked` |  |
| 136 | `Triages - Qualifed` | `multilineText` | yes | `fldIBlUrDjvOcvP8C` | `triages_qualifed` |  |
| 137 | `Triages - Showed` | `multilineText` | yes | `fld8u3ZLsQ8sKWOUb` | `triages_showed` |  |
| 138 | `Units` | `multipleRecordLinks` | yes | `fldTECvLEQuguS6ee` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldSgzspneIQ66rUZ", "prefersSingleRecordLink": false}` |
| 139 | `View Agentic Fields` | `checkbox` | yes | `flduF22ksVmf8jDXJ` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 140 | `View Count Fields` | `checkbox` | yes | `fldAaxpHNdP41rc7K` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 141 | `View Date Fields` | `checkbox` | yes | `fldCpDjYMgtJbX9kq` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 142 | `View Formula Fields` | `checkbox` | yes | `fldOiDIxmeDwCYZ4J` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 143 | `View ID Fields` | `checkbox` | yes | `fld4ek2s8XzCnn6Xp` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 144 | `View Info Fields` | `checkbox` | yes | `fldJLgFQgm6rfqOVl` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 145 | `View KPI Fields` | `checkbox` | yes | `fldS3qJozBV34HCqR` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 146 | `View Linked Fields` | `checkbox` | yes | `flduyrcIHsoczqIFZ` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 147 | `View Standard Fields` | `checkbox` | yes | `fldGSsXRl8P3bwK8W` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 148 | `Weekly Budget ` | `multilineText` | yes | `fldL9qziad2A9qeir` | `weekly_budget` |  |
| 149 | `Weeks` | `singleLineText` | yes | `fldgru2lLqIa7cDlT` | `weeks` |  |
| 150 | `Wins ` | `multilineText` | yes | `fld4kAn1TDkjmdwSG` | `wins` |  |
| 151 | `YTD - Google  ` | `multilineText` | yes | `fldMaEOL73UXdbe3x` | `ytd_google` |  |
| 152 | `YTD - Meta` | `multilineText` | yes | `fldIxv8QV4hoKdT2K` | `ytd_meta` |  |
| 153 | `YTD - Tik Tok ` | `multilineText` | yes | `fldB2cqi1ozIQ3mqW` | `ytd_tik_tok` |  |

## Research (`tblrmutar6YFZXVsN`)

- Slug: `research`
- Primary field ID: `fldeIuCEBBKwHdiTE`
- Fields: 84
- Included fields: 84

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Account Link` | `multilineText` | yes | `fldbKDmCcCgYQQhJT` | `account_link` |  |
| 2 | `Account Pull Date` | `date` | yes | `fld0WcloAEZiwYuLd` | `account_pull_date` | `{"dateFormat": {"name": "us", "format": "M/D/YYYY"}}` |
| 3 | `Accounts` | `multipleRecordLinks` | yes | `fld5FdlS2RdF5m519` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldmbU5nPL7dt8dr4", "prefersSingleRecordLink": false}` |
| 4 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldpKajCddDPxTzfn` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldwUwVzJVsabtIeO", "prefersSingleRecordLink": false}` |
| 5 | `AD Library Link` | `multilineText` | yes | `fldBMqcCMm6v3d6oT` | `ad_library_link` |  |
| 6 | `Agreements` | `multipleRecordLinks` | yes | `fldhimgNTmfgVdTXP` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldWlcgzjGNa0TIbz", "prefersSingleRecordLink": false}` |
| 7 | `Background` | `multilineText` | yes | `fldAU5MNCGRV2i5sq` | `background` |  |
| 8 | `Channels` | `multipleRecordLinks` | yes | `fldZGyTktEmB6h0PH` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldxipKGicTQO6hsJ", "prefersSingleRecordLink": false}` |
| 9 | `Clients` | `multipleRecordLinks` | yes | `fldiexXcycfbg3oLR` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldXyA95vcD3deLyu", "prefersSingleRecordLink": false}` |
| 10 | `Collected Creative` | `multilineText` | yes | `fldbZuUuIAli6Uqm0` | `collected_creative` |  |
| 11 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldSo1GuS0uEKNZNb` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldxLR48u4HHarmsF", "prefersSingleRecordLink": false}` |
| 12 | `Companies` | `multipleRecordLinks` | yes | `fldcOmmyVUUMmjO67` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldqU6gktbwugmEpO", "prefersSingleRecordLink": false}` |
| 13 | `Comp - Clients` | `multilineText` | yes | `fldO41DDIXC5I0C6Q` | `comp_clients` |  |
| 14 | `Compitor Research` | `multilineText` | yes | `fldo7LeGa0cqInpqM` | `compitor_research` |  |
| 15 | `Comp - Why` | `multilineText` | yes | `fldMe6wm63SWx7Uu2` | `comp_why` |  |
| 16 | `Concepts` | `multilineText` | yes | `fldDRBpGcmw42zl1d` | `concepts` |  |
| 17 | `Contacts` | `multipleRecordLinks` | yes | `fld3gECGqG741J4Xd` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldMCBAmP8CiYjOxx", "prefersSingleRecordLink": false}` |
| 18 | `Content Start Pulling` | `date` | yes | `fldXSCbSUJvF5Um6T` | `content_start_pulling` | `{"dateFormat": {"name": "us", "format": "M/D/YYYY"}}` |
| 19 | `Conversation - Log` | `multipleRecordLinks` | yes | `flduIUKwOsqqas2It` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fld6MhhKdZ8nu2al9", "prefersSingleRecordLink": false}` |
| 20 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldzWKXiGM7QFv59a` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldSftxlKPP8l1DJm", "prefersSingleRecordLink": false}` |
| 21 | `Counter Surveillance` | `multilineText` | yes | `fldhg6R8mMCZuSvGF` | `counter_surveillance` |  |
| 22 | `Counter Surveillance Target` | `multilineText` | yes | `fldU1aXCuKMM69pqC` | `counter_surveillance_target` |  |
| 23 | `Creative Launch` | `date` | yes | `fldD6P3vzN89HtkHJ` | `creative_launch` | `{"dateFormat": {"name": "us", "format": "M/D/YYYY"}}` |
| 24 | `Creative Performance` | `multilineText` | yes | `fldWfc9YvhxPC0LnN` | `creative_performance` |  |
| 25 | `Creative To Link` | `multilineText` | yes | `fldwYP8J3fBbRevEi` | `creative_to_link` |  |
| 26 | `Creative to Production` | `multilineText` | yes | `fldWzK1ohohH2JBJm` | `creative_to_production` |  |
| 27 | `Deals` | `multipleRecordLinks` | yes | `fld9jySd1sHD1M7XG` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldbfsxr13lbd6VJ8", "prefersSingleRecordLink": false}` |
| 28 | `Enhanced Status` | `singleSelect` | yes | `flduIAeELz4Us5JWJ` | `enhanced_status` | `{"choices": [{"id": "selVkd5MKPNmOWZZC", "name": "Active", "color": "blueLight2"}, {"id": "selAzsn1PHXCrVY7b", "name": "Inactive", "color": "cyanLight2"}, {"id": "selq8tqUWfuI78xSW", "name": "Pending", "color": "tealLight2"}, {"id": "selQ8ny0eqkKkA1H3", "name": "Paused", "color": "greenLight2"}, {"id": "selREe4hRhwvTPWdR", "name": "At Risk", "color": "yellowLight2"}, {"id": "selntwY3PjecZ0gil", "name": "Onboarding", "color": "orangeLight2"}, {"id": "selQxt9RnD1jlMhSd", "name": "Prospect", "color": "redLight2"}, {"id": "selfQdCceBvNJSRox", "name": "Churned", "color": "pinkLight2"}, {"id": "sele13EdFRCnlHAvO", "name": "Client Success", "color": "purpleLight2"}, {"id": "selG1jXDnkAzKcO4O", "name": "Renewal Due", "color": "grayLight2"}, {"id": "selp4KGcM7Dd2wuF2", "name": "Needs Attention", "color": "blueLight1"}]}` |
| 29 | `Events` | `multipleRecordLinks` | yes | `fldLozD8GGcjTFBCj` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fld245XtcR1FKWY7M", "prefersSingleRecordLink": false}` |
| 30 | `Events 2` | `multipleRecordLinks` | yes | `fldQ2HgX3f6kgoxap` | `events_2` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldwIiBBP1SperRiJ", "prefersSingleRecordLink": false}` |
| 31 | `Events (from Niche)` | `multilineText` | yes | `fldLAkMqiOgMicmV8` | `events_from_niche` |  |
| 32 | `Formula: Days Since Modified` | `formula` | yes | `fldZU7jAiWdyG9P5w` | `formula_days_since_modified` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "DATETIME_DIFF(TODAY(), {fldBoVqHQ6Y1C2rr3}, 'days')", "isValid": true, "referencedFieldIds": ["fldBoVqHQ6Y1C2rr3"]}` |
| 33 | `Formula: Days to Completion` | `formula` | yes | `fldj1b2KskK4dprAk` | `formula_days_to_completion` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "DATETIME_DIFF({fldd2w5tsgbIMFr5J}, {fld9NeQXt9iWJJjEN}, 'days')", "isValid": true, "referencedFieldIds": ["fldd2w5tsgbIMFr5J", "fld9NeQXt9iWJJjEN"]}` |
| 34 | `Formula: Is Active & Needs Review` | `formula` | yes | `fldHxEXFlSlVZof9k` | `formula_is_active_and_needs_review` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "IF(AND({flduIAeELz4Us5JWJ}='Active', {fld7CBsiPxAlx76xZ}='Needs Review'), 1, 0)", "isValid": true, "referencedFieldIds": ["flduIAeELz4Us5JWJ", "fld7CBsiPxAlx76xZ"]}` |
| 35 | `Formula: Research In Progress` | `formula` | yes | `fldW9NW4LN10zbtlb` | `formula_research_in_progress` | `{"result": {"type": "number", "options": {"precision": 0}}, "formula": "IF({fld7CBsiPxAlx76xZ}='In Progress ', 1, 0)", "isValid": true, "referencedFieldIds": ["fld7CBsiPxAlx76xZ"]}` |
| 36 | `From field: Research` | `multipleRecordLinks` | yes | `fldYaDqVarUrgpLZF` | `from_field_research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldsUhJhgpJrqMlta", "prefersSingleRecordLink": false}` |
| 37 | `Goals & Challenges` | `multilineText` | yes | `fldkBCMfAAXsHU4yw` | `goals_and_challenges` |  |
| 38 | `Industry` | `multilineText` | yes | `fldLnM7VnLwmsElTf` | `industry` |  |
| 39 | `Label` | `multilineText` | yes | `fldCFeSz8OYjczDgu` | `label` |  |
| 40 | `Linked Creative Count` | `multilineText` | yes | `fldmT3cHaimxJlUD1` | `linked_creative_count` |  |
| 41 | `Locations` | `multipleRecordLinks` | yes | `fldZDH3SBUTccib0k` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldbbj1btQu1GMb4w", "prefersSingleRecordLink": false}` |
| 42 | `Name copy` | `multilineText` | yes | `fldnjoQviUkSH7CnD` | `name_copy` |  |
| 43 | `Niche` | `multipleRecordLinks` | yes | `fldPZcQyVGn0bAsQ5` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldsS1XuzG5CZpTwA", "prefersSingleRecordLink": false}` |
| 44 | `Niche  -2` | `multilineText` | yes | `fldolPFQsNG8WRTdj` | `niche_2` |  |
| 45 | `Notes` | `multilineText` | yes | `fldQ6tpHpqExA3ER6` | `notes` |  |
| 46 | `Offers` | `multipleRecordLinks` | yes | `fldr8hzmBaEnmuCFb` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldFd7VaxwyI91uGu", "prefersSingleRecordLink": false}` |
| 47 | `Passion ` | `multilineText` | yes | `fldKCJ91YKD0YEnVy` | `passion` |  |
| 48 | `Pathways` | `multilineText` | yes | `fld5Wb2AcqqG6g4Wa` | `pathways` |  |
| 49 | `Posts` | `multipleRecordLinks` | yes | `fldlF0Gjj3zSftcDW` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldhVAdsy0vnRh1OF", "prefersSingleRecordLink": false}` |
| 50 | `Posts copy` | `multipleRecordLinks` | yes | `fldQQZ6VUDwbHYMJP` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldM6zD49AsGjMBUy", "prefersSingleRecordLink": false}` |
| 51 | `Problems` | `multilineText` | yes | `fld7mGqfRpUlMmTux` | `problems` |  |
| 52 | `Products` | `multilineText` | yes | `fldGMPxjbSWTtSL8e` | `products` |  |
| 53 | `Profit ` | `multilineText` | yes | `fldZaQKVTHkAptKPF` | `profit` |  |
| 54 | `Properties` | `multipleRecordLinks` | yes | `fldiVhyCv6ipSGIOb` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fld1rmFciS3Q3Ifkx", "prefersSingleRecordLink": false}` |
| 55 | `Pull Finish Date` | `date` | yes | `fldYndqh3jXqc42oa` | `pull_finish_date` | `{"dateFormat": {"name": "us", "format": "M/D/YYYY"}}` |
| 56 | `Reporting` | `singleLineText` | yes | `fldtobRk74lMkOBfa` | `reporting` |  |
| 57 | `Reporting 2` | `multipleRecordLinks` | yes | `fldTPAV62k0vr1UfD` | `reporting_2` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldlHgfCbmqa9tmhd", "prefersSingleRecordLink": false}` |
| 58 | `Research` | `multipleRecordLinks` | yes | `fldsUhJhgpJrqMlta` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldYaDqVarUrgpLZF", "prefersSingleRecordLink": false}` |
| 59 | `Research Completion Date` | `date` | yes | `fldd2w5tsgbIMFr5J` | `research_completion_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 60 | `Research Last Modified` | `date` | yes | `fldBoVqHQ6Y1C2rr3` | `research_last_modified` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 61 | `Research Start Date` | `date` | yes | `fld9NeQXt9iWJJjEN` | `research_start_date` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 62 | `Research Status` | `singleSelect` | yes | `fld7CBsiPxAlx76xZ` | `research_status` | `{"choices": [{"id": "selGxE4ym66myxTTd", "name": "Collected Content ", "color": "blueLight2"}, {"id": "seleboLpKczxo4ULF", "name": "In Progress ", "color": "cyanLight2"}, {"id": "seluz0cuTEVcwcbIm", "name": "Linked Content", "color": "tealLight2"}, {"id": "selvqEJjuYdWr4ewb", "name": "Pulling Content ", "color": "greenLight2"}, {"id": "selTRNTb5dGyBCeYh", "name": "", "color": "yellowLight2"}, {"id": "sel9fcfmi5lSqBaVF", "name": "Pulling Account Info ", "color": "orangeLight2"}, {"id": "selMfdGJH50GFN2Yr", "name": "Monitoring ", "color": "redLight2"}]}` |
| 63 | `Results` | `number` | yes | `fldMgd8TekAzYniRr` | `results` | `{"precision": 0}` |
| 64 | `Revenue` | `multilineText` | yes | `fldCIPWYYIs8T5Lf3` | `revenue` |  |
| 65 | `Role` | `multilineText` | yes | `fld22KWRkyQpVgDkl` | `role` |  |
| 66 | `Services` | `multilineText` | yes | `fldarQTs2VeLzJnUy` | `services` |  |
| 67 | `Sources` | `multipleRecordLinks` | yes | `fldazKJln1xwUHoSa` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldHglfW3avuWJY0A", "prefersSingleRecordLink": false}` |
| 68 | `Swipe File` | `multilineText` | yes | `fldzn5u3WI9viiXdq` | `swipe_file` |  |
| 69 | `Target Name` | `multilineText` | yes | `fldeIuCEBBKwHdiTE` | `target_name` |  |
| 70 | `Target Type` | `singleSelect` | yes | `fldmvsMbJF31FsKmc` | `target_type` | `{"choices": [{"id": "seluTI1QZo7awaXQ9", "name": "Ads - Swipe ", "color": "blueLight2"}, {"id": "seliwLVYarzaTZgOz", "name": "Compitor - Fictional ", "color": "cyanLight2"}, {"id": "selGi7jyUf3ahcM4r", "name": "Partner - PoC ", "color": "tealLight2"}, {"id": "seltN3C1x7HyrDtUD", "name": "Patner - Users - Active", "color": "greenLight2"}, {"id": "selFrI1tJgcexW6Ki", "name": "Compoitor - Actual ", "color": "yellowLight2"}, {"id": "selRFo0YZx3AfrWaF", "name": "Market Research - Avatar", "color": "orangeLight2"}, {"id": "selTngdl17hvHBb2e", "name": "Market Research - Customer", "color": "redLight2"}, {"id": "selzFt9QO96U5HdOU", "name": "Market Research - Trends", "color": "pinkLight2"}, {"id": "sel1WojQLODfgj2u4", "name": "Partner ", "color": "purpleLight2"}, {"id": "sel4SzYji4tACD7ls", "name": "Partner - Point Of Contact", "color": "grayLight2"}, {"id": "selavIiPzsnFP2o3s", "name": "Partner - Vendor On Accounts", "color": "blueLight1"}, {"id": "selfjWoz3xIYDd2Ft", "name": "Partner - Team Members", "color": "cyanLight1"}, {"id": "sel7cqGQs2EK7PUz1", "name": "Customer - Site ", "color": "tealLight1"}, {"id": "selulGJhD1cUO7Cv6", "name": "Customer - Ads", "color": "greenLight1"}, {"id": "sel5Oa1tzdS1RtPIx", "name": "Customer - Active", "color": "yellowLight1"}, {"id": "selcDyxdjyfR337Fz", "name": "Customer - Past", "color": "orangeLight1"}, {"id": "selOxcsWHQknLsSFD", "name": "Compeitor - Site", "color": "redLight1"}, {"id": "selDs9IS1cv1IXzJj", "name": "Compeitor - Testimonals", "color": "pinkLight1"}, {"id": "sel1LEcAykDMTgJbk", "name": "Compeitor - Case Studys", "color": "purpleLight1"}, {"id": "selSY5gRBtu7KQOAO", "name": "Employee - Current", "color": "grayLight1"}, {"id": "selOnFKPUW5Nz1XgX", "name": "Employee - Formor", "color": "blueBright"}, {"id": "seleGvDj46zwQ7tCN", "name": "Investor - Actual ", "color": "cyanBright"}, {"id": "selzCXV4vFtxeGaas", "name": "Investor - Potentail", "color": "tealBright"}, {"id": "selmoRwWZ2JCNTJLw", "name": "Investor - Exit", "color": "greenBright"}, {"id": "selSJQ3suuOjHpJwa", "name": "Counter Survail - Mass Data", "color": "yellowBright"}, {"id": "selQSXiFGmsUg8UTC", "name": "Counter Survail - Moles ", "color": "orangeBright"}]}` |
| 71 | `Total Events Linked` | `count` | yes | `fldIu4z7iMARZ0k02` | `total_events_linked` | `{"isValid": true, "recordLinkFieldId": "fldLozD8GGcjTFBCj"}` |
| 72 | `Total Niche Linked` | `count` | yes | `fldfXgc8V3Km2j5uX` | `total_niche_linked` | `{"isValid": true, "recordLinkFieldId": "fldPZcQyVGn0bAsQ5"}` |
| 73 | `Total Reporting Linked` | `count` | yes | `fldWWi1dhBhgVS1ds` | `total_reporting_linked` | `{"isValid": false, "recordLinkFieldId": null}` |
| 74 | `Units` | `multipleRecordLinks` | yes | `fldB3K36ae8xDDF2u` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldq3MChyQHsXsVmv", "prefersSingleRecordLink": false}` |
| 75 | `View Agentic Fields` | `checkbox` | yes | `fldZSGqah91UNNq33` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 76 | `View Count Fields` | `checkbox` | yes | `fldBy2HjI53K7Owgb` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 77 | `View Date Fields` | `checkbox` | yes | `flde2Uq5qBFfcdQQ5` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 78 | `View Formula Fields` | `checkbox` | yes | `fldg9RTHfPox2KEIq` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 79 | `View ID Fields` | `checkbox` | yes | `fldDWnMsFR0jBbIOb` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 80 | `View Info Fields` | `checkbox` | yes | `fld9JzhWSLfSrRLLd` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 81 | `View KPI Fields` | `checkbox` | yes | `fldQcYflQlXJWeGcM` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 82 | `View Linked Fields` | `checkbox` | yes | `fldxtjK5JLOSrJp5D` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 83 | `View Standard Fields` | `checkbox` | yes | `fldsUCp7XBXtg5ZX8` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 84 | `Why They Need` | `multilineText` | yes | `fldneTz7n80orYxw2` | `why_they_need` |  |

## Sources (`tblpYZtm7B3nkjlua`)

- Slug: `sources`
- Primary field ID: `fldjM0c9o6s2LG1hs`
- Fields: 89
- Included fields: 89

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fld6F7h6LcJdKUSst` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldaPkhQuDNhjZ5IA", "prefersSingleRecordLink": false}` |
| 2 | `Active Convo` | `count` | yes | `fldT8PVVOFaGrO6JQ` | `active_convo` | `{"isValid": true, "recordLinkFieldId": "fldin0ixNPCEdX7Hp"}` |
| 3 | `Active Offer Names` | `rollup` | yes | `fld1LrmgqUDpa14xL` | `active_offer_names` | `{"result": {"type": "singleLineText"}, "isValid": true, "recordLinkFieldId": "fldGLJG1eJoYCrry0", "referencedFieldIds": [], "fieldIdInLinkedTable": "fldv4QZPInzYQoWrS"}` |
| 4 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldYHtHB8PVJ3QyyN` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldKBFv1xuBc4IOcr", "prefersSingleRecordLink": false}` |
| 5 | `Agreements` | `multipleRecordLinks` | yes | `fldClWzBep76GKG7x` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldPcvAvJt9FX50zv", "prefersSingleRecordLink": false}` |
| 6 | `Channels` | `multipleRecordLinks` | yes | `fldmk8BWqbqfhatDR` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fld7bamCyXJQP1hUu", "prefersSingleRecordLink": false}` |
| 7 | `Clients` | `multipleRecordLinks` | yes | `fld1STWTKbfyxIDZH` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldDN2wIJTlWXJkBL", "prefersSingleRecordLink": false}` |
| 8 | `Com Matrix` | `count` | yes | `fldIbEE754KfqD9AP` | `com_matrix` | `{"isValid": true, "recordLinkFieldId": "fldin0ixNPCEdX7Hp"}` |
| 9 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldin0ixNPCEdX7Hp` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldEvxngqM8v7dZ4d", "prefersSingleRecordLink": false}` |
| 10 | `Companies` | `multipleRecordLinks` | yes | `fldO1eGrWtr5P6sOp` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldSURxbVPmjS6QC3", "prefersSingleRecordLink": false}` |
| 11 | `Consult - Schduled` | `count` | yes | `fld6R2VdN7wZCqJWO` | `consult_schduled` | `{"isValid": false, "recordLinkFieldId": null}` |
| 12 | `Consult - Showed` | `count` | yes | `fldZ2F3vu5vszVrxZ` | `consult_showed` | `{"isValid": false, "recordLinkFieldId": null}` |
| 13 | `Contacts` | `multipleRecordLinks` | yes | `fldyMz0dRZuCagyyX` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldZNj5XB0lqdgH25", "prefersSingleRecordLink": false}` |
| 14 | `Contacts - DQ` | `count` | yes | `fldrJoQCHHBTUFoCq` | `contacts_dq` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 15 | `Contacts - Enriching` | `count` | yes | `fldfFYOqv1cyJd8xK` | `contacts_enriching` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 16 | `Contacts - In Contact` | `count` | yes | `fldQbcHOtdSSe1xNW` | `contacts_in_contact` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 17 | `Contacts - Lead` | `count` | yes | `flddsIL5xfX3VIrdv` | `contacts_lead` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 18 | `Contacts - Linked` | `count` | yes | `fldbKzp2gJ4ci2SS8` | `contacts_linked` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 19 | `Conversations - Log` | `multipleRecordLinks` | yes | `fldv5nxS8S2ZJoO4N` | `conversations_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldwcTyIxEUX4QzHg", "prefersSingleRecordLink": false}` |
| 20 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldCOjpaNK9a06pMG` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fldH3gldUmlnsVpSk", "prefersSingleRecordLink": false}` |
| 21 | `Date Added` | `date` | yes | `fldjNaMkLUafVSXKP` | `date_added` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 22 | `Date Created` | `date` | yes | `fldevoFAg2m9pOZzJ` | `date_created` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 23 | `Date Last Updated` | `lastModifiedTime` | yes | `fldKPepQM6TV5UU4Y` | `date_last_updated` | `{"result": {"type": "date", "options": {"dateFormat": {"name": "us", "format": "M/D/YYYY"}}}, "isValid": true, "referencedFieldIds": []}` |
| 24 | `Deals` | `multipleRecordLinks` | yes | `fldbq9LDWtOkqSlja` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldiPNT5BlVXoJeDy", "prefersSingleRecordLink": false}` |
| 25 | `Digital Service` | `count` | yes | `fldZimiIkVKfubd3v` | `digital_service` | `{"isValid": true, "recordLinkFieldId": "fldClWzBep76GKG7x"}` |
| 26 | `Docs - Sent` | `count` | yes | `fldj74O14mUaD1ugE` | `docs_sent` | `{"isValid": true, "recordLinkFieldId": "fldClWzBep76GKG7x"}` |
| 27 | `Docs - Signed` | `count` | yes | `fldhex05eEXAXH1Lb` | `docs_signed` | `{"isValid": true, "recordLinkFieldId": "fldClWzBep76GKG7x"}` |
| 28 | `Events` | `multipleRecordLinks` | yes | `fld4cgD71vkSxutel` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldYb4JL27ADgYiCg", "prefersSingleRecordLink": false}` |
| 29 | `From field: Sources 2` | `multipleRecordLinks` | yes | `fldOnDyr3kr9cpeVw` | `from_field_sources_2` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fld2byBXXnLVwRXWG", "prefersSingleRecordLink": false}` |
| 30 | `Group - External Posts` | `count` | yes | `fldxVT0vJKTh0HOw7` | `group_external_posts` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 31 | `Group - Internal Posts` | `count` | yes | `fldv0puZtmnNoRsqV` | `group_internal_posts` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 32 | `Inspection Schduled` | `count` | yes | `fldLB3fiEOQrihkpC` | `inspection_schduled` | `{"isValid": false, "recordLinkFieldId": null}` |
| 33 | `Invoice - Paid` | `count` | yes | `fldnQGiE7eCQlBOu5` | `invoice_paid` | `{"isValid": false, "recordLinkFieldId": null}` |
| 34 | `Invoice - Sent` | `count` | yes | `fldI7Rb0YD2iAr8BC` | `invoice_sent` | `{"isValid": false, "recordLinkFieldId": null}` |
| 35 | `Job Posts - Active` | `count` | yes | `fldY1FYsAyzM5uimW` | `job_posts_active` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 36 | `Job Posts - Inactive` | `count` | yes | `fldkV46NKTyq4wNOr` | `job_posts_inactive` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 37 | `Job Posts - In Contact` | `count` | yes | `fldZhZgkOQ3yI5wrB` | `job_posts_in_contact` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 38 | `Job Posts - Scraped ` | `count` | yes | `fldr2iBf4lQJmh26X` | `job_posts_scraped` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 39 | `Latest Deal Stage` | `rollup` | yes | `fldCeOKqDymvJynzC` | `latest_deal_stage` | `{"result": {"type": "number", "options": {"precision": 0}}, "isValid": true, "recordLinkFieldId": "fldbq9LDWtOkqSlja", "referencedFieldIds": [], "fieldIdInLinkedTable": "fldDNT8RC4z2rzgjH"}` |
| 40 | `Lead Mag` | `count` | yes | `fldUyDsO8wtpuRn6q` | `lead_mag` | `{"isValid": true, "recordLinkFieldId": "fldClWzBep76GKG7x"}` |
| 41 | `Lead Source Type` | `singleSelect` | yes | `fldLoImNo8tJERSsk` | `lead_source_type` | `{"choices": [{"id": "selO0zneHdRlhbZ42", "name": "Events", "color": "blueLight2"}, {"id": "seldhFi5ZnJb481f5", "name": "List ", "color": "blueLight2"}, {"id": "sel38XC9wfVwC4MeW", "name": "Campaign ", "color": "blueLight2"}, {"id": "selIXYhTQR2WAAquO", "name": "Group ", "color": "blueLight2"}, {"id": "selt6tngS0fhEbgBc", "name": "Job Site ", "color": "blueLight2"}, {"id": "sel5h69gV2oayAJwq", "name": "Organic ", "color": "blueLight2"}, {"id": "sel3SeKhYEHYnXknm", "name": "Networking ", "color": "blueLight2"}, {"id": "selPTxJQMlWRiAVA7", "name": "Paid Traffic ", "color": "blueLight2"}, {"id": "selI89hceC8lz9dVC", "name": "Keyword", "color": "blueLight2"}, {"id": "selutYRAHJDurYxEV", "name": "Refferal", "color": "blueLight2"}, {"id": "sel0T0OkNMH14dAdp", "name": "Lead Pool", "color": "blueLight2"}, {"id": "selXpffBgD1VVc2ki", "name": "Niche", "color": "blueLight2"}]}` |
| 42 | `Link to Source` | `multilineText` | yes | `fldrxKEjLkMNID162` | `link_to_source` |  |
| 43 | `Locations` | `multipleRecordLinks` | yes | `flddlTMI3TVjplSCz` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fldLZO1hIoTwcZZzC", "prefersSingleRecordLink": false}` |
| 44 | `Most Recent Post Date` | `rollup` | yes | `fldKeDZiMyYyv5bLI` | `most_recent_post_date` | `{"result": {"type": "date", "options": {"dateFormat": {"name": "us", "format": "M/D/YYYY"}}}, "isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1", "referencedFieldIds": [], "fieldIdInLinkedTable": "flda1xrWjVHB2hAve"}` |
| 45 | `Niche` | `multipleRecordLinks` | yes | `fldEedLvfysrlhWsN` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "fldn5utfacDO9G9sz", "prefersSingleRecordLink": false}` |
| 46 | `Niche Status` | `singleSelect` | yes | `fldxI2g2L81wXlpRQ` | `niche_status` | `{"choices": [{"id": "selIXYhTQR2WAAquO", "name": "Roadmap", "color": "cyanLight2"}, {"id": "selJo0fLks5AQVIOP", "name": "In Queue ", "color": "blueLight2"}, {"id": "seljhQVb1cSrzc9iC", "name": "Testing ", "color": "tealLight2"}, {"id": "selhwUeFvP9XQoaGe", "name": "Proven ", "color": "yellowLight2"}, {"id": "selwOG3fxHQKGiVwm", "name": "Team Take Over ", "color": "greenLight2"}]}` |
| 47 | `Offers` | `multipleRecordLinks` | yes | `fldGLJG1eJoYCrry0` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldNtZ2kfTvbOiQ5C", "prefersSingleRecordLink": false}` |
| 48 | `Physcial Service` | `count` | yes | `fld0Vv2bvokeBlZ7S` | `physcial_service` | `{"isValid": true, "recordLinkFieldId": "fldClWzBep76GKG7x"}` |
| 49 | `Posts` | `multipleRecordLinks` | yes | `fldhVSct08DGiAoo1` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fld3JMJYUoHl1r9ha", "prefersSingleRecordLink": false}` |
| 50 | `Posts copy` | `multipleRecordLinks` | yes | `fldM6RC5BIAZK5YuU` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldyUL9AvYEEtWJn3", "prefersSingleRecordLink": false}` |
| 51 | `Product` | `count` | yes | `flddgOG4UBhehOVDQ` | `product` | `{"isValid": true, "recordLinkFieldId": "fldO1eGrWtr5P6sOp"}` |
| 52 | `Properties` | `multipleRecordLinks` | yes | `fldvFrklw9aSCLpji` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fldHxUrlJFOH5CTgI", "prefersSingleRecordLink": false}` |
| 53 | `Reporting` | `multipleRecordLinks` | yes | `fldszJDzXB2tpeUvA` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldoJjfk08U2OOuRG", "prefersSingleRecordLink": false}` |
| 54 | `Research` | `multipleRecordLinks` | yes | `fldHglfW3avuWJY0A` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldazKJln1xwUHoSa", "prefersSingleRecordLink": false}` |
| 55 | `Resolved Convo` | `count` | yes | `fldaF2xuMhljJPICH` | `resolved_convo` | `{"isValid": true, "recordLinkFieldId": "fldin0ixNPCEdX7Hp"}` |
| 56 | `Rev Band 1` | `count` | yes | `fldMei3o6DZLdn85V` | `rev_band_1` | `{"isValid": true, "recordLinkFieldId": "fldO1eGrWtr5P6sOp"}` |
| 57 | `Rev Band 2` | `count` | yes | `fldY1T0KSD4R0Q2uD` | `rev_band_2` | `{"isValid": true, "recordLinkFieldId": "fldO1eGrWtr5P6sOp"}` |
| 58 | `Rev Band 3` | `count` | yes | `fldDASB96vAywir1F` | `rev_band_3` | `{"isValid": true, "recordLinkFieldId": "fldO1eGrWtr5P6sOp"}` |
| 59 | `Sent For Underwriting` | `count` | yes | `fldeN8pTZy3G1x91z` | `sent_for_underwriting` | `{"isValid": false, "recordLinkFieldId": null}` |
| 60 | `Sent Offer` | `count` | yes | `fldnwynId6TQSU41d` | `sent_offer` | `{"isValid": false, "recordLinkFieldId": null}` |
| 61 | `Service` | `count` | yes | `fldv16PpYNErTLdFI` | `service` | `{"isValid": true, "recordLinkFieldId": "fldO1eGrWtr5P6sOp"}` |
| 62 | `Signed Offer` | `count` | yes | `fldGeBm2epRdf0ClM` | `signed_offer` | `{"isValid": false, "recordLinkFieldId": null}` |
| 63 | `Software` | `count` | yes | `fldNu9yz5FBHYHNin` | `software` | `{"isValid": true, "recordLinkFieldId": "fldO1eGrWtr5P6sOp"}` |
| 64 | `Source Action` | `singleSelect` | yes | `fld79zLZzs5TjvT6m` | `source_action` | `{"choices": [{"id": "sel7UKehvYAdZ0Hrz", "name": "Outbound ", "color": "blueLight2"}, {"id": "selP6jBYu1lYqEMy0", "name": "List ", "color": "cyanLight2"}, {"id": "sel0lXOkPgDwWpLi9", "name": "Content ", "color": "tealLight2"}, {"id": "selhwx02RUtQOp011", "name": "Paid ", "color": "greenLight2"}]}` |
| 65 | `Source Name` | `multilineText` | yes | `fldjM0c9o6s2LG1hs` | `source_name` |  |
| 66 | `Source - Niche` | `multipleRecordLinks` | yes | `fldRnx5y79Tt2cOFI` | `source_niche` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fld1M2m5C4ut7vccf", "prefersSingleRecordLink": true}` |
| 67 | `Sources` | `multipleRecordLinks` | yes | `fld1M2m5C4ut7vccf` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldRnx5y79Tt2cOFI", "prefersSingleRecordLink": true}` |
| 68 | `Sources 2` | `multipleRecordLinks` | yes | `fld2byBXXnLVwRXWG` | `sources_2` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldOnDyr3kr9cpeVw", "prefersSingleRecordLink": false}` |
| 69 | `Source Status` | `singleSelect` | yes | `fldf5DkZcHIfxSIyb` | `source_status` | `{"choices": [{"id": "selIXYhTQR2WAAquO", "name": "Roadmap", "color": "cyanLight2"}, {"id": "selJo0fLks5AQVIOP", "name": "In Queue ", "color": "blueLight2"}, {"id": "seljhQVb1cSrzc9iC", "name": "Testing ", "color": "tealLight2"}, {"id": "selhwUeFvP9XQoaGe", "name": "Proven ", "color": "yellowLight2"}, {"id": "selwOG3fxHQKGiVwm", "name": "Team Take Over ", "color": "greenLight2"}]}` |
| 70 | `Status` | `singleSelect` | yes | `flddRpNWys7TvhGrX` | `status` | `{"choices": [{"id": "selD9QVJ7u3LoiO2l", "name": "Active", "color": "blueLight2"}, {"id": "selxHY9v44dAEQsGX", "name": "Inactive", "color": "cyanLight2"}, {"id": "selA65HDZZ0wI5VpG", "name": "Pending", "color": "tealLight2"}, {"id": "selpVKApKrYNzl3bR", "name": "Needs Review", "color": "greenLight2"}, {"id": "selutcD0KP0PIQBaZ", "name": "Archived", "color": "yellowLight2"}]}` |
| 71 | `Status Detail` | `multilineText` | yes | `fldmVddZe66itFnQr` | `status_detail` |  |
| 72 | `Total Contacts Linked` | `count` | yes | `fldiMOt4a9Rs8z6dx` | `total_contacts_linked` | `{"isValid": true, "recordLinkFieldId": "fldyMz0dRZuCagyyX"}` |
| 73 | `Total Linked Deals` | `count` | yes | `fldEiaVXNFNW9QfEA` | `total_linked_deals` | `{"isValid": true, "recordLinkFieldId": "fldbq9LDWtOkqSlja"}` |
| 74 | `Total Offers Linked` | `count` | yes | `fldgC1RTaWcygaZmD` | `total_offers_linked` | `{"isValid": true, "recordLinkFieldId": "fldGLJG1eJoYCrry0"}` |
| 75 | `Total Posts Linked` | `count` | yes | `fld6QeU7eV7yGgIPg` | `total_posts_linked` | `{"isValid": true, "recordLinkFieldId": "fldhVSct08DGiAoo1"}` |
| 76 | `Triage - Qualfied` | `count` | yes | `fldCtQUoKmxjLDbVM` | `triage_qualfied` | `{"isValid": false, "recordLinkFieldId": null}` |
| 77 | `Triage - Schdueldd` | `count` | yes | `fldX7E63dTzaYVpB6` | `triage_schdueldd` | `{"isValid": false, "recordLinkFieldId": null}` |
| 78 | `Triage - Showed` | `count` | yes | `fldTv7dSDuVooDuzN` | `triage_showed` | `{"isValid": false, "recordLinkFieldId": null}` |
| 79 | `Under Written` | `count` | yes | `fld79xHVinJFvzuhr` | `under_written` | `{"isValid": false, "recordLinkFieldId": null}` |
| 80 | `Units` | `multipleRecordLinks` | yes | `fldh3SokU0bJms2hf` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldz53YiM5SR0iSaP", "prefersSingleRecordLink": false}` |
| 81 | `View Agentic Fields` | `checkbox` | yes | `fldT0QmTpq7tRQv3F` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 82 | `View Count Fields` | `checkbox` | yes | `fldwjzPRSAqwqGZWf` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 83 | `View Date Fields` | `checkbox` | yes | `fld4mag8o5pc82Sde` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 84 | `View Formula Fields` | `checkbox` | yes | `fldAU27aq4VpvgFQd` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 85 | `View ID Fields` | `checkbox` | yes | `fld4nPXQAv4DbZ6aO` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 86 | `View Info Fields` | `checkbox` | yes | `fldqSi5vpAYwlIfNu` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 87 | `View KPI Fields` | `checkbox` | yes | `fldgbUFnpuWBvZlcs` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 88 | `View Linked Fields` | `checkbox` | yes | `fldYPVO7a0DYD9cHK` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 89 | `View Standard Fields` | `checkbox` | yes | `fldkMFMRQf91ziksx` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

## Units (`tbl5Zy4CInxBg4T2V`)

- Slug: `units`
- Primary field ID: `fldm4wCWKksGvKydR`
- Fields: 57
- Included fields: 57

| # | Field | Type | Included | Field ID | Slug | Options |
|---:|---|---|:---:|---|---|---|
| 1 | `Accounts` | `multipleRecordLinks` | yes | `fldGKAgBNVGtY1Vfj` | `accounts` | `{"isReversed": false, "linkedTableId": "tblUnZ9wxr3MvhquG", "inverseLinkFieldId": "fldOQgBQulFkDVAFz", "prefersSingleRecordLink": false}` |
| 2 | `Activity -  Log` | `multipleRecordLinks` | yes | `fldlZJwvXYBiHdtut` | `activity_log` | `{"isReversed": false, "linkedTableId": "tbltYNXmH8FzT3dGd", "inverseLinkFieldId": "fldCee5k9GuNLhCvT", "prefersSingleRecordLink": false}` |
| 3 | `Agreements` | `multipleRecordLinks` | yes | `fldZ4ABKRmi4OLIZ8` | `agreements` | `{"isReversed": false, "linkedTableId": "tbl0I6eIf7LCuKwv5", "inverseLinkFieldId": "fldNWnFT7Jj29nOY2", "prefersSingleRecordLink": false}` |
| 4 | `Channels` | `multipleRecordLinks` | yes | `fldW4EbbqitZMDNpH` | `channels` | `{"isReversed": false, "linkedTableId": "tbltjH9XKmUVQnFDF", "inverseLinkFieldId": "fldPrKOC2HI7FaVBT", "prefersSingleRecordLink": false}` |
| 5 | `Clients` | `multipleRecordLinks` | yes | `fldKicUMQwMNhsSqP` | `clients` | `{"isReversed": false, "linkedTableId": "tblbjMcsBpe48HacJ", "inverseLinkFieldId": "fldwFmakPT3fj3dX3", "prefersSingleRecordLink": false}` |
| 6 | `Communication Matrix` | `multipleRecordLinks` | yes | `fldwVwNmC82YZUaVC` | `communication_matrix` | `{"isReversed": false, "linkedTableId": "tbldVNnAsxBmQdJVz", "inverseLinkFieldId": "fldBEx3E3mZ8FDrLp", "prefersSingleRecordLink": false}` |
| 7 | `Companies` | `multipleRecordLinks` | yes | `flder7eCA1bPAZ0Qn` | `companies` | `{"isReversed": false, "linkedTableId": "tblaZuF5FvQa5V0l6", "inverseLinkFieldId": "fldU5lNxWYTtuauOH", "prefersSingleRecordLink": false}` |
| 8 | `Contacts` | `multipleRecordLinks` | yes | `fldrmlNEPUNbrZVnp` | `contacts` | `{"isReversed": false, "linkedTableId": "tbl0bFF7QTB67HxAu", "inverseLinkFieldId": "fldVUvRiXWrB84EDP", "prefersSingleRecordLink": false}` |
| 9 | `Conversation - Log` | `multipleRecordLinks` | yes | `fldAj2dVQzgvk8GJq` | `conversation_log` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldadZNFBzI2qa3AD", "prefersSingleRecordLink": false}` |
| 10 | `Conversations` | `multipleRecordLinks` | yes | `fldCPU4bQLTduaRfj` | `conversations` | `{"isReversed": false, "linkedTableId": "tbl92o8fakqsqkQbs", "inverseLinkFieldId": "fldrUPqgeVRnjx8HD", "prefersSingleRecordLink": false}` |
| 11 | `Conversion - Log` | `multipleRecordLinks` | yes | `fldmmA4AL7kpvwkGS` | `conversion_log` | `{"isReversed": false, "linkedTableId": "tblvOss60bx1YaW0G", "inverseLinkFieldId": "fld5KsvzFpJTkkINg", "prefersSingleRecordLink": false}` |
| 12 | `Created` | `date` | yes | `fldTBQmMTPircx2yl` | `created` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 13 | `Days Until Lease End` | `multilineText` | yes | `fldMewhrpguago919` | `days_until_lease_end` |  |
| 14 | `Days Vacant` | `multilineText` | yes | `fldjd0raJmqjTRTWw` | `days_vacant` |  |
| 15 | `Deals` | `multipleRecordLinks` | yes | `fldHxypOqHBk0mqJx` | `deals` | `{"isReversed": false, "linkedTableId": "tblXIROJtXiTiVjuH", "inverseLinkFieldId": "fldkWD7EzpqPHSLEa", "prefersSingleRecordLink": false}` |
| 16 | `Events` | `multipleRecordLinks` | yes | `fldgzVez02eMPh1y6` | `events` | `{"isReversed": false, "linkedTableId": "tblQAh57FTPWBs1bF", "inverseLinkFieldId": "fldxFG7Q75kovB1bH", "prefersSingleRecordLink": false}` |
| 17 | `From field: Units` | `multipleRecordLinks` | yes | `fldblAdhCits9EU5Q` | `from_field_units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldzeBq5yNctlsh61", "prefersSingleRecordLink": false}` |
| 18 | `Last Activity Date (from Locations)` | `number` | yes | `fldlA7gHD97LzV4yc` | `last_activity_date_from_locations` | `{"precision": 0}` |
| 19 | `Last Modified` | `date` | yes | `fld9MVnUQFQDpqVfq` | `last_modified` | `{"dateFormat": {"name": "local", "format": "l"}}` |
| 20 | `Lease End` | `date` | yes | `fld3LujIruGZa6BxP` | `lease_end` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 21 | `Lease Start` | `date` | yes | `fldKERLGHWc5atJJu` | `lease_start` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 22 | `Lease Status` | `multilineText` | yes | `fld7qdn5lVMzDfeCw` | `lease_status` |  |
| 23 | `Locations` | `multipleRecordLinks` | yes | `fldLHu3CYfthHvUVN` | `locations` | `{"isReversed": false, "linkedTableId": "tblxhqyQs21WSD7Gr", "inverseLinkFieldId": "fld8XhVi1uk5fMm1d", "prefersSingleRecordLink": false}` |
| 24 | `Niche` | `multipleRecordLinks` | yes | `fldpZVp39jKIIw12R` | `niche` | `{"isReversed": false, "linkedTableId": "tblMyYb6oCNyTHUA8", "inverseLinkFieldId": "flduIpJdYZKIsMzap", "prefersSingleRecordLink": false}` |
| 25 | `Offers` | `multipleRecordLinks` | yes | `fldY7GsphQwZjFLwi` | `offers` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "fldgGNtzSwsLAp3Ud", "prefersSingleRecordLink": false}` |
| 26 | `Offers 2` | `multipleRecordLinks` | yes | `fldXrCsMAqYc1n3g1` | `offers_2` | `{"isReversed": false, "linkedTableId": "tbl26TNPasX3BOSku", "inverseLinkFieldId": "flds39G6jY59iUNqg", "prefersSingleRecordLink": false}` |
| 27 | `Posts` | `multipleRecordLinks` | yes | `fldMi7t5rK0buOhHQ` | `posts` | `{"isReversed": false, "linkedTableId": "tbliqI87bFSUdrBO0", "inverseLinkFieldId": "fldU5Ss38y3LECsx8", "prefersSingleRecordLink": false}` |
| 28 | `Posts copy` | `multipleRecordLinks` | yes | `fldht6TH2kXuWjRNJ` | `posts_copy` | `{"isReversed": false, "linkedTableId": "tblNBHyJMfPdFWbUT", "inverseLinkFieldId": "fldpgRSFJ804672D1", "prefersSingleRecordLink": false}` |
| 29 | `Properties` | `multipleRecordLinks` | yes | `fldHpqCUpxFRqIomZ` | `properties` | `{"isReversed": false, "linkedTableId": "tblanu4DcORiRZW0x", "inverseLinkFieldId": "fld76lzugeQlnhOVG", "prefersSingleRecordLink": false}` |
| 30 | `Record URL` | `multilineText` | yes | `fldRzjtzxqHiAAUfH` | `record_url` |  |
| 31 | `Rent` | `number` | yes | `fld8jQ5xAYt5V4FAY` | `rent` | `{"precision": 0}` |
| 32 | `Reporting` | `multipleRecordLinks` | yes | `fldSgzspneIQ66rUZ` | `reporting` | `{"isReversed": false, "linkedTableId": "tblJVAWfmR1l3qWEH", "inverseLinkFieldId": "fldTECvLEQuguS6ee", "prefersSingleRecordLink": false}` |
| 33 | `Research` | `multipleRecordLinks` | yes | `fldq3MChyQHsXsVmv` | `research` | `{"isReversed": false, "linkedTableId": "tblrmutar6YFZXVsN", "inverseLinkFieldId": "fldB3K36ae8xDDF2u", "prefersSingleRecordLink": false}` |
| 34 | `Sources` | `multipleRecordLinks` | yes | `fldz53YiM5SR0iSaP` | `sources` | `{"isReversed": false, "linkedTableId": "tblpYZtm7B3nkjlua", "inverseLinkFieldId": "fldh3SokU0bJms2hf", "prefersSingleRecordLink": false}` |
| 35 | `Tenant Contact` | `multilineText` | yes | `fldVkORzzhfCuoYi0` | `tenant_contact` |  |
| 36 | `Total Agreements Linked` | `count` | yes | `fldl62jEwNSRSYMUf` | `total_agreements_linked` | `{"isValid": true, "recordLinkFieldId": "fldZ4ABKRmi4OLIZ8"}` |
| 37 | `Total Contacts Linked` | `count` | yes | `fldb0uUm95b7PGmK9` | `total_contacts_linked` | `{"isValid": true, "recordLinkFieldId": "fldrmlNEPUNbrZVnp"}` |
| 38 | `Total Deals Linked` | `count` | yes | `fldRPL7egInzjtBc0` | `total_deals_linked` | `{"isValid": true, "recordLinkFieldId": "fldHxypOqHBk0mqJx"}` |
| 39 | `Total Locations Linked` | `count` | yes | `fldIps7fE0t5ayheF` | `total_locations_linked` | `{"isValid": true, "recordLinkFieldId": "fldLHu3CYfthHvUVN"}` |
| 40 | `Total Posts Linked` | `count` | yes | `fldc2bM8p0qOyHrnp` | `total_posts_linked` | `{"isValid": true, "recordLinkFieldId": "fldMi7t5rK0buOhHQ"}` |
| 41 | `Unit Enhanced Status` | `singleSelect` | yes | `fld6i3zmjCzZ9hFA6` | `unit_enhanced_status` | `{"choices": [{"id": "seliRoWigpBuTtc9H", "name": "Active", "color": "blueLight2"}, {"id": "selipo95FntVAoWrt", "name": "Inactive", "color": "cyanLight2"}, {"id": "selsQm83NsIVE2slJ", "name": "Pending", "color": "tealLight2"}, {"id": "selDES1yth1IRPreh", "name": "Paused", "color": "greenLight2"}, {"id": "sel9HZYUokGPzz7nq", "name": "At Risk", "color": "yellowLight2"}, {"id": "selNQ1PKRSQcXaMKU", "name": "Onboarding", "color": "orangeLight2"}, {"id": "selGEpIjXOI5EBvto", "name": "Prospect", "color": "redLight2"}, {"id": "selO6U5hZu8235732", "name": "Churned", "color": "pinkLight2"}, {"id": "sel207i8A6x3affPD", "name": "Client Success", "color": "purpleLight2"}, {"id": "sellHipMV9BXrvBh0", "name": "Renewal Due", "color": "grayLight2"}, {"id": "selDLwGzlF9paCoxS", "name": "Needs Attention", "color": "blueLight1"}]}` |
| 42 | `Unit Health` | `multilineText` | yes | `fld6NG7Sm8aMOPcRi` | `unit_health` |  |
| 43 | `Unit Name` | `multilineText` | yes | `fldm4wCWKksGvKydR` | `unit_name` |  |
| 44 | `Units` | `multipleRecordLinks` | yes | `fldzeBq5yNctlsh61` | `units` | `{"isReversed": false, "linkedTableId": "tbl5Zy4CInxBg4T2V", "inverseLinkFieldId": "fldblAdhCits9EU5Q", "prefersSingleRecordLink": false}` |
| 45 | `Unit Status` | `singleSelect` | yes | `fldSs9y6zlusvHH6O` | `unit_status` | `{"choices": [{"id": "selN1YBxcvR6BatsN", "name": "", "color": "blueLight2"}, {"id": "selvMjcY1fLhCvLNs", "name": "Vacant", "color": "cyanLight2"}, {"id": "selFx3O63KwoNpLuw", "name": "Occupied", "color": "tealLight2"}, {"id": "selF6OE6VuKVeGCHi", "name": "Maintenance", "color": "greenLight2"}, {"id": "selog6RgEBqKcf4vT", "name": "Turnover", "color": "yellowLight2"}]}` |
| 46 | `Unit Status Detail` | `multilineText` | yes | `flduJMFbWiMsNWPyY` | `unit_status_detail` |  |
| 47 | `Unit Type` | `singleSelect` | yes | `fldhSd6Z5SNKnWyUj` | `unit_type` | `{"choices": [{"id": "sel6RNN80ykTZ5PEI", "name": "", "color": "blueLight2"}, {"id": "selgiomWJ9mgppSYX", "name": "Studio", "color": "cyanLight2"}, {"id": "seljcsQL8B9N7ty0R", "name": "1 Bedroom", "color": "tealLight2"}, {"id": "selE0K86wAWSBt614", "name": "2 Bedroom", "color": "greenLight2"}, {"id": "selix7MBpZHnLIM9x", "name": "3 Bedroom", "color": "yellowLight2"}, {"id": "selIYwAOZEbfti3BR", "name": "Other", "color": "orangeLight2"}]}` |
| 48 | `Vacant Since` | `date` | yes | `fldgVpYQaxF39VzNd` | `vacant_since` | `{"dateFormat": {"name": "iso", "format": "YYYY-MM-DD"}}` |
| 49 | `View Agentic Fields` | `checkbox` | yes | `fld4YPMBvTLBz9gH3` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 50 | `View Count Fields` | `checkbox` | yes | `fld46jNRhQCgWSDro` | `view_count_fields` | `{"icon": "check", "color": "greenBright"}` |
| 51 | `View Date Fields` | `checkbox` | yes | `fldapUyRDdHqq2IxM` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 52 | `View Formula Fields` | `checkbox` | yes | `fldqMgA4IDadchfDz` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 53 | `View ID Fields` | `checkbox` | yes | `fld6Yev99p4qyzWol` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 54 | `View Info Fields` | `checkbox` | yes | `fldfN2c8giV9J3OUE` | `view_info_fields` | `{"icon": "check", "color": "greenBright"}` |
| 55 | `View KPI Fields` | `checkbox` | yes | `fldoO8oNXHdqhwewi` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 56 | `View Linked Fields` | `checkbox` | yes | `fldoa0OyLJgBh4Imt` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |
| 57 | `View Standard Fields` | `checkbox` | yes | `fldn6Vm5kbsTFs9ca` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |

