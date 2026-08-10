# Live CRM Postgres Table Catalog

Generated: 2026-04-27T19:37:08Z

Source: local Docker Postgres container `wa-aas-postgres`, database `wa_aas_db`.

Scope: CRM-related Postgres tables from `public` whose names start with `crm_`, plus the `crm_airtable` metadata schema.

## crm_airtable.base_fields

- Columns: 8

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `table_id` | `text` | no |  |
| 2 | `field_id` | `text` | no |  |
| 3 | `field_name` | `text` | no |  |
| 4 | `field_name_slug` | `text` | no |  |
| 5 | `field_type` | `text` | no |  |
| 6 | `included_in_schema` | `boolean` | no |  |
| 7 | `options` | `jsonb` | yes |  |
| 8 | `created_at` | `timestamp with time zone` | no | `now()` |

## crm_airtable.base_tables

- Columns: 7

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `table_id` | `text` | no |  |
| 2 | `table_name` | `text` | no |  |
| 3 | `table_name_slug` | `text` | no |  |
| 4 | `primary_field_id` | `text` | yes |  |
| 5 | `total_field_count` | `integer` | no |  |
| 6 | `included_field_count` | `integer` | no |  |
| 7 | `created_at` | `timestamp with time zone` | no | `now()` |

## crm_airtable.crm_agreements

- Columns: 42

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tbl0I6eIf7LCuKwv5'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `deal_name` | `text` | yes |  |
| 13 | `doc_type` | `text` | yes |  |
| 14 | `status` | `text` | yes |  |
| 15 | `link` | `text` | yes |  |
| 16 | `onboarding_doc` | `text` | yes |  |
| 17 | `partnership_agreement` | `text` | yes |  |
| 18 | `service_agreement` | `text` | yes |  |
| 19 | `termination_clause` | `text` | yes |  |
| 20 | `jurisdiction` | `text` | yes |  |
| 21 | `amendments` | `text` | yes |  |
| 22 | `folder` | `text` | yes |  |
| 23 | `send_date` | `timestamp with time zone` | yes |  |
| 24 | `revision_date` | `timestamp with time zone` | yes |  |
| 25 | `expiry_date` | `timestamp with time zone` | yes |  |
| 26 | `date_signed` | `timestamp with time zone` | yes |  |
| 27 | `approval_date` | `timestamp with time zone` | yes |  |
| 28 | `onboarding_date` | `timestamp with time zone` | yes |  |
| 29 | `brands` | `text` | yes |  |
| 30 | `directory` | `text` | yes |  |
| 31 | `projects` | `text` | yes |  |
| 32 | `software` | `text` | yes |  |
| 33 | `job_description` | `text` | yes |  |
| 34 | `job_offer` | `text` | yes |  |
| 35 | `sop` | `text` | yes |  |
| 36 | `offer` | `text` | yes |  |
| 37 | `assets` | `text` | yes |  |
| 38 | `product` | `text` | yes |  |
| 39 | `payment_links` | `text` | yes |  |
| 40 | `invocies_estimates` | `text` | yes |  |
| 41 | `services` | `text` | yes |  |
| 42 | `communication_log` | `text` | yes |  |

## crm_airtable.crm_channels_merge_with_sources

- Columns: 16

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tbltjH9XKmUVQnFDF'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `name` | `text` | yes |  |
| 13 | `channel_type` | `text` | yes |  |
| 14 | `status` | `text` | yes |  |
| 15 | `metrics` | `text` | yes |  |
| 16 | `description` | `text` | yes |  |

## crm_airtable.crm_companies

- Columns: 72

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tblaZuF5FvQa5V0l6'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `name` | `text` | yes |  |
| 13 | `attachments` | `jsonb` | yes |  |
| 14 | `company_debrief` | `text` | yes |  |
| 15 | `firm_type` | `text` | yes |  |
| 16 | `leads_crm` | `text` | yes |  |
| 17 | `meetings` | `text` | yes |  |
| 18 | `payment_links` | `text` | yes |  |
| 19 | `invocies_estimates` | `text` | yes |  |
| 20 | `about_the_company` | `text` | yes |  |
| 21 | `company_stage` | `text` | yes |  |
| 22 | `niche` | `text` | yes |  |
| 23 | `employee_count` | `text` | yes |  |
| 24 | `linkdin_followers` | `numeric` | yes |  |
| 25 | `overview` | `text` | yes |  |
| 26 | `website` | `text` | yes |  |
| 27 | `verified_page` | `timestamp with time zone` | yes |  |
| 28 | `founded` | `numeric` | yes |  |
| 29 | `hq` | `text` | yes |  |
| 30 | `specialties` | `text` | yes |  |
| 31 | `specialties_2` | `text` | yes |  |
| 32 | `past_12_months_revenue` | `text` | yes |  |
| 33 | `goal_12_month_revenue` | `text` | yes |  |
| 34 | `income_streams` | `text` | yes |  |
| 35 | `pricing_packaging` | `text` | yes |  |
| 36 | `deliverables_for_packages` | `text` | yes |  |
| 37 | `tech_stack` | `text` | yes |  |
| 38 | `team_members` | `text` | yes |  |
| 39 | `roles` | `text` | yes |  |
| 40 | `responsibilities` | `text` | yes |  |
| 41 | `compensation` | `text` | yes |  |
| 42 | `team_structure` | `text` | yes |  |
| 43 | `how_many_deliverables_units` | `text` | yes |  |
| 44 | `current_team_capacity_for_deliverables` | `text` | yes |  |
| 45 | `demand_debrief` | `text` | yes |  |
| 46 | `where_have_you_gotten_clients_before` | `text` | yes |  |
| 47 | `what_was_the_sales_process_like` | `text` | yes |  |
| 48 | `how_many_outbound_messages_are_you_doing_per_week` | `text` | yes |  |
| 49 | `how_many_clicks_are_you_getting_per_week` | `text` | yes |  |
| 50 | `what_call_to_actions_are_you_using_in_your_messaging` | `text` | yes |  |
| 51 | `what_calendars_are_you_using_in_your_backend` | `text` | yes |  |
| 52 | `how_many_booked_calls_are_you_getting_per_week` | `text` | yes |  |
| 53 | `how_many_deals_are_closing_per_week` | `text` | yes |  |
| 54 | `what_exists_in_your_onboarding_process_to_reduce_churn` | `text` | yes |  |
| 55 | `what_types_of_things_to_automate_the_messaging_to_move_clients_` | `text` | yes |  |
| 56 | `do_you_have_scripts_reporting_key_players_for_your_internal_sal` | `text` | yes |  |
| 57 | `do_you_have_to_record_processes_key_players_you_are_looking_for` | `text` | yes |  |
| 58 | `site` | `text` | yes |  |
| 59 | `site_url` | `text` | yes |  |
| 60 | `services` | `text` | yes |  |
| 61 | `notes` | `text` | yes |  |
| 62 | `year_founded` | `text` | yes |  |
| 63 | `area_of_investment` | `text` | yes |  |
| 64 | `assets_under_management` | `text` | yes |  |
| 65 | `client_minimum` | `text` | yes |  |
| 66 | `investment_region` | `text` | yes |  |
| 67 | `website_s` | `text` | yes |  |
| 68 | `full_address` | `text` | yes |  |
| 69 | `communication_log` | `text` | yes |  |
| 70 | `days_since_last_touch` | `text` | yes |  |
| 71 | `company_health` | `text` | yes |  |
| 72 | `record_url` | `text` | yes |  |

## crm_airtable.crm_contacts

