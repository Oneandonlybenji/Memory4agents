# Live Projects Airtable Field Catalog

Generated: 2026-04-27T19:44:07Z

Source: local Docker Postgres container `wa-aas-postgres`, database `wa_aas_db`, tables `personal_airtable.base_tables` and `personal_airtable.base_fields`.

Scope: project/task Airtable metadata currently loaded into local Postgres.

## Tasks (`tblbCGiyJ6WBJZj8n`)

- Slug: `tasks`
- Postgres table: `tasks`
- Primary field ID: `fldc0PU1dpipWUEtP`
- Fields: 69
- Records: 39

| # | Field | Airtable Type | PG Column | PG Type | Field ID | Slug | Options |
|---:|---|---|---|---|---|---|---|
| 1 | `Task ID` | `multilineText` | `task_id` | `text` | `fldc0PU1dpipWUEtP` | `task_id` |  |
| 2 | `Clients` | `singleSelect` | `clients` | `text` | `fldF66vN6dawewGGq` | `clients` | `{"choices": [{"id": "selwM1CxvmAzHKYwD", "name": "\"Personal  \"", "color": "blueLight2"}]}` |
| 3 | `Task Status` | `singleSelect` | `task_status` | `text` | `fldXnMDUnM5aZNIcp` | `task_status` | `{"choices": [{"id": "selVQ70v4YJpbgWvp", "name": "Personal - In Queue", "color": "blueLight2"}]}` |
| 4 | `Task Type` | `singleSelect` | `task_type` | `text` | `fldO18eorRvG2ziZ1` | `task_type` | `{"choices": [{"id": "selV8TU79ZTjkAS70", "name": "Personal ", "color": "blueLight2"}]}` |
| 5 | `FREQ` | `singleSelect` | `freq` | `text` | `fldfPodLv7lk070rF` | `freq` | `{"choices": [{"id": "selQIfN3B8wJpNAA2", "name": "One Time ", "color": "blueLight2"}, {"id": "sel0v9Nn8wsC7tdNj", "name": "𝙌𝙪𝙖𝙧𝙩𝙚𝙧𝙡𝙮", "color": "cyanLight2"}, {"id": "selEA9SSxSVmKRxjZ", "name": "𝙒𝙚𝙚𝙠𝙡𝙮", "color": "tealLight2"}, {"id": "seltVm3QY3dnMxquE", "name": "𝙈𝙤𝙣𝙩𝙝𝙡𝙮", "color": "greenLight2"}, {"id": "sel2NoamPKNiRcPwM", "name": "𝘿𝙖𝙞𝙡𝙮 ", "color": "yellowLight2"}]}` |
| 6 | `Importance` | `multilineText` | `importance` | `text` | `fldkG2skepA1sRZ8i` | `importance` |  |
| 7 | `Urgency` | `multilineText` | `urgency` | `text` | `fldKlxTK6PaPsR9k1` | `urgency` |  |
| 8 | `Dfficulty ` | `multilineText` | `dfficulty` | `text` | `fldWTCLIX7xGhV3r4` | `dfficulty` |  |
| 9 | `Task Value ` | `multilineText` | `task_value` | `text` | `fldEV6tD21vq6VidU` | `task_value` |  |
| 10 | `Task Cost` | `singleSelect` | `task_cost` | `text` | `fldgqzH3ielI3kr6m` | `task_cost` | `{"choices": [{"id": "selT2gbwChfX46e1N", "name": "$0.00", "color": "blueLight2"}, {"id": "selngK50cMzbIVhMx", "name": "", "color": "cyanLight2"}]}` |
| 11 | `Estimated Time to Complete` | `multilineText` | `estimated_time_to_complete` | `text` | `fldf44ElyYLBRPxHK` | `estimated_time_to_complete` |  |
| 12 | `Assigned Too` | `singleSelect` | `assigned_too` | `text` | `fld9zYwnFa1LdzVFo` | `assigned_too` | `{"choices": [{"id": "selQI7q48N70PR0XP", "name": "\"Benji  \"", "color": "blueLight2"}]}` |
| 13 | `SOP` | `singleSelect` | `sop` | `text` | `fldioQd5ikiXQcl1n` | `sop` | `{"choices": [{"id": "selyKq3cTy0j6jPVx", "name": "Filtering", "color": "blueLight2"}, {"id": "sel8RoXQ6281ortJw", "name": "", "color": "cyanLight2"}]}` |
| 14 | `Script` | `multilineText` | `script` | `text` | `fldFqtl3FZXNika1k` | `script` |  |
| 15 | `Recording Explaining Tasks` | `multilineText` | `recording_explaining_tasks` | `text` | `fldcwqU3b3lU9uWBk` | `recording_explaining_tasks` |  |
| 16 | `Link to SOP` | `multilineText` | `link_to_sop` | `text` | `fld5vvqKfnUbKLClb` | `link_to_sop` |  |
| 17 | `Inital Recording Date` | `multilineText` | `inital_recording_date` | `text` | `fldNezp1Zso0xQ3MO` | `inital_recording_date` |  |
| 18 | `Doc Creation Dates` | `multilineText` | `doc_creation_dates` | `text` | `fldqKpMosOWkoWb9s` | `doc_creation_dates` |  |
| 19 | `Approved Date` | `multilineText` | `approved_date` | `text` | `fldZ6bMYvSzkghf8s` | `approved_date` |  |
| 20 | `Scripting Dates` | `multilineText` | `scripting_dates` | `text` | `fldIYlsSeK1O2yXog` | `scripting_dates` |  |
| 21 | `Video Creation Dates` | `multilineText` | `video_creation_dates` | `text` | `fldUUzPF4sPPDeNP8` | `video_creation_dates` |  |
| 22 | `Edit Started Dates` | `multilineText` | `edit_started_dates` | `text` | `fldCsNxTsO1zq0GxO` | `edit_started_dates` |  |
| 23 | `Edit Completed Date` | `multilineText` | `edit_completed_date` | `text` | `fldwTPvSFhOpZoxoO` | `edit_completed_date` |  |
| 24 | `Personals` | `singleSelect` | `personals` | `text` | `fld7gkJUTEhvxijTp` | `personals` | `{"choices": [{"id": "seloOavRPu91ninSv", "name": "Goals", "color": "blueLight2"}, {"id": "selEKXsafDYuO0BNI", "name": "Travel ", "color": "cyanLight2"}, {"id": "selAewtpFdoEqCIEU", "name": "Outsource", "color": "tealLight2"}, {"id": "selsYArbPkVEfVWng", "name": "House ", "color": "greenLight2"}, {"id": "selP3OC2gf1vXcCm7", "name": "Finance", "color": "yellowLight2"}, {"id": "sel1d98gN1HMpSVcF", "name": "Clothing ", "color": "orangeLight2"}, {"id": "sel2tw6v2vH2g6ADE", "name": "Healthcare ", "color": "redLight2"}, {"id": "selsx1UHRJDyIMhFk", "name": "Food", "color": "pinkLight2"}, {"id": "selH1ZRv3aqAVkHz0", "name": "", "color": "purpleLight2"}]}` |
| 25 | `Notes` | `multilineText` | `notes` | `text` | `fldIQncv1upARDnAy` | `notes` |  |
| 26 | `Relevent Info` | `multilineText` | `relevent_info` | `text` | `fld4V1rlQWTUUwURE` | `relevent_info` |  |
| 27 | `Automation Value` | `multilineText` | `automation_value` | `text` | `fldyqIIKbGgJubYo7` | `automation_value` |  |
| 28 | `Automation Type.` | `multilineText` | `automation_type` | `text` | `fldPKkcQhjPWEPVXs` | `automation_type` |  |
| 29 | `Automation Status` | `multilineText` | `automation_status` | `text` | `fldOx9q2pGT7dmDR3` | `automation_status` |  |
| 30 | `Projects` | `multilineText` | `projects` | `text` | `fldk41x3GcDwQiOBF` | `projects` |  |
| 31 | `Niche` | `multilineText` | `niche` | `text` | `fld8VvjavOMhGPXxr` | `niche` |  |
| 32 | `Brands` | `multilineText` | `brands` | `text` | `fldaz5nw1bOSvkmGe` | `brands` |  |
| 33 | `Software` | `multilineText` | `software` | `text` | `fldTMivwXEUmUrSFg` | `software` |  |
| 34 | `Accounts` | `multilineText` | `accounts` | `text` | `fldWpdt18hv1h2iXR` | `accounts` |  |
| 35 | `Locations` | `multilineText` | `locations` | `text` | `fld3tuRhRTdkmYNd7` | `locations` |  |
| 36 | `Targets` | `multilineText` | `targets` | `text` | `fldABzgmeZunyZTG0` | `targets` |  |
| 37 | `Offer` | `multilineText` | `offer` | `text` | `fldbjKt32rNUzyFqu` | `offer` |  |
| 38 | `Channels` | `multilineText` | `channels` | `text` | `fldR7wBVLmaGbcUgs` | `channels` |  |
| 39 | `Campaigns` | `multilineText` | `campaigns` | `text` | `fldksPwseayFFz5ph` | `campaigns` |  |
| 40 | `Targeting` | `multilineText` | `targeting` | `text` | `fldlVRaBQAfQJaq4v` | `targeting` |  |
| 41 | `Creatives` | `multilineText` | `creatives` | `text` | `flddj0YOrVki7Xe6K` | `creatives` |  |
| 42 | `Concepts` | `multilineText` | `concepts` | `text` | `fldQQxFzqLZO1CmgT` | `concepts` |  |
| 43 | `Assets` | `multilineText` | `assets` | `text` | `fldDGTa22scnrveIM` | `assets` |  |
| 44 | `Swipe File` | `multilineText` | `swipe_file` | `text` | `fld8GmfnOCdcCEQNV` | `swipe_file` |  |
| 45 | `Events` | `multilineText` | `events` | `text` | `fld8QRVFDgUSGQBre` | `events` |  |
| 46 | `Optimizations` | `multilineText` | `optimizations` | `text` | `fldwjKwA2Juz7zWhX` | `optimizations` |  |
| 47 | `Reporting` | `multilineText` | `reporting` | `text` | `fldHRSwE5lghxa3m6` | `reporting` |  |
| 48 | `Assgining Due - Team` | `multilineText` | `assgining_due_team` | `text` | `fldAibqkanvw1FKzE` | `assgining_due_team` |  |
| 49 | `Due Date` | `dateTime` | `due_date` | `timestamptz` | `fldEnv9T9ZPrbMNy5` | `due_date` | `{"timeZone": "client", "dateFormat": {"name": "us", "format": "M/D/YYYY"}, "timeFormat": {"name": "12hour", "format": "h:mma"}}` |
| 50 | `Products` | `multilineText` | `products` | `text` | `fldc317wgdyr7p11y` | `products` |  |
| 51 | `Payment Processors` | `multilineText` | `payment_processors` | `text` | `fldVAgqmKwTVCgtcf` | `payment_processors` |  |
| 52 | `Complete` | `multilineText` | `complete` | `text` | `fldu0dlZnVJdSoGhI` | `complete` |  |
| 53 | `In Progress - Team` | `multilineText` | `in_progress_team` | `text` | `fldXqeebUJ1B5VaHz` | `in_progress_team` |  |
| 54 | `Filtered Date` | `multilineText` | `filtered_date` | `text` | `fldYnxFXqA86AcY0s` | `filtered_date` |  |
| 55 | `In Review` | `multilineText` | `in_review` | `text` | `fldCT9OGXIJWId44s` | `in_review` |  |
| 56 | `In Queue - Team` | `multilineText` | `in_queue_team` | `text` | `fldEiCQHxi8sXTDvA` | `in_queue_team` |  |
| 57 | `In Progress - Strat` | `multilineText` | `in_progress_strat` | `text` | `fldmkNZoDPTYchGQb` | `in_progress_strat` |  |
| 58 | `In Queue - Strat` | `multilineText` | `in_queue_strat` | `text` | `fldNOHJ0b5b5RFI6i` | `in_queue_strat` |  |
| 59 | `Assigning Due - Strat` | `multilineText` | `assigning_due_strat` | `text` | `fldbL2jNkHmdea8wS` | `assigning_due_strat` |  |
| 60 | `Acutal Time Log` | `multilineText` | `acutal_time_log` | `text` | `fldVqNKHi7pEvm7ZN` | `acutal_time_log` |  |
| 61 | `Workflow Status ` | `multilineText` | `workflow_status` | `text` | `fldxcZSmCRl97wm8E` | `workflow_status` |  |
| 62 | `Department` | `multilineText` | `department` | `text` | `fldRirVEC5eZsqSjC` | `department` |  |
| 63 | `View Standard Fields` | `checkbox` | `view_standard_fields` | `boolean` | `fldflf4wftmhkDjdY` | `view_standard_fields` | `{"icon": "check", "color": "greenBright"}` |
| 64 | `View Date Fields` | `checkbox` | `view_date_fields` | `boolean` | `fldSnuLZpUDBHTXhL` | `view_date_fields` | `{"icon": "check", "color": "greenBright"}` |
| 65 | `View KPI Fields` | `checkbox` | `view_kpi_fields` | `boolean` | `fldrGAOdTYPq4xnSf` | `view_kpi_fields` | `{"icon": "check", "color": "greenBright"}` |
| 66 | `View Formula Fields` | `checkbox` | `view_formula_fields` | `boolean` | `fldGtemHCpBEISy29` | `view_formula_fields` | `{"icon": "check", "color": "greenBright"}` |
| 67 | `View Agentic Fields` | `checkbox` | `view_agentic_fields` | `boolean` | `fldrbNeW6vuspFSMS` | `view_agentic_fields` | `{"icon": "check", "color": "greenBright"}` |
| 68 | `View ID Fields` | `checkbox` | `view_id_fields` | `boolean` | `fldFiRZOiegaiFGS6` | `view_id_fields` | `{"icon": "check", "color": "greenBright"}` |
| 69 | `View Linked Fields` | `checkbox` | `view_linked_fields` | `boolean` | `fldHdUyBSOFd0BTHn` | `view_linked_fields` | `{"icon": "check", "color": "greenBright"}` |

