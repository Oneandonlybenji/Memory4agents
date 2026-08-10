<!-- bucket 0028 -->

#### apps/chat-app/src/features/crm/contacts

### ContactCard
- **Path:** `apps/chat-app/src/features/crm/contacts/components/ContactCard.tsx`
- **Kind:** react
- **Purpose:** Interactive card summarizing a CRM contact (initials avatar, company, email/phone/location, activity summary) with buttons to open details or select for chat. Also exports `ContactAvatar` and re-exports `Building2` as `ContactCustomFieldIcon`.
- **Props:** `{ contact: ChatContactViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** none (stateless); optional "Select for chat" action shown only if `onSelectChat` provided
- **Uses:** lucide-react icons, crmPanelStyles (ui-kit), `ChatContactViewModel`

### ContactDrawerContent
- **Path:** `apps/chat-app/src/features/crm/contacts/components/ContactDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Full detail-drawer body for a contact: header/avatar, "Open CRM contact" link, contact methods, context, activity timeline (up to 8 events) and custom fields.
- **Props:** `{ contact: ChatContactViewModel }`
- **Variants/State:** none
- **Uses:** `EntityDrawerSection/DetailCard/SectionTitle/CustomFields`, `ContactAvatar`, `ContactCustomFieldIcon`, crmPanelStyles, `buildCrmContactHref`

#### apps/chat-app/src/features/crm/locations