- Columns: 147

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tbl0bFF7QTB67HxAu'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `contact_id` | `text` | yes |  |
| 13 | `contact_assigned_to` | `text` | yes |  |
| 14 | `owner` | `jsonb` | yes |  |
| 15 | `display_name` | `text` | yes |  |
| 16 | `stale_flag` | `text` | yes |  |
| 17 | `contact_health` | `text` | yes |  |
| 18 | `days_until_next_task` | `text` | yes |  |
| 19 | `days_since_last_touch` | `text` | yes |  |
| 20 | `next_action_text` | `text` | yes |  |
| 21 | `lead_score_band` | `text` | yes |  |
| 22 | `date_of_birth` | `text` | yes |  |
| 23 | `lead_score` | `numeric` | yes |  |
| 24 | `invocies_estimates` | `text` | yes |  |
| 25 | `payment_links` | `text` | yes |  |
| 26 | `meetings` | `text` | yes |  |
| 27 | `tagss` | `_text` | yes |  |
| 28 | `agreement_signature` | `text` | yes |  |
| 29 | `show_status_fields` | `boolean` | yes |  |
| 30 | `first_name` | `text` | yes |  |
| 31 | `last_name` | `text` | yes |  |
| 32 | `contact_type` | `text` | yes |  |
| 33 | `contact_types` | `text` | yes |  |
| 34 | `outreach_stage` | `text` | yes |  |
| 35 | `enrichment_status` | `text` | yes |  |
| 36 | `do_not_contact` | `boolean` | yes |  |
| 37 | `sales_stage` | `text` | yes |  |
| 38 | `lifecycle_status` | `text` | yes |  |
| 39 | `timezone` | `text` | yes |  |
| 40 | `country` | `text` | yes |  |
| 41 | `application` | `text` | yes |  |
| 42 | `street_address` | `text` | yes |  |
| 43 | `city` | `text` | yes |  |
| 44 | `state` | `text` | yes |  |
| 45 | `postal_code` | `text` | yes |  |
| 46 | `position` | `text` | yes |  |
| 47 | `show_accounts_fields` | `boolean` | yes |  |
| 48 | `preferred_contact_method` | `text` | yes |  |
| 49 | `created_accounts_on_channels` | `_text` | yes |  |
| 50 | `active_accounts_on_channels` | `_text` | yes |  |
| 51 | `posting_accounts_on_channels` | `_text` | yes |  |
| 52 | `connected_accounts_on_channels` | `_text` | yes |  |
| 53 | `linkdin_sales_nav` | `text` | yes |  |
| 54 | `location_for_enrichment` | `text` | yes |  |
| 55 | `ai_internet_search` | `text` | yes |  |
| 56 | `intellius_report` | `text` | yes |  |
| 57 | `all_email_adresses` | `text` | yes |  |
| 58 | `all_phone_numbers` | `text` | yes |  |
| 59 | `main_phone` | `text` | yes |  |
| 60 | `phone` | `text` | yes |  |
| 61 | `email` | `text` | yes |  |
| 62 | `x` | `text` | yes |  |
| 63 | `x_dms_open` | `text` | yes |  |
| 64 | `linkedin` | `text` | yes |  |
| 65 | `facebook` | `text` | yes |  |
| 66 | `whatsapp` | `text` | yes |  |
| 67 | `reddit` | `text` | yes |  |
| 68 | `telegram` | `text` | yes |  |
| 69 | `instagram` | `text` | yes |  |
| 70 | `tik_tok` | `text` | yes |  |
| 71 | `youtube` | `text` | yes |  |
| 72 | `website` | `text` | yes |  |
| 73 | `show_chat_fields` | `boolean` | yes |  |
| 74 | `primary_channel` | `text` | yes |  |
| 75 | `outreach_attempts` | `numeric` | yes |  |
| 76 | `delegation_date_time` | `timestamp with time zone` | yes |  |
| 77 | `first_oureach_time` | `timestamp with time zone` | yes |  |
| 78 | `speed_to_lead` | `text` | yes |  |
| 79 | `final_speed_to_lead` | `text` | yes |  |
| 80 | `communication_channel` | `_text` | yes |  |
| 81 | `speed_to_lead_range` | `text` | yes |  |
| 82 | `ghl_contact_link` | `text` | yes |  |
| 83 | `x_chat_link` | `text` | yes |  |
| 84 | `linkedin_chat_link` | `text` | yes |  |
| 85 | `whatsapp_chat_link` | `text` | yes |  |
| 86 | `telegram_chat_link` | `text` | yes |  |
| 87 | `instagram_chat_link` | `text` | yes |  |
| 88 | `messenger_chat_link` | `text` | yes |  |
| 89 | `tik_tok_chat_link` | `text` | yes |  |
| 90 | `reddit_chat_link` | `text` | yes |  |
| 91 | `show_lead_fields` | `boolean` | yes |  |
| 92 | `tags` | `text` | yes |  |
| 93 | `applicaiton_link` | `text` | yes |  |
| 94 | `hidden_bot_field` | `text` | yes |  |
| 95 | `question_1` | `text` | yes |  |
| 96 | `question_2` | `text` | yes |  |
| 97 | `question_3` | `text` | yes |  |
| 98 | `question_4` | `text` | yes |  |
| 99 | `question_5` | `text` | yes |  |
| 100 | `question_6` | `text` | yes |  |
| 101 | `question_7` | `text` | yes |  |
| 102 | `question_8` | `text` | yes |  |
| 103 | `qualfied_status` | `text` | yes |  |
| 104 | `average_electric_bill` | `text` | yes |  |
| 105 | `how_is_your_credit_score` | `text` | yes |  |
| 106 | `do_you_own_your_home_trailers_mobile_homes_are_not_eligible_at_` | `text` | yes |  |
| 107 | `show_tracking_fields` | `boolean` | yes |  |
| 108 | `refferer` | `text` | yes |  |
| 109 | `campagins` | `text` | yes |  |
| 110 | `traffic_type` | `text` | yes |  |
| 111 | `timestamp` | `text` | yes |  |
| 112 | `lead_source` | `text` | yes |  |
| 113 | `conversion_type` | `text` | yes |  |
| 114 | `conversion_date` | `timestamp with time zone` | yes |  |
| 115 | `created` | `timestamp with time zone` | yes |  |
| 116 | `last_modified` | `timestamp with time zone` | yes |  |
| 117 | `first_touch_date` | `timestamp with time zone` | yes |  |
| 118 | `application_date` | `timestamp with time zone` | yes |  |
| 119 | `traige_date` | `timestamp with time zone` | yes |  |
| 120 | `reply_date` | `timestamp with time zone` | yes |  |
| 121 | `consult_date` | `timestamp with time zone` | yes |  |
| 122 | `agreement_sent` | `timestamp with time zone` | yes |  |
| 123 | `agreement_signed` | `timestamp with time zone` | yes |  |
| 124 | `last_purchase_date` | `timestamp with time zone` | yes |  |
| 125 | `invocie_paid_date` | `timestamp with time zone` | yes |  |
| 126 | `cancel_notice` | `timestamp with time zone` | yes |  |
| 127 | `cancellation_date` | `timestamp with time zone` | yes |  |
| 128 | `first_touch_url` | `text` | yes |  |
| 129 | `contact_source` | `text` | yes |  |
| 130 | `utm_source` | `text` | yes |  |
| 131 | `utm_campaign` | `text` | yes |  |
| 132 | `utm_medium` | `text` | yes |  |
| 133 | `utm_term` | `text` | yes |  |
| 134 | `utm_content` | `text` | yes |  |
| 135 | `at_contact_id` | `numeric` | yes |  |
| 136 | `gclid` | `text` | yes |  |
| 137 | `session_id` | `text` | yes |  |
| 138 | `ghl_id` | `text` | yes |  |
| 139 | `fbclid` | `text` | yes |  |
| 140 | `funnel_id` | `text` | yes |  |
| 141 | `landing_page` | `text` | yes |  |
| 142 | `lead_id` | `text` | yes |  |
| 143 | `step_id` | `text` | yes |  |
| 144 | `communication_log` | `text` | yes |  |
| 145 | `attributes_json` | `text` | yes |  |
| 146 | `journey_stage` | `text` | yes |  |
| 147 | `role` | `text` | yes |  |

## crm_airtable.crm_jobs_merge_with_posts

- Columns: 33

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tblNBHyJMfPdFWbUT'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `name` | `text` | yes |  |
| 13 | `job_type` | `text` | yes |  |
| 14 | `job_status` | `text` | yes |  |
| 15 | `job_title` | `text` | yes |  |
| 16 | `link` | `text` | yes |  |
| 17 | `open_to_remote` | `text` | yes |  |
| 18 | `full_time_part_time` | `text` | yes |  |
| 19 | `salary_range` | `text` | yes |  |
| 20 | `post_date` | `timestamp with time zone` | yes |  |
| 21 | `about_the_job` | `text` | yes |  |
| 22 | `location` | `_text` | yes |  |
| 23 | `content` | `text` | yes |  |
| 24 | `group_post_attachment` | `jsonb` | yes |  |
| 25 | `post_gather_date` | `timestamp with time zone` | yes |  |
| 26 | `content_create_date` | `timestamp with time zone` | yes |  |
| 27 | `schedule_post_date` | `timestamp with time zone` | yes |  |
| 28 | `posted_date` | `timestamp with time zone` | yes |  |
| 29 | `reporting_date` | `timestamp with time zone` | yes |  |
| 30 | `list_status` | `text` | yes |  |
| 31 | `link_to_messaging` | `text` | yes |  |
| 32 | `post_type` | `text` | yes |  |
| 33 | `published_at` | `timestamp with time zone` | yes |  |

## crm_airtable.crm_locations

