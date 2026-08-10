# ProductOntology `additionalType` URIs — verified catalog

Use these on a **`Service`/`Product` node** via `additionalType` (never on a
`WebPage`/`Article`/`Person`). URI = `http://www.productontology.org/id/<Title>`
where `<Title>` is the exact English-Wikipedia article title (underscores for
spaces). A class exists for *every* Wikipedia article, so the only failure mode
is a wrong/redirected title — confirm `https://en.wikipedia.org/wiki/<Title>`
resolves to the real article before shipping.

> Verified (2026-06-18) as existing ProductOntology classes via the registry's
> own `Class:` doc pages and/or a live Wikipedia article of the same title.
> The site was unreachable to direct fetch (cert error) — re-confirm with
> `curl -sI` if a crawler reports the type as ignored.

## Solar (yoursolarinfo)

| Use on | URI title | Notes |
| --- | --- | --- |
| State / quote-review service | `Photovoltaic_system` | best general fit for a residential solar offering |
| Equipment mentions | `Solar_panel`, `Solar_cell`, `Solar_inverter` | for `Product`/`about` nodes describing hardware |
| Billing/credits guide | `Net_metering` | on a `Service`/`Thing` the page is `about` |
| Generic solar offering | `Solar_power` | confirm title (`Solar_power` article exists) |

## HVAC (yourhvacinfo)

| Use on | URI title | Notes |
| --- | --- | --- |
| Heat-pump content/service | `Heat_pump` | Wikipedia `Heat_pump` confirmed |
| Cooling | `Air_conditioning` | confirm exact title (vs. disambiguation) |
| Heating service | `Heating_system`, `Central_heating` | both exist as classes |
| Furnace content | `Furnace` | confirm article title |
| Air handling / controls | `Air_handler`, `HVAC_control_system` | confirmed classes |

> The umbrella article is `Heating,_ventilation,_and_air_conditioning` (commas in
> the title — URL-encode and double-check). Prefer the cleaner component titles
> above for individual pages.

## Lead generation (leadcarvan; solar/hvac partner pages)

| Use on | URI title | Notes |
| --- | --- | --- |
| The lead-gen offering / partner program | `Lead_generation` | Wikipedia `Lead_generation` confirmed |

## SaaS (wa-aas)

| Use on | URI title | Notes |
| --- | --- | --- |
| The platform `SoftwareApplication` | `Software_as_a_service` | confirmed class |
| Feature framing (optional, on sub-nodes) | `Customer_relationship_management`, `Marketing_automation` | confirm titles |

## bookwithbenji / oneandonlybenji

Personal-brand and booking sites describe a **person and an appointment**, not a
product — generally **no `additionalType`**. If bookwithbenji markets a specific
productized service, model it as a `Service` and only then consider a matching
ProductOntology title.

## Quick check

```bash
# 200 = class resolves; then confirm the Wikipedia source article is exact:
curl -sI "http://www.productontology.org/id/Heat_pump" | head -1
curl -sI "https://en.wikipedia.org/wiki/Heat_pump" | head -1   # 200, not a redirect to a different title
```