### LocationsPanel
- **Path:** `apps/chat-app/src/features/crm/locations/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM locations list panel: stat cards (total/mapped/linked contacts), searchable/virtualized list of `LocationCard`s, and drawer rendering `LocationDrawerContent`.
- **Props:** `{ canSelectLocation?: (locationId: string) => boolean; onSelectLocation?: (locationId: string) => void }`
- **Variants/State:** derives activeLocations/mappedLocations/linkedContacts via `useMemo`
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `LocationCard`, `LocationDrawerContent`, `useLocationsPanelData`, `filterLocations`

### LocationCard
- **Path:** `apps/chat-app/src/features/crm/locations/components/LocationCard.tsx`
- **Kind:** react
- **Purpose:** Card for a CRM location showing address, record-source/status/type badges, map-ready indicator, related-record counts (properties/contacts/companies), and open/select actions. Includes local `LocationTypeBadge`, `LocationStatusBadge`, `RecordSourceBadge`.
- **Props:** `{ location: ChatLocationViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** type badge (office/warehouse/retail/headquarters), status badge (active/inactive/planned)
- **Uses:** crmPanelStyles, `ChatLocationViewModel`, `normalizeLocationValue`, lucide-react icons

### LocationDrawerContent
- **Path:** `apps/chat-app/src/features/crm/locations/components/LocationDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Detail drawer for a location: header with status pill, snapshot (address/map/linked-record counts), freshness dates, map/CRM action links, and relationship lists (properties/companies/contacts/clients) via local `RelationshipList`.
- **Props:** `{ location: ChatLocationViewModel }`
- **Variants/State:** none
- **Uses:** `EntityDrawerSection/DetailCard/SectionTitle`, crmPanelStyles, lucide-react icons

#### apps/chat-app/src/features/crm/offers

### OffersPanel
- **Path:** `apps/chat-app/src/features/crm/offers/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM offers panel: total-offers stat card, searchable virtualized list of `OfferCard`s, footer with freshness + optional "Open CRM to create offer" button, drawer rendering `OfferDrawerContent`.
- **Props:** `{ canSelectOffer?: (offerId: string) => boolean; onSelectOffer?: (offerId: string) => void; onOpenCrm?: () => void }`
- **Variants/State:** none
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `OfferCard`, `OfferDrawerContent`, `useOffersPanelData`, `filterOffers`

### OfferCard
- **Path:** `apps/chat-app/src/features/crm/offers/components/OfferCard.tsx`
- **Kind:** react
- **Purpose:** Card summarizing an offer (title, status pill, amount, date, client) with open/select-chat actions.
- **Props:** `{ offer: ChatOfferViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** status pill styled via `getOfferStatusClassName(offer.status)`
- **Uses:** crmPanelStyles, lucide-react icons

### OfferDrawerContent
- **Path:** `apps/chat-app/src/features/crm/offers/components/OfferDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Detail drawer for an offer: header with amount/status, offer-details cards (amount/created/client), and a plain-language summary blurb.
- **Props:** `{ offer: ChatOfferViewModel }`
- **Variants/State:** none
- **Uses:** `EntityDrawerSection/DetailCard/SectionTitle`, `getOfferStatusClassName`, crmPanelStyles

#### apps/chat-app/src/features/crm/properties

### PropertiesPanel
- **Path:** `apps/chat-app/src/features/crm/properties/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM properties panel with status filter chips (all/available/pending/sold), stat cards (available count/total), searchable virtualized list of `PropertyCard`s, and drawer rendering `PropertyDrawerContent`.
- **Props:** `{ canSelectProperty?: (propertyId: string) => boolean; onSelectProperty?: (propertyId: string) => void }`
- **Variants/State:** local `statusFilter` state (`useState`) drives client-side filtering
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `PropertyCard`, `PropertyDrawerContent`, `usePropertiesPanelData`, `filterProperties`

### PropertyCard
- **Path:** `apps/chat-app/src/features/crm/properties/components/PropertyCard.tsx`
- **Kind:** react
- **Purpose:** Card for a property showing title, price, status pill, bed/bath/sqft stats, location/type, and open/select-chat actions.
- **Props:** `{ property: ChatPropertyViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** status pill via `getPropertyStatusClassName`
- **Uses:** crmPanelStyles, lucide-react icons

### PropertyDrawerContent
- **Path:** `apps/chat-app/src/features/crm/properties/components/PropertyDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Detail drawer for a property: header (title/location/price/status), status+price snapshot cards, and details (type, location, beds/baths/sqft).
- **Props:** `{ property: ChatPropertyViewModel }`
- **Variants/State:** none
- **Uses:** `EntityDrawerSection/DetailCard/SectionTitle`, `getPropertyStatusClassName`, crmPanelStyles

#### apps/chat-app/src/features/crm/research

### ResearchPanel
- **Path:** `apps/chat-app/src/features/crm/research/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM research panel with search box, type filters, error banner, virtualized `ResearchCard` list, and a "Start New Research" CTA; in `competitive` mode renders `ChatCompetitorResearchView` instead.
- **Props:** `{ canSelectResearch?: (researchId: string) => boolean; onSelectResearch?: (researchId: string) => void; researchMode?: "competitive" | "crm" }`
- **Variants/State:** debounced search query, local `typeFilter` state, mode switch (`competitive` vs `crm`)
- **Uses:** `ChatListPanelLoadingState`, `FilteringIndicator`, `VirtualizedFilterList`, `useDebouncedSearchQuery`, `ResearchCard`, `ResearchTypeFilters`, `ChatCompetitorResearchView`, `useResearchPanelData`, `filterResearchItems`

### ChatCompetitorResearchView
- **Path:** `apps/chat-app/src/features/crm/research/components/ChatCompetitorResearchView.tsx`
- **Kind:** react
- **Purpose:** Static/searchable competitor-research view built from `CHAT_COMPETITOR_RESEARCH_MODEL`: insight stat cards, primary-opportunity callout, search box, and sections for competitors, feature stacks, opportunity backlog, and sources. Includes local `InsightStat`.
- **Props:** `none`
- **Variants/State:** debounced search query filters competitor list via `useMemo`
- **Uses:** crmPanelStyles, `useDebouncedSearchQuery`, `CHAT_COMPETITOR_RESEARCH_MODEL`, `filterChatCompetitorResearch`, lucide-react icons

### ResearchCard
- **Path:** `apps/chat-app/src/features/crm/research/components/ResearchCard.tsx`
- **Kind:** react
- **Purpose:** Card for a single research item: type icon, title, rendered description, date, and "Open chat"/"View Details" actions.
- **Props:** `{ item: ChatResearchViewModel; onSelectChat?: () => void }`
- **Variants/State:** none
- **Uses:** `renderResearchDescription`, `getResearchTypeIcon`, crmPanelStyles

### ResearchTypeFilters
- **Path:** `apps/chat-app/src/features/crm/research/components/ResearchTypeFilters.tsx`
- **Kind:** react
- **Purpose:** Row of toggleable filter chips (company/contact/industry/location) for the research panel, driven by `RESEARCH_TYPE_FILTERS`.
- **Props:** `{ typeFilter: ResearchTypeFilter; onChange: (typeFilter: ResearchTypeFilter) => void }`
- **Variants/State:** active/inactive chip styling per selected filter
- **Uses:** crmPanelStyles, `RESEARCH_TYPE_FILTERS`

### researchTypes (getResearchTypeIcon / RESEARCH_TYPE_FILTERS)
- **Path:** `apps/chat-app/src/features/crm/research/components/researchTypes.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Exports `getResearchTypeIcon(type)` (returns a lucide icon element per research type) and the `RESEARCH_TYPE_FILTERS` array config (type/label/icon/ring class) used by `ResearchTypeFilters`.
- **Props:** `none` (module of helpers/constants)
- **Variants/State:** —
- **Uses:** lucide-react icons, `ChatResearchViewModel`

#### apps/chat-app/src/features/crm/shared

### CrmDataFreshness
- **Path:** `apps/chat-app/src/features/crm/shared/components/CrmDataFreshness.tsx`
- **Kind:** react
- **Purpose:** Small status strip showing live/stale freshness label, formatted updated-at date, snapshot version, and source for a CRM data feed.
- **Props:** `{ freshness: ChatCrmDataFreshness }`
- **Variants/State:** success (live) vs warning (stale) text color
- **Uses:** crmPanelStyles

### CrmEntityPanelShell
- **Path:** `apps/chat-app/src/features/crm/shared/components/CrmEntityPanelShell.tsx`
- **Kind:** react
- **Purpose:** Generic reusable shell for CRM entity list panels: search box, stat/before-list/after-search/footer slots, error banner, virtualized filtered list with loading/empty/no-results states, and optional drawer-open handling. Used by Locations/Offers/Properties/Units panels.
- **Props:** `CrmEntityPanelShellProps<T>` — `{ items: T[]; isLoading: boolean; error?: Error|string|null; loadingLabel: string; title: string; countLabel?: string; helperText?: ReactNode; searchPlaceholder: string; filterItems: (items,query)=>T[]; getItemKey; estimateSize; renderItem; renderDrawer?; drawerTitle?; drawerDescription?; drawerCloseLabel?; statSlot?; afterSearchSlot?; beforeListSlot?; footerSlot?; emptyTitle?; emptyDescription?; noResultsTitle?; noResultsDescription?; shellClassName?; listClassName?; scrollClassName? }`
- **Variants/State:** local `selectedEntity` state controls drawer open/close; debounced search query
- **Uses:** `ChatListPanelLoadingState`, `FilteringIndicator`, `VirtualizedFilterList`, `useDebouncedSearchQuery`, `EntityDrawer`, crmPanelStyles

### EntityDrawer / EntityDrawerSection / EntityDrawerSectionTitle / EntityDrawerDetailCard / EntityDrawerCustomFields
- **Path:** `apps/chat-app/src/features/crm/shared/components/EntityDrawer.tsx`
- **Kind:** react
- **Purpose:** Generic slide-in drawer primitive (`EntityDrawer<T>`) plus layout helpers used across all CRM entity drawers: section wrapper, section title, labeled detail-card row, and a custom-fields section renderer.
- **Props:** `EntityDrawerProps<T>` — `{ entity: T|null; title: (entity)=>ReactNode; description: ReactNode; closeLabel: string; onClose: () => void; children: (entity)=>ReactNode }`; `EntityDrawerDetailCard` takes `{ icon, label, value, valueClassName? }`; `EntityDrawerCustomFields` takes `{ fields: CustomFieldEntry[]; icon }`
- **Variants/State:** drawer open state derived from `entity !== null`
- **Uses:** `Drawer`/`DrawerContent`/`DrawerHeader`/`DrawerTitle`/`DrawerDescription`/`cn` (ui-kit primitives), crmPanelStyles, lucide-react `X`

#### apps/chat-app/src/features/crm/units

### UnitsPanel
- **Path:** `apps/chat-app/src/features/crm/units/Panel.tsx`
- **Kind:** react
- **Purpose:** CRM rental-units panel: searchable virtualized list of `UnitCard`s, footer freshness indicator, drawer rendering `UnitDrawerContent`.
- **Props:** `{ canSelectUnit?: (unitId: string) => boolean; onSelectUnit?: (unitId: string) => void }`
- **Variants/State:** none
- **Uses:** `CrmEntityPanelShell`, `CrmDataFreshness`, `UnitCard`, `UnitDrawerContent`, `useUnitsPanelData`, `filterUnits`

### UnitCard
- **Path:** `apps/chat-app/src/features/crm/units/components/UnitCard.tsx`
- **Kind:** react
- **Purpose:** Card for a rental unit: unit number, status badge, parent property, rent, and bed/bath/sqft stats, with open/select-chat actions.
- **Props:** `{ unit: ChatUnitViewModel; onOpen: () => void; onSelectChat?: () => void }`
- **Variants/State:** status badge via `UnitStatusBadge`
- **Uses:** crmPanelStyles, `UnitStatusBadge`, lucide-react icons

### UnitDrawerContent
- **Path:** `apps/chat-app/src/features/crm/units/components/UnitDrawerContent.tsx`
- **Kind:** react
- **Purpose:** Detail drawer body for a rental unit (not fully read, but paired with `UnitCard`/`UnitsPanel` following the same drawer-content pattern as other CRM entities — header, snapshot, detail cards).
- **Props:** `{ unit: ChatUnitViewModel }`
- **Variants/State:** —
- **Uses:** `EntityDrawerSection`/`DetailCard`/`SectionTitle`, crmPanelStyles (inferred from sibling drawer-content files)

### UnitStatusBadge
- **Path:** `apps/chat-app/src/features/crm/units/components/UnitStatusBadge.tsx`
- **Kind:** react
- **Purpose:** Small colored status pill for a rental unit's status (e.g. occupied/vacant), mirroring the LocationStatusBadge/OfferStatus pattern used elsewhere in this CRM feature set.
- **Props:** `{ status: ChatUnitViewModel["status"] }`
- **Variants/State:** color/label per status value
- **Uses:** crmPanelStyles