- Columns: 62

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tblxhqyQs21WSD7Gr'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `locations_name` | `text` | yes |  |
| 13 | `property_status` | `text` | yes |  |
| 14 | `property_type` | `text` | yes |  |
| 15 | `enhanced_status` | `text` | yes |  |
| 16 | `location_type` | `text` | yes |  |
| 17 | `location_label` | `text` | yes |  |
| 18 | `occupancy` | `numeric` | yes |  |
| 19 | `status` | `text` | yes |  |
| 20 | `docs` | `text` | yes |  |
| 21 | `ghl_account` | `text` | yes |  |
| 22 | `my_staff_user_set` | `text` | yes |  |
| 23 | `ghl_account_name` | `text` | yes |  |
| 24 | `ghl_link` | `text` | yes |  |
| 25 | `api_key` | `text` | yes |  |
| 26 | `active_ghl_yes_no` | `text` | yes |  |
| 27 | `complient` | `text` | yes |  |
| 28 | `txt_vendor` | `text` | yes |  |
| 29 | `location_phone` | `text` | yes |  |
| 30 | `location_email` | `text` | yes |  |
| 31 | `location_health` | `text` | yes |  |
| 32 | `forwarding_to` | `text` | yes |  |
| 33 | `location_full_address` | `text` | yes |  |
| 34 | `ghl_sub_account_cleaned` | `text` | yes |  |
| 35 | `updated_pipelines` | `text` | yes |  |
| 36 | `custom_fields_imported` | `text` | yes |  |
| 37 | `tags_imported_yes_no` | `text` | yes |  |
| 38 | `pipelines_imported` | `text` | yes |  |
| 39 | `workflows_imported` | `text` | yes |  |
| 40 | `custom_values_updated_yes_no` | `text` | yes |  |
| 41 | `inital_snapshot_loaded` | `text` | yes |  |
| 42 | `location_code` | `text` | yes |  |
| 43 | `location_address` | `text` | yes |  |
| 44 | `location_city` | `text` | yes |  |
| 45 | `location_state` | `text` | yes |  |
| 46 | `location_zip_code` | `text` | yes |  |
| 47 | `location_id` | `text` | yes |  |
| 48 | `last_ghl_sub_account_cleaned_date` | `timestamp with time zone` | yes |  |
| 49 | `last_modified` | `timestamp with time zone` | yes |  |
| 50 | `created` | `timestamp with time zone` | yes |  |
| 51 | `account_start_date` | `timestamp with time zone` | yes |  |
| 52 | `snapshot_load_date` | `timestamp with time zone` | yes |  |
| 53 | `removed_date` | `timestamp with time zone` | yes |  |
| 54 | `onboarding_completed_date` | `timestamp with time zone` | yes |  |
| 55 | `deactivation_date` | `timestamp with time zone` | yes |  |
| 56 | `onboarding_start_date` | `timestamp with time zone` | yes |  |
| 57 | `acquisition_date` | `timestamp with time zone` | yes |  |
| 58 | `last_activity_date` | `timestamp with time zone` | yes |  |
| 59 | `city` | `text` | yes |  |
| 60 | `state_province` | `text` | yes |  |
| 61 | `population` | `numeric` | yes |  |
| 62 | `country` | `text` | yes |  |

## crm_airtable.crm_niche

- Columns: 26

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tblMyYb6oCNyTHUA8'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `name` | `text` | yes |  |
| 13 | `niche_status` | `text` | yes |  |
| 14 | `created_date` | `timestamp with time zone` | yes |  |
| 15 | `last_modified_date` | `timestamp with time zone` | yes |  |
| 16 | `status_updated_date` | `timestamp with time zone` | yes |  |
| 17 | `revenue` | `numeric` | yes |  |
| 18 | `spend` | `numeric` | yes |  |
| 19 | `cogs` | `numeric` | yes |  |
| 20 | `cpa` | `numeric` | yes |  |
| 21 | `acv` | `numeric` | yes |  |
| 22 | `cost_per_lead` | `numeric` | yes |  |
| 23 | `cost_per_appointment` | `numeric` | yes |  |
| 24 | `cost_per_offer_accepeted` | `numeric` | yes |  |
| 25 | `cost_per_closed_deal` | `numeric` | yes |  |
| 26 | `cash_conversion_rate` | `numeric` | yes |  |

## crm_airtable.crm_offers

- Columns: 44

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tbl26TNPasX3BOSku'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `offer_name` | `text` | yes |  |
| 13 | `service_type` | `text` | yes |  |
| 14 | `service_payment_method` | `text` | yes |  |
| 15 | `performance_type` | `text` | yes |  |
| 16 | `details` | `text` | yes |  |
| 17 | `price` | `text` | yes |  |
| 18 | `comp_amount` | `text` | yes |  |
| 19 | `distro` | `text` | yes |  |
| 20 | `conversion` | `text` | yes |  |
| 21 | `delivery_type` | `text` | yes |  |
| 22 | `fullfilment` | `text` | yes |  |
| 23 | `delivery_approach` | `text` | yes |  |
| 24 | `support` | `_text` | yes |  |
| 25 | `offer_status` | `text` | yes |  |
| 26 | `owner_assignee` | `jsonb` | yes |  |
| 27 | `offer_url` | `text` | yes |  |
| 28 | `primary_outcome` | `text` | yes |  |
| 29 | `constraints_json` | `text` | yes |  |
| 30 | `template_stage` | `text` | yes |  |
| 31 | `expiration_date` | `timestamp with time zone` | yes |  |
| 32 | `created_date` | `timestamp with time zone` | yes |  |
| 33 | `last_modified_date` | `timestamp with time zone` | yes |  |
| 34 | `performance_metrics` | `text` | yes |  |
| 35 | `offer_performance_score_ai` | `numeric` | yes |  |
| 36 | `offer_kpi_1` | `numeric` | yes |  |
| 37 | `offer_kpi_2` | `numeric` | yes |  |
| 38 | `offer_kpi_3` | `numeric` | yes |  |
| 39 | `offer_status_ai_categorized` | `text` | yes |  |
| 40 | `brand_id` | `text` | yes |  |
| 41 | `offer_id` | `text` | yes |  |
| 42 | `channels` | `text` | yes |  |
| 43 | `linked_clients` | `text` | yes |  |
| 44 | `status` | `text` | yes |  |

## crm_airtable.crm_pipeline

- Columns: 35

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tblXIROJtXiTiVjuH'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `deal_name` | `text` | yes |  |
| 13 | `deal_type` | `text` | yes |  |
| 14 | `stage` | `text` | yes |  |
| 15 | `forecast_category` | `text` | yes |  |
| 16 | `primary_contact` | `text` | yes |  |
| 17 | `amount` | `numeric` | yes |  |
| 18 | `comapny_1` | `text` | yes |  |
| 19 | `comapny_2` | `text` | yes |  |
| 20 | `descion_maker_at_company_2` | `text` | yes |  |
| 21 | `gatekeeper_contact_at_company_2` | `text` | yes |  |
| 22 | `reffer_contact` | `text` | yes |  |
| 23 | `stage_entered_at` | `timestamp with time zone` | yes |  |
| 24 | `entered_pipeline_at` | `timestamp with time zone` | yes |  |
| 25 | `expected_close_date` | `timestamp with time zone` | yes |  |
| 26 | `sla_flag` | `text` | yes |  |
| 27 | `weighted_pipeline` | `text` | yes |  |
| 28 | `sla_days_allowed` | `text` | yes |  |
| 29 | `win_probability` | `numeric` | yes |  |
| 30 | `next_task_due` | `text` | yes |  |
| 31 | `stage_age_days` | `text` | yes |  |
| 32 | `deal_age_days` | `text` | yes |  |
| 33 | `deal_health` | `text` | yes |  |
| 34 | `next_task_overdue` | `text` | yes |  |
| 35 | `is_closed` | `text` | yes |  |

## crm_airtable.crm_properties

- Columns: 32

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tblanu4DcORiRZW0x'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `street_address` | `text` | yes |  |
| 13 | `property_type` | `text` | yes |  |
| 14 | `property_status` | `text` | yes |  |
| 15 | `location` | `text` | yes |  |
| 16 | `owner_account` | `text` | yes |  |
| 17 | `manager_company` | `text` | yes |  |
| 18 | `purchase_price` | `numeric` | yes |  |
| 19 | `acquisition_date` | `timestamp with time zone` | yes |  |
| 20 | `notes` | `text` | yes |  |
| 21 | `units` | `text` | yes |  |
| 22 | `occupied_units` | `text` | yes |  |
| 23 | `occupancy` | `text` | yes |  |
| 24 | `occupancy_label` | `text` | yes |  |
| 25 | `city` | `text` | yes |  |
| 26 | `state` | `text` | yes |  |
| 27 | `zip` | `text` | yes |  |
| 28 | `mail_street_address` | `text` | yes |  |
| 29 | `mail_city` | `text` | yes |  |
| 30 | `mail_state` | `text` | yes |  |
| 31 | `mail_zip` | `text` | yes |  |
| 32 | `mail_address_same` | `text` | yes |  |

