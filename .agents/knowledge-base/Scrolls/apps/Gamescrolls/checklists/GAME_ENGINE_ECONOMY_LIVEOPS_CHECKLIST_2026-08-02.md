# Game Engine Economy And LiveOps Checklist

Status: active
Created: 2026-08-02
Feature lane: wallet/inventory, auction house, loadouts, guilds, economy-to-session integration, live operations, and tenant-safe proof
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns the built-but-underused game economy and live-service loop. It assumes in-game play money only. If real money is intended, stop and rescope for payments, refunds, chargebacks, KYC, PCI, and compliance.

## Checklist

### P0 - Economy Safety Proof

- [ ] Prove wallet, inventory, auction, loadout, and guild mutations against real Postgres with game migrations applied.
- [ ] Prove partial rollback for bid and buyout failures.
- [ ] Prove race guards for wallet balance, inventory quantity, auction status, and conflict mapping.
- [ ] Prove cross-tenant negative paths with real database scope, not only in-memory fake tests.
- [ ] Confirm dormant RLS status and app-layer predicates remain documented until repo-wide RLS activation.

### P1 - Economy UI

- [ ] Decide route shape for economy surfaces under `/game` and update route contracts/readiness as needed.
- [ ] Add wallet and inventory UI.
- [ ] Add auction house browse/create/bid/buyout/cancel/settle UI.
- [ ] Add loadout slot/equip/unequip/active-loadout UI.
- [ ] Add guild roster/join/leave/role-management UI.
- [ ] Surface `409`, `404`, `429`, and permission errors honestly in the UI.

### P1 - Economy-To-Session Integration

- [ ] Define generated contract shapes for loadout effects on session startup.
- [ ] Validate owned items before applying them to a session.
- [ ] Apply loadout/item effects through Kotlin authority and Go/Rust deterministic paths as appropriate.
- [ ] Add replay coverage proving economy-derived session effects are deterministic.
- [ ] Add browser proof that loadout selection changes gameplay in a visible, authorized way.

### P2 - LiveOps

- [ ] Add title publishing and rollback workflow.
- [ ] Add asset rollback/deprecation workflow.
- [ ] Add economy operation audit trail for player-affecting changes.
- [ ] Add incident runbook for broken title, broken asset, bad economy mutation, and replay mismatch.
- [ ] Add operator-visible metrics for sessions, errors, conflicts, economy operations, and title publishes.

## Exit Gate

- [ ] Real Postgres proof covers money paths and tenant boundaries.
- [ ] Economy UI covers wallet, inventory, auction, loadout, and guild operations.
- [ ] Loadouts/items affect gameplay through explicit generated contracts.
- [ ] LiveOps runbooks and audit trails exist before promotion.