## crm_airtable.crm_research

- Columns: 54

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tblrmutar6YFZXVsN'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `target_name` | `text` | yes |  |
| 13 | `events_from_niche` | `text` | yes |  |
| 14 | `enhanced_status` | `text` | yes |  |
| 15 | `target_type` | `text` | yes |  |
| 16 | `research_status` | `text` | yes |  |
| 17 | `notes` | `text` | yes |  |
| 18 | `swipe_file` | `text` | yes |  |
| 19 | `concepts` | `text` | yes |  |
| 20 | `products` | `text` | yes |  |
| 21 | `creative_to_link` | `text` | yes |  |
| 22 | `linked_creative_count` | `text` | yes |  |
| 23 | `collected_creative` | `text` | yes |  |
| 24 | `creative_to_production` | `text` | yes |  |
| 25 | `creative_performance` | `text` | yes |  |
| 26 | `account_link` | `text` | yes |  |
| 27 | `account_pull_date` | `timestamp with time zone` | yes |  |
| 28 | `ad_library_link` | `text` | yes |  |
| 29 | `results` | `numeric` | yes |  |
| 30 | `content_start_pulling` | `timestamp with time zone` | yes |  |
| 31 | `pull_finish_date` | `timestamp with time zone` | yes |  |
| 32 | `creative_launch` | `timestamp with time zone` | yes |  |
| 33 | `label` | `text` | yes |  |
| 34 | `role` | `text` | yes |  |
| 35 | `revenue` | `text` | yes |  |
| 36 | `industry` | `text` | yes |  |
| 37 | `background` | `text` | yes |  |
| 38 | `why_they_need` | `text` | yes |  |
| 39 | `goals_challenges` | `text` | yes |  |
| 40 | `problems` | `text` | yes |  |
| 41 | `services` | `text` | yes |  |
| 42 | `comp_clients` | `text` | yes |  |
| 43 | `comp_why` | `text` | yes |  |
| 44 | `passion` | `text` | yes |  |
| 45 | `profit` | `text` | yes |  |
| 46 | `pathways` | `text` | yes |  |
| 47 | `counter_surveillance_target` | `text` | yes |  |
| 48 | `compitor_research` | `text` | yes |  |
| 49 | `counter_surveillance` | `text` | yes |  |
| 50 | `research_start_date` | `timestamp with time zone` | yes |  |
| 51 | `research_last_modified` | `timestamp with time zone` | yes |  |
| 52 | `research_completion_date` | `timestamp with time zone` | yes |  |
| 53 | `reporting` | `text` | yes |  |
| 54 | `niche_2` | `text` | yes |  |

## crm_airtable.crm_sources

- Columns: 22

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tblpYZtm7B3nkjlua'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `source_name` | `text` | yes |  |
| 13 | `status` | `text` | yes |  |
| 14 | `source_action` | `text` | yes |  |
| 15 | `niche_status` | `text` | yes |  |
| 16 | `lead_source_type` | `text` | yes |  |
| 17 | `source_status` | `text` | yes |  |
| 18 | `status_detail` | `text` | yes |  |
| 19 | `link_to_source` | `text` | yes |  |
| 20 | `date_added` | `timestamp with time zone` | yes |  |
| 21 | `date_created` | `timestamp with time zone` | yes |  |
| 22 | `date_last_updated` | `timestamp with time zone` | yes |  |

## crm_airtable.crm_units

- Columns: 28

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `airtable_record_id` | `text` | no |  |
| 6 | `airtable_table_id` | `text` | no | `'tbl5Zy4CInxBg4T2V'::text` |
| 7 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `linked_record_ids_json` | `jsonb` | yes |  |
| 9 | `derived_fields_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 12 | `unit_name` | `text` | yes |  |
| 13 | `rent` | `numeric` | yes |  |
| 14 | `unit_status` | `text` | yes |  |
| 15 | `unit_type` | `text` | yes |  |
| 16 | `unit_enhanced_status` | `text` | yes |  |
| 17 | `unit_status_detail` | `text` | yes |  |
| 18 | `tenant_contact` | `text` | yes |  |
| 19 | `last_modified` | `timestamp with time zone` | yes |  |
| 20 | `created` | `timestamp with time zone` | yes |  |
| 21 | `lease_start` | `timestamp with time zone` | yes |  |
| 22 | `lease_end` | `timestamp with time zone` | yes |  |
| 23 | `vacant_since` | `timestamp with time zone` | yes |  |
| 24 | `unit_health` | `text` | yes |  |
| 25 | `days_until_lease_end` | `text` | yes |  |
| 26 | `lease_status` | `text` | yes |  |
| 27 | `days_vacant` | `text` | yes |  |
| 28 | `last_activity_date_from_locations` | `numeric` | yes |  |

## crm_airtable.sync_runs

- Columns: 7

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | no |  |
| 4 | `snapshot_version` | `text` | no |  |
| 5 | `source` | `text` | no | `'airtable'::text` |
| 6 | `imported_at` | `timestamp with time zone` | no | `now()` |
| 7 | `row_counts_json` | `jsonb` | yes |  |

## public.crm_accounts

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `metrics_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_admin_analytics_snapshots

- Columns: 9

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `snapshot_name` | `character varying(255)` | no |  |
| 6 | `snapshot_at` | `timestamp with time zone` | no | `now()` |
| 7 | `metrics_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `created_at` | `timestamp with time zone` | no | `now()` |
| 9 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_agreements

- Columns: 15

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `title` | `character varying(255)` | no |  |
| 7 | `document_type` | `character varying(128)` | yes |  |
| 8 | `status` | `character varying(64)` | yes |  |
| 9 | `link` | `text` | yes |  |
| 10 | `folder_name` | `character varying(255)` | yes |  |
| 11 | `directory_name` | `character varying(255)` | yes |  |
| 12 | `sop` | `text` | yes |  |
| 13 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 14 | `created_at` | `timestamp with time zone` | no | `now()` |
| 15 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_ai_review_results

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `reviewed_by_user_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `subject_type` | `character varying(64)` | no |  |
| 7 | `subject_record_key` | `character varying(255)` | no |  |
| 8 | `status` | `character varying(64)` | yes |  |
| 9 | `result_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `reviewed_at` | `timestamp with time zone` | yes |  |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_api_keys

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `integration_id` | `uuid` | yes |  |
| 5 | `label` | `character varying(255)` | no |  |
| 6 | `masked_key` | `character varying(255)` | yes |  |
| 7 | `status` | `character varying(64)` | yes |  |
| 8 | `permissions_json` | `jsonb` | no | `'[]'::jsonb` |
| 9 | `last_used_at` | `timestamp with time zone` | yes |  |
| 10 | `expires_at` | `timestamp with time zone` | yes |  |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_automation_templates

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `category` | `character varying(128)` | yes |  |
| 7 | `definition_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `metadata_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_automations

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `trigger_type` | `character varying(128)` | yes |  |
| 8 | `definition_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_brand_themes

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `theme_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `font_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_calendar_bookings

- Columns: 13

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `owner_scope` | `character varying(16)` | yes |  |
| 8 | `owner_reference` | `character varying(255)` | yes |  |
| 9 | `starts_at` | `timestamp with time zone` | yes |  |
| 10 | `ends_at` | `timestamp with time zone` | yes |  |
| 11 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 12 | `created_at` | `timestamp with time zone` | no | `now()` |
| 13 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_channels

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `label` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `subtitle` | `character varying(255)` | yes |  |
| 8 | `url` | `text` | yes |  |
| 9 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_clauses

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `category` | `character varying(128)` | yes |  |
| 7 | `language` | `character varying(32)` | yes |  |
| 8 | `content_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_companies

- Columns: 39

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `external_id` | `character varying(255)` | yes |  |
| 7 | `name` | `character varying(255)` | no |  |
| 8 | `domain` | `character varying(255)` | yes |  |
| 9 | `firm_type` | `character varying(128)` | yes |  |
| 10 | `industry` | `character varying(128)` | yes |  |
| 11 | `stage` | `character varying(128)` | yes |  |
| 12 | `size_bucket` | `character varying(32)` | yes |  |
| 13 | `annual_revenue` | `numeric(14,2)` | yes |  |
| 14 | `plan_tier` | `character varying(64)` | yes |  |
| 15 | `website` | `text` | yes |  |
| 16 | `secondary_website` | `text` | yes |  |
| 17 | `phone` | `character varying(64)` | yes |  |
| 18 | `hq` | `character varying(255)` | yes |  |
| 19 | `address` | `text` | yes |  |
| 20 | `year_founded` | `character varying(32)` | yes |  |
| 21 | `employee_count` | `character varying(64)` | yes |  |
| 22 | `assets_under_management` | `character varying(128)` | yes |  |
| 23 | `investment_region` | `character varying(255)` | yes |  |
| 24 | `area_of_investment` | `character varying(255)` | yes |  |
| 25 | `about` | `text` | yes |  |
| 26 | `overview` | `text` | yes |  |
| 27 | `notes` | `text` | yes |  |
| 28 | `owner_name` | `character varying(255)` | yes |  |
| 29 | `contact_count` | `integer` | no | `0` |
| 30 | `avg_engagement` | `integer` | no | `0` |
| 31 | `avg_lead_score` | `integer` | no | `0` |
| 32 | `total_ltv` | `bigint` | no | `0` |
| 33 | `status` | `character varying(64)` | yes |  |
| 34 | `source_created_at` | `timestamp with time zone` | yes |  |
| 35 | `source_updated_at` | `timestamp with time zone` | yes |  |
| 36 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 37 | `created_at` | `timestamp with time zone` | no | `now()` |
| 38 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 39 | `custom_fields_json` | `jsonb` | no | `'{}'::jsonb` |

## public.crm_company_enrichment_results

- Columns: 18

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `company_id` | `uuid` | no |  |
| 5 | `provider_id` | `uuid` | yes |  |
| 6 | `record_key` | `character varying(255)` | no |  |
| 7 | `provider_name` | `character varying(255)` | no |  |
| 8 | `provider_type` | `character varying(64)` | yes |  |
| 9 | `result_type` | `character varying(64)` | yes |  |
| 10 | `status` | `character varying(64)` | yes |  |
| 11 | `summary` | `text` | yes |  |
| 12 | `verified_at` | `timestamp with time zone` | yes |  |
| 13 | `expires_at` | `timestamp with time zone` | yes |  |
| 14 | `confidence_score` | `numeric(6,3)` | yes |  |
| 15 | `source` | `character varying(255)` | yes |  |
| 16 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 17 | `created_at` | `timestamp with time zone` | no | `now()` |
| 18 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_company_targets

- Columns: 13

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `company_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `name` | `character varying(255)` | no |  |
| 7 | `deal_stage` | `character varying(64)` | yes |  |
| 8 | `deal_type` | `character varying(64)` | yes |  |
| 9 | `status` | `character varying(64)` | yes |  |
| 10 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 12 | `created_at` | `timestamp with time zone` | no | `now()` |
| 13 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_contact_activities

- Columns: 9

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `contact_id` | `uuid` | no |  |
| 3 | `activity_key` | `character varying(255)` | no |  |
| 4 | `activity_type` | `character varying(64)` | no |  |
| 5 | `description` | `text` | no |  |
| 6 | `activity_at` | `timestamp with time zone` | no |  |
| 7 | `meta_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `created_at` | `timestamp with time zone` | no | `now()` |
| 9 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_contact_enrichment_results

- Columns: 18

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `contact_id` | `uuid` | no |  |
| 5 | `provider_id` | `uuid` | yes |  |
| 6 | `record_key` | `character varying(255)` | no |  |
| 7 | `provider_name` | `character varying(255)` | no |  |
| 8 | `provider_type` | `character varying(64)` | yes |  |
| 9 | `result_type` | `character varying(64)` | yes |  |
| 10 | `status` | `character varying(64)` | yes |  |
| 11 | `summary` | `character varying(255)` | yes |  |
| 12 | `verified_at` | `timestamp with time zone` | yes |  |
| 13 | `expires_at` | `timestamp with time zone` | yes |  |
| 14 | `confidence_score` | `numeric(6,3)` | yes |  |
| 15 | `source` | `character varying(64)` | yes |  |
| 16 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 17 | `created_at` | `timestamp with time zone` | no | `now()` |
| 18 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_contact_list_memberships

- Columns: 5

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `list_id` | `uuid` | no |  |
| 3 | `contact_id` | `uuid` | no |  |
| 4 | `created_at` | `timestamp with time zone` | no | `now()` |
| 5 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_contact_lists

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `description` | `text` | yes |  |
| 7 | `list_type` | `character varying(32)` | no | `'dynamic'::character varying` |
| 8 | `color` | `character varying(32)` | yes |  |
| 9 | `growth_rate` | `numeric(9,4)` | no | `0` |
| 10 | `overlap_json` | `jsonb` | no | `'[]'::jsonb` |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_contact_tag_memberships

- Columns: 5

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `contact_id` | `uuid` | no |  |
| 3 | `tag_id` | `uuid` | no |  |
| 4 | `created_at` | `timestamp with time zone` | no | `now()` |
| 5 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_contacts

- Columns: 27

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `external_id` | `character varying(255)` | yes |  |
| 7 | `display_name` | `character varying(255)` | no |  |
| 8 | `first_name` | `character varying(255)` | yes |  |
| 9 | `last_name` | `character varying(255)` | yes |  |
| 10 | `title` | `character varying(255)` | yes |  |
| 11 | `email` | `character varying(320)` | yes |  |
| 12 | `phone` | `character varying(64)` | yes |  |
| 13 | `company_name` | `character varying(255)` | yes |  |
| 14 | `status` | `character varying(64)` | yes |  |
| 15 | `lifecycle_status` | `character varying(64)` | yes |  |
| 16 | `sales_stage` | `character varying(64)` | yes |  |
| 17 | `outreach_stage` | `character varying(64)` | yes |  |
| 18 | `lead_score` | `integer` | yes |  |
| 19 | `source_label` | `character varying(255)` | yes |  |
| 20 | `url` | `text` | yes |  |
| 21 | `social_json` | `jsonb` | no | `'{}'::jsonb` |
| 22 | `custom_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 23 | `source_created_at` | `timestamp with time zone` | yes |  |
| 24 | `source_updated_at` | `timestamp with time zone` | yes |  |
| 25 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 26 | `created_at` | `timestamp with time zone` | no | `now()` |
| 27 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_custom_properties

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `entity_type` | `character varying(64)` | no |  |
| 6 | `name` | `character varying(255)` | no |  |
| 7 | `data_type` | `character varying(64)` | no |  |
| 8 | `settings_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_deals

- Columns: 15

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `stage` | `character varying(64)` | yes |  |
| 7 | `deal_type` | `character varying(64)` | yes |  |
| 8 | `owner_name` | `character varying(255)` | yes |  |
| 9 | `company_name` | `character varying(255)` | yes |  |
| 10 | `value_amount` | `numeric(14,2)` | yes |  |
| 11 | `probability_percent` | `numeric(5,2)` | yes |  |
| 12 | `close_date` | `date` | yes |  |
| 13 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 14 | `created_at` | `timestamp with time zone` | no | `now()` |
| 15 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_deck_categories

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `description` | `text` | yes |  |
| 7 | `color` | `character varying(32)` | yes |  |
| 8 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_deck_folders

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `color` | `character varying(32)` | yes |  |
| 7 | `icon_name` | `character varying(64)` | yes |  |
| 8 | `deck_count` | `integer` | no | `0` |
| 9 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_decks

- Columns: 17

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(32)` | no |  |
| 7 | `category_id` | `uuid` | yes |  |
| 8 | `folder_id` | `uuid` | yes |  |
| 9 | `slide_count` | `integer` | no | `0` |
| 10 | `view_count` | `integer` | no | `0` |
| 11 | `thumbnail_url` | `text` | yes |  |
| 12 | `tags_json` | `jsonb` | no | `'[]'::jsonb` |
| 13 | `shared_with_json` | `jsonb` | no | `'[]'::jsonb` |
| 14 | `deck_json` | `jsonb` | no | `'{}'::jsonb` |
| 15 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 16 | `created_at` | `timestamp with time zone` | no | `now()` |
| 17 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_document_events

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no |  |
| 2 | `document_id` | `uuid` | no |  |
| 3 | `organization_id` | `uuid` | no |  |
| 4 | `workspace_id` | `uuid` | yes |  |
| 5 | `recipient_id` | `uuid` | yes |  |
| 6 | `record_key` | `character varying(255)` | no |  |
| 7 | `event_type` | `character varying(64)` | no |  |
| 8 | `actor_label` | `character varying(255)` | no |  |
| 9 | `occurred_at` | `timestamp with time zone` | no |  |
| 10 | `metadata_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_document_folders

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `color` | `character varying(32)` | yes |  |
| 7 | `parent_folder_id` | `uuid` | yes |  |
| 8 | `document_count` | `integer` | no | `0` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_document_recipients

- Columns: 18

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no |  |
| 2 | `document_id` | `uuid` | no |  |
| 3 | `organization_id` | `uuid` | no |  |
| 4 | `workspace_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `name` | `character varying(255)` | no |  |
| 7 | `email` | `character varying(320)` | no |  |
| 8 | `role` | `character varying(32)` | no |  |
| 9 | `status` | `character varying(32)` | no | `'pending'::character varying` |
| 10 | `routing_order` | `integer` | yes |  |
| 11 | `signed_at` | `timestamp with time zone` | yes |  |
| 12 | `viewed_at` | `timestamp with time zone` | yes |  |
| 13 | `declined_at` | `timestamp with time zone` | yes |  |
| 14 | `decline_reason` | `text` | yes |  |
| 15 | `attachments_json` | `jsonb` | no | `'[]'::jsonb` |
| 16 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 17 | `created_at` | `timestamp with time zone` | no | `now()` |
| 18 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_document_signing_sessions

- Columns: 15

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no |  |
| 2 | `document_id` | `uuid` | no |  |
| 3 | `recipient_id` | `uuid` | no |  |
| 4 | `organization_id` | `uuid` | no |  |
| 5 | `workspace_id` | `uuid` | yes |  |
| 6 | `session_token_hash` | `character varying(255)` | no |  |
| 7 | `status` | `character varying(32)` | no | `'active'::character varying` |
| 8 | `auth_method` | `character varying(32)` | no | `'none'::character varying` |
| 9 | `expires_at` | `timestamp with time zone` | no |  |
| 10 | `completed_at` | `timestamp with time zone` | yes |  |
| 11 | `invalidated_at` | `timestamp with time zone` | yes |  |
| 12 | `last_seen_at` | `timestamp with time zone` | yes |  |
| 13 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 14 | `created_at` | `timestamp with time zone` | no | `now()` |
| 15 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_document_team_members

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `email` | `character varying(320)` | no |  |
| 7 | `role` | `character varying(32)` | no |  |
| 8 | `avatar_url` | `text` | yes |  |
| 9 | `last_active_at` | `timestamp with time zone` | yes |  |
| 10 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_documents

- Columns: 31

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(32)` | no |  |
| 7 | `template_id` | `uuid` | yes |  |
| 8 | `folder_id` | `uuid` | yes |  |
| 9 | `signing_order` | `character varying(16)` | no | `'parallel'::character varying` |
| 10 | `version_number` | `integer` | no | `1` |
| 11 | `expires_at` | `timestamp with time zone` | yes |  |
| 12 | `language` | `character varying(32)` | no | `'en'::character varying` |
| 13 | `signer_auth` | `character varying(32)` | no | `'none'::character varying` |
| 14 | `access_code` | `character varying(255)` | yes |  |
| 15 | `payment_amount` | `numeric(14,2)` | yes |  |
| 16 | `payment_collected` | `boolean` | yes |  |
| 17 | `decline_reason` | `text` | yes |  |
| 18 | `tags_json` | `jsonb` | no | `'[]'::jsonb` |
| 19 | `requested_attachments_json` | `jsonb` | no | `'[]'::jsonb` |
| 20 | `variables_json` | `jsonb` | no | `'{}'::jsonb` |
| 21 | `recipients_json` | `jsonb` | no | `'[]'::jsonb` |
| 22 | `versions_json` | `jsonb` | no | `'[]'::jsonb` |
| 23 | `audit_trail_json` | `jsonb` | no | `'[]'::jsonb` |
| 24 | `comments_json` | `jsonb` | no | `'[]'::jsonb` |
| 25 | `obligations_json` | `jsonb` | no | `'[]'::jsonb` |
| 26 | `viewer_analytics_json` | `jsonb` | no | `'[]'::jsonb` |
| 27 | `pricing_table_json` | `jsonb` | yes |  |
| 28 | `crm_deal_json` | `jsonb` | yes |  |
| 29 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 30 | `created_at` | `timestamp with time zone` | no | `now()` |
| 31 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_enrichment_providers

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `config_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `pricing_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_enrichment_rules

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `provider_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `name` | `character varying(255)` | no |  |
| 7 | `entity_type` | `character varying(64)` | yes |  |
| 8 | `is_active` | `boolean` | no | `true` |
| 9 | `condition_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `action_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_form_submissions

- Columns: 13

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `form_id` | `uuid` | no |  |
| 5 | `contact_id` | `uuid` | yes |  |
| 6 | `company_id` | `uuid` | yes |  |
| 7 | `record_key` | `character varying(255)` | no |  |
| 8 | `submitted_at` | `timestamp with time zone` | no | `now()` |
| 9 | `payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `normalized_answers_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `metadata_json` | `jsonb` | no | `'{}'::jsonb` |
| 12 | `created_at` | `timestamp with time zone` | no | `now()` |
| 13 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_forms_and_surveys

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `form_kind` | `character varying(64)` | yes |  |
| 8 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_growth_tools

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `category` | `character varying(128)` | yes |  |
| 8 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_integrations

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `category` | `character varying(128)` | yes |  |
| 7 | `status` | `character varying(64)` | yes |  |
| 8 | `settings_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `credentials_reference` | `character varying(255)` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_jobs

- Columns: 19

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `name` | `character varying(255)` | no |  |
| 7 | `title` | `character varying(255)` | yes |  |
| 8 | `job_type` | `character varying(128)` | yes |  |
| 9 | `status` | `character varying(64)` | yes |  |
| 10 | `link` | `text` | yes |  |
| 11 | `open_to_remote` | `character varying(64)` | yes |  |
| 12 | `employment_type` | `character varying(64)` | yes |  |
| 13 | `salary_range` | `character varying(128)` | yes |  |
| 14 | `post_date` | `character varying(64)` | yes |  |
| 15 | `description` | `text` | yes |  |
| 16 | `location_tags_json` | `jsonb` | no | `'[]'::jsonb` |
| 17 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 18 | `created_at` | `timestamp with time zone` | no | `now()` |
| 19 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_lander_pixel_events

- Columns: 41

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `event_key` | `character varying(255)` | no |  |
| 3 | `event_name` | `character varying(128)` | no |  |
| 4 | `event_type` | `character varying(64)` | no |  |
| 5 | `organization_id` | `uuid` | yes |  |
| 6 | `workspace_id` | `uuid` | yes |  |
| 7 | `contact_id` | `uuid` | yes |  |
| 8 | `contact_record_key` | `character varying(255)` | yes |  |
| 9 | `contact_email` | `character varying(320)` | yes |  |
| 10 | `visitor_id` | `character varying(128)` | yes |  |
| 11 | `session_id` | `character varying(128)` | yes |  |
| 12 | `anonymous_id` | `character varying(128)` | yes |  |
| 13 | `lander_id` | `character varying(128)` | yes |  |
| 14 | `lander_slug` | `character varying(255)` | yes |  |
| 15 | `page_url` | `text` | yes |  |
| 16 | `page_path` | `text` | yes |  |
| 17 | `page_title` | `text` | yes |  |
| 18 | `referrer` | `text` | yes |  |
| 19 | `utm_source` | `character varying(255)` | yes |  |
| 20 | `utm_medium` | `character varying(255)` | yes |  |
| 21 | `utm_campaign` | `character varying(255)` | yes |  |
| 22 | `utm_term` | `character varying(255)` | yes |  |
| 23 | `utm_content` | `character varying(255)` | yes |  |
| 24 | `source_channel` | `character varying(128)` | yes |  |
| 25 | `campaign_id` | `character varying(255)` | yes |  |
| 26 | `creative_id` | `character varying(255)` | yes |  |
| 27 | `placement` | `character varying(255)` | yes |  |
| 28 | `ip_address` | `text` | yes |  |
| 29 | `location_label` | `text` | yes |  |
| 30 | `device_type` | `text` | yes |  |
| 31 | `browser_name` | `text` | yes |  |
| 32 | `os_name` | `text` | yes |  |
| 33 | `user_agent` | `text` | yes |  |
| 34 | `metadata_json` | `jsonb` | no | `'{}'::jsonb` |
| 35 | `occurred_at` | `timestamp with time zone` | no | `now()` |
| 36 | `created_at` | `timestamp with time zone` | no | `now()` |
| 37 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 38 | `retention_expires_at` | `timestamp with time zone` | yes | `(now() + '180 days'::interval)` |
| 39 | `anonymized_at` | `timestamp with time zone` | yes |  |
| 40 | `identity_stitched_at` | `timestamp with time zone` | yes |  |
| 41 | `identity_stitched_by_event_key` | `character varying(255)` | yes |  |

## public.crm_lead_magnet_folders

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `color` | `character varying(32)` | yes |  |
| 7 | `icon_name` | `character varying(64)` | yes |  |
| 8 | `magnet_count` | `integer` | no | `0` |
| 9 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_lead_magnets

- Columns: 21

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(32)` | no |  |
| 7 | `category` | `character varying(128)` | yes |  |
| 8 | `magnet_type` | `character varying(64)` | yes |  |
| 9 | `folder_id` | `uuid` | yes |  |
| 10 | `downloads` | `integer` | no | `0` |
| 11 | `conversions` | `integer` | no | `0` |
| 12 | `conversion_rate` | `numeric(9,4)` | no | `0` |
| 13 | `views` | `integer` | no | `0` |
| 14 | `thumbnail_url` | `text` | yes |  |
| 15 | `landing_page_url` | `text` | yes |  |
| 16 | `tags_json` | `jsonb` | no | `'[]'::jsonb` |
| 17 | `shared_with_json` | `jsonb` | no | `'[]'::jsonb` |
| 18 | `editor_json` | `jsonb` | no | `'{}'::jsonb` |
| 19 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 20 | `created_at` | `timestamp with time zone` | no | `now()` |
| 21 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_lead_scoring_rules

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `description` | `text` | yes |  |
| 7 | `sort_order` | `integer` | no | `0` |
| 8 | `is_active` | `boolean` | no | `true` |
| 9 | `rule_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_locations

- Columns: 22

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `external_id` | `character varying(255)` | yes |  |
| 7 | `name` | `character varying(255)` | no |  |
| 8 | `location_type` | `character varying(128)` | yes |  |
| 9 | `label` | `character varying(255)` | yes |  |
| 10 | `status` | `character varying(64)` | yes |  |
| 11 | `enhanced_status` | `character varying(64)` | yes |  |
| 12 | `address` | `text` | yes |  |
| 13 | `total_contacts_linked` | `integer` | yes |  |
| 14 | `total_clients_linked` | `integer` | yes |  |
| 15 | `total_deals_linked` | `integer` | yes |  |
| 16 | `total_properties_linked` | `integer` | yes |  |
| 17 | `url` | `text` | yes |  |
| 18 | `source_created_at` | `timestamp with time zone` | yes |  |
| 19 | `source_updated_at` | `timestamp with time zone` | yes |  |
| 20 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 21 | `created_at` | `timestamp with time zone` | no | `now()` |
| 22 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_media_kits

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_niches

- Columns: 24

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `external_id` | `character varying(255)` | yes |  |
| 7 | `name` | `character varying(255)` | no |  |
| 8 | `status` | `character varying(64)` | yes |  |
| 9 | `color` | `character varying(32)` | yes |  |
| 10 | `description` | `text` | yes |  |
| 11 | `offer_count` | `integer` | no | `0` |
| 12 | `deal_count` | `integer` | no | `0` |
| 13 | `source_count` | `integer` | no | `0` |
| 14 | `client_count` | `integer` | no | `0` |
| 15 | `channel_count` | `integer` | no | `0` |
| 16 | `reporting_count` | `integer` | no | `0` |
| 17 | `total_linked_records` | `integer` | no | `0` |
| 18 | `top_tags_json` | `jsonb` | no | `'[]'::jsonb` |
| 19 | `reporting_ids_json` | `jsonb` | no | `'[]'::jsonb` |
| 20 | `source_created_at` | `timestamp with time zone` | yes |  |
| 21 | `source_updated_at` | `timestamp with time zone` | yes |  |
| 22 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 23 | `created_at` | `timestamp with time zone` | no | `now()` |
| 24 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_notifications

- Columns: 13

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `user_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `title` | `character varying(255)` | no |  |
| 7 | `notification_type` | `character varying(64)` | yes |  |
| 8 | `status` | `character varying(64)` | yes |  |
| 9 | `audience_scope` | `character varying(64)` | yes |  |
| 10 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `read_at` | `timestamp with time zone` | yes |  |
| 12 | `created_at` | `timestamp with time zone` | no | `now()` |
| 13 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_offers

- Columns: 40

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `external_id` | `character varying(255)` | yes |  |
| 7 | `name` | `character varying(255)` | no |  |
| 8 | `offer_type` | `character varying(64)` | yes |  |
| 9 | `status` | `character varying(64)` | yes |  |
| 10 | `niche_name` | `character varying(255)` | yes |  |
| 11 | `payment_method` | `character varying(128)` | yes |  |
| 12 | `performance_type` | `character varying(128)` | yes |  |
| 13 | `delivery_type` | `character varying(128)` | yes |  |
| 14 | `delivery_approach` | `character varying(128)` | yes |  |
| 15 | `support_json` | `jsonb` | no | `'[]'::jsonb` |
| 16 | `template_stage` | `character varying(128)` | yes |  |
| 17 | `owner_name` | `character varying(255)` | yes |  |
| 18 | `primary_outcome` | `text` | yes |  |
| 19 | `details` | `text` | yes |  |
| 20 | `price_text` | `character varying(128)` | yes |  |
| 21 | `compensation_amount_text` | `character varying(128)` | yes |  |
| 22 | `revenue` | `bigint` | no | `0` |
| 23 | `conversions` | `integer` | no | `0` |
| 24 | `views` | `integer` | no | `0` |
| 25 | `clicks` | `integer` | no | `0` |
| 26 | `conversion_rate` | `numeric(9,4)` | yes |  |
| 27 | `average_order_value` | `numeric(14,2)` | yes |  |
| 28 | `start_date` | `date` | yes |  |
| 29 | `color` | `character varying(32)` | yes |  |
| 30 | `description` | `text` | yes |  |
| 31 | `target_audience` | `text` | yes |  |
| 32 | `channel_name` | `character varying(255)` | yes |  |
| 33 | `tags_json` | `jsonb` | no | `'[]'::jsonb` |
| 34 | `daily_revenue_json` | `jsonb` | no | `'[]'::jsonb` |
| 35 | `daily_conversions_json` | `jsonb` | no | `'[]'::jsonb` |
| 36 | `source_created_at` | `timestamp with time zone` | yes |  |
| 37 | `source_updated_at` | `timestamp with time zone` | yes |  |
| 38 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 39 | `created_at` | `timestamp with time zone` | no | `now()` |
| 40 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_payment_links

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `link_url` | `text` | yes |  |
| 8 | `amount` | `numeric(14,2)` | yes |  |
| 9 | `currency_code` | `character varying(3)` | yes |  |
| 10 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_pitch_decks

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_platform_events

- Columns: 13

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `source` | `character varying(64)` | no | `'crm'::character varying` |
| 6 | `event_type` | `character varying(128)` | no |  |
| 7 | `entity_type` | `character varying(64)` | no |  |
| 8 | `entity_id` | `character varying(255)` | no |  |
| 9 | `actor_label` | `character varying(255)` | yes |  |
| 10 | `occurred_at` | `timestamp with time zone` | no |  |
| 11 | `payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 12 | `created_at` | `timestamp with time zone` | no | `now()` |
| 13 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_properties

- Columns: 26

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `external_id` | `character varying(255)` | yes |  |
| 7 | `name` | `character varying(255)` | yes |  |
| 8 | `street_address` | `text` | yes |  |
| 9 | `address` | `text` | yes |  |
| 10 | `city` | `character varying(128)` | yes |  |
| 11 | `state` | `character varying(64)` | yes |  |
| 12 | `postal_code` | `character varying(32)` | yes |  |
| 13 | `location_name` | `character varying(255)` | yes |  |
| 14 | `property_type` | `character varying(64)` | yes |  |
| 15 | `status` | `character varying(64)` | yes |  |
| 16 | `occupancy` | `character varying(64)` | yes |  |
| 17 | `occupancy_label` | `character varying(128)` | yes |  |
| 18 | `contact_count` | `integer` | no | `0` |
| 19 | `full_address` | `text` | yes |  |
| 20 | `last_verified_at` | `timestamp with time zone` | yes |  |
| 21 | `notes` | `text` | yes |  |
| 22 | `source_created_at` | `timestamp with time zone` | yes |  |
| 23 | `source_updated_at` | `timestamp with time zone` | yes |  |
| 24 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 25 | `created_at` | `timestamp with time zone` | no | `now()` |
| 26 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_property_decks

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `property_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `title` | `character varying(255)` | no |  |
| 7 | `status` | `character varying(64)` | yes |  |
| 8 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_property_enrichment_results

- Columns: 18

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `property_id` | `uuid` | no |  |
| 5 | `provider_id` | `uuid` | yes |  |
| 6 | `record_key` | `character varying(255)` | no |  |
| 7 | `provider_name` | `character varying(255)` | no |  |
| 8 | `provider_type` | `character varying(64)` | yes |  |
| 9 | `result_type` | `character varying(64)` | yes |  |
| 10 | `status` | `character varying(64)` | yes |  |
| 11 | `summary` | `text` | yes |  |
| 12 | `verified_at` | `timestamp with time zone` | yes |  |
| 13 | `expires_at` | `timestamp with time zone` | yes |  |
| 14 | `confidence_score` | `numeric(6,3)` | yes |  |
| 15 | `source` | `character varying(255)` | yes |  |
| 16 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 17 | `created_at` | `timestamp with time zone` | no | `now()` |
| 18 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_record_refs

- Columns: 17

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `source_entity_type` | `character varying(64)` | no |  |
| 6 | `source_record_key` | `character varying(255)` | no |  |
| 7 | `target_entity_type` | `character varying(64)` | no |  |
| 8 | `target_record_key` | `character varying(255)` | no |  |
| 9 | `relation_name` | `character varying(64)` | no |  |
| 10 | `target_label` | `character varying(255)` | yes |  |
| 11 | `target_status` | `character varying(64)` | yes |  |
| 12 | `target_subtitle` | `character varying(255)` | yes |  |
| 13 | `target_url` | `text` | yes |  |
| 14 | `sort_order` | `integer` | no | `0` |
| 15 | `metadata_json` | `jsonb` | no | `'{}'::jsonb` |
| 16 | `created_at` | `timestamp with time zone` | no | `now()` |
| 17 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_renewals

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `renewed_entity_type` | `character varying(64)` | yes |  |
| 8 | `renewed_entity_key` | `character varying(255)` | yes |  |
| 9 | `renewal_at` | `timestamp with time zone` | yes |  |
| 10 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_research_items

- Columns: 24

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `title` | `character varying(255)` | no |  |
| 7 | `target_type` | `character varying(64)` | yes |  |
| 8 | `status` | `character varying(64)` | yes |  |
| 9 | `label` | `character varying(255)` | yes |  |
| 10 | `notes` | `text` | yes |  |
| 11 | `swipe_file` | `text` | yes |  |
| 12 | `account_link` | `text` | yes |  |
| 13 | `ad_library_link` | `text` | yes |  |
| 14 | `results` | `integer` | yes |  |
| 15 | `industry` | `character varying(128)` | yes |  |
| 16 | `revenue` | `character varying(128)` | yes |  |
| 17 | `role` | `character varying(128)` | yes |  |
| 18 | `background` | `text` | yes |  |
| 19 | `why_they_need` | `text` | yes |  |
| 20 | `goals_and_challenges` | `text` | yes |  |
| 21 | `services` | `text` | yes |  |
| 22 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 23 | `created_at` | `timestamp with time zone` | no | `now()` |
| 24 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_saved_views

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `user_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `view_name` | `character varying(255)` | no |  |
| 7 | `view_type` | `character varying(64)` | no | `'contact'::character varying` |
| 8 | `filters_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_script_templates

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `meeting_type` | `character varying(64)` | yes |  |
| 7 | `difficulty` | `character varying(32)` | yes |  |
| 8 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_segments

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `description` | `text` | yes |  |
| 7 | `contact_count` | `integer` | no | `0` |
| 8 | `rules_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_settings_webhooks

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `endpoint_url` | `text` | no |  |
| 7 | `event_types_json` | `jsonb` | no | `'[]'::jsonb` |
| 8 | `secret_reference` | `character varying(255)` | yes |  |
| 9 | `is_active` | `boolean` | no | `true` |
| 10 | `config_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_sources

- Columns: 24

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `sync_run_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `external_id` | `character varying(255)` | yes |  |
| 7 | `name` | `character varying(255)` | no |  |
| 8 | `source_type` | `character varying(128)` | yes |  |
| 9 | `status` | `character varying(64)` | yes |  |
| 10 | `action` | `character varying(128)` | yes |  |
| 11 | `niche_status` | `character varying(64)` | yes |  |
| 12 | `link` | `text` | yes |  |
| 13 | `latest_deal_stage` | `character varying(128)` | yes |  |
| 14 | `active_offer_names` | `text` | yes |  |
| 15 | `date_last_updated` | `character varying(64)` | yes |  |
| 16 | `total_posts_linked` | `integer` | yes |  |
| 17 | `total_contacts_linked` | `integer` | yes |  |
| 18 | `total_offers_linked` | `integer` | yes |  |
| 19 | `total_linked_deals` | `integer` | yes |  |
| 20 | `docs_sent` | `integer` | yes |  |
| 21 | `docs_signed` | `integer` | yes |  |
| 22 | `raw_payload_json` | `jsonb` | no | `'{}'::jsonb` |
| 23 | `created_at` | `timestamp with time zone` | no | `now()` |
| 24 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_suppressed_contacts

- Columns: 12

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `contact_id` | `uuid` | yes |  |
| 5 | `email` | `character varying(320)` | yes |  |
| 6 | `phone` | `character varying(64)` | yes |  |
| 7 | `reason` | `character varying(255)` | yes |  |
| 8 | `suppressed_at` | `timestamp with time zone` | no | `now()` |
| 9 | `suppressed_by_user_id` | `uuid` | yes |  |
| 10 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `created_at` | `timestamp with time zone` | no | `now()` |
| 12 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_sync_runs

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `source` | `character varying(64)` | no | `'airtable'::character varying` |
| 5 | `snapshot_version` | `character varying(128)` | yes |  |
| 6 | `generated_at` | `timestamp with time zone` | yes |  |
| 7 | `imported_at` | `timestamp with time zone` | no | `now()` |
| 8 | `counts_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `raw_snapshot_json` | `jsonb` | yes |  |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_tags

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(128)` | no |  |
| 6 | `color` | `character varying(32)` | yes |  |
| 7 | `description` | `text` | yes |  |
| 8 | `contact_count` | `integer` | no | `0` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_templates

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `name` | `character varying(255)` | no |  |
| 6 | `category` | `character varying(128)` | yes |  |
| 7 | `status` | `character varying(64)` | yes |  |
| 8 | `body_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `variables_json` | `jsonb` | no | `'[]'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_units

- Columns: 11

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `label` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `subtitle` | `character varying(255)` | yes |  |
| 8 | `url` | `text` | yes |  |
| 9 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `created_at` | `timestamp with time zone` | no | `now()` |
| 11 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_vsl_templates

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_webhook_deliveries

- Columns: 21

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `event_id` | `uuid` | no |  |
| 5 | `webhook_id` | `uuid` | yes |  |
| 6 | `record_key` | `character varying(255)` | no |  |
| 7 | `endpoint_url` | `text` | no |  |
| 8 | `request_body_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `request_headers_json` | `jsonb` | no | `'{}'::jsonb` |
| 10 | `dispatch_config_json` | `jsonb` | no | `'{}'::jsonb` |
| 11 | `available_at` | `timestamp with time zone` | no | `now()` |
| 12 | `claimed_at` | `timestamp with time zone` | yes |  |
| 13 | `last_attempted_at` | `timestamp with time zone` | yes |  |
| 14 | `delivered_at` | `timestamp with time zone` | yes |  |
| 15 | `status` | `character varying(32)` | no | `'pending'::character varying` |
| 16 | `attempt_count` | `integer` | no | `0` |
| 17 | `last_status_code` | `integer` | yes |  |
| 18 | `last_error` | `text` | yes |  |
| 19 | `response_body` | `text` | yes |  |
| 20 | `created_at` | `timestamp with time zone` | no | `now()` |
| 21 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_webinar_kits

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `record_key` | `character varying(255)` | no |  |
| 5 | `title` | `character varying(255)` | no |  |
| 6 | `status` | `character varying(64)` | yes |  |
| 7 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 8 | `analytics_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

## public.crm_workflow_insights

- Columns: 10

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | no |  |
| 3 | `workspace_id` | `uuid` | yes |  |
| 4 | `automation_id` | `uuid` | yes |  |
| 5 | `record_key` | `character varying(255)` | no |  |
| 6 | `label` | `character varying(255)` | no |  |
| 7 | `insight_type` | `character varying(128)` | yes |  |
| 8 | `data_json` | `jsonb` | no | `'{}'::jsonb` |
| 9 | `created_at` | `timestamp with time zone` | no | `now()` |
| 10 | `updated_at` | `timestamp with time zone` | no | `now()` |

