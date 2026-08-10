# Kubernetes Local Validation Lane — Execution Checklist (2026-07-02)

Executes "Lane 1" (Terraform hygiene) and "Lane 2" (de-risk migration Phases 2–4
on the Docker Desktop cluster) from the 2026-07-02 scope-guard assessment.
Parent plan: `platform-runtime-infra-consolidated-checklist-2026-07-01.md` § "P1 -
Kubernetes, Argo CD, And GitOps Migration" (originally
`kubernetes-argocd-gitops-migration-checklist.md` + ADR 2026-06-18).

Context: the Docker Desktop kind cluster is healthy as of 2026-07-02 (see
`infra-drift-priority-fix-checklist-2026-07-02.md` item 4c). Everything here is
local-only and disposable; the Linode VPS/Compose path remains production. LKE
provisioning, remote TF backend, and Phase 5 cutover stay human-gated and are
OUT of scope.

## Lane 1 — Terraform hygiene (no billing, no cluster)

- [x] 1a. OpenTofu v1.10.6 installed to `~/.local/bin/tofu`
- [x] 1b. `tofu init -backend=false` + `fmt -check` (clean) + `validate` (**Success**) on `launch/env/infra/terraform` — first-ever syntax validation of `lke-cluster.tf`. Only warnings: pre-existing `linode_instance.ip_address` deprecations in `cloudflare-lb.tf` (6x, unrelated to LKE)
- [x] 1c. `lke_*` block added to `terraform.tfvars.example` (commented, defaults mirrored, billing-gate note)

## Lane 2 — local validation lane on the Docker Desktop cluster

- [x] 2a. Amended (README.md guardrail 'Local validation lane' + OPERATIONS.md section; production adoption bar explicitly unchanged) — Amend `.agents/knowledge-base/infra/kubernetes/README.md` + `OPERATIONS.md` guardrails: add an explicit *local validation lane* (manifests with a named local cluster target allowed; production adoption bar unchanged)
- [x] 2b. Authored at `launch/env/infra/helm/wa-aas-platform/` (Chart.yaml, values.yaml, workloads.yaml, ingress.yaml, _helpers.tpl + lane README). Digest-pin helper consumes `env/releases/<env>.json` digests (frontend app-shell + backend chat-gateway Deployments/Services/HPAs, ingress for the 4-host contract, config/secret refs; GHCR image defaults matching `compose.prod.yaml`)
- [x] 2c. Overlays done. NOTE: local overlay uses traefik/whoami stand-ins — ghcr.io/wa-aas/* images unpublished (remote is Oneandonlybenji/LC, release digests all empty) and kind containerd can't see docker-engine images (proven: ErrImageNeverPull). Real-image local run stays open; image-load path exists (`docker save | docker exec -i desktop-control-plane ctr -n k8s.io images import -`, node proven exec-addressable). Overlay values: `values-local.yaml` (local images), `values-prod-blue.yaml` / `values-prod-green.yaml` (color pattern per Model A)
- [x] 2d. `helm lint` clean (default + local); double-render diff empty for default, local, and prod-blue. Deterministic render: `helm lint` + `helm template` twice → identical output
- [x] 2e. Deployed to ns `wa-aas-local` (rev1 Ready) → `helm upgrade` (rev2, env change rolled out) → `helm rollback` to rev1 (rev3 'Rollback to 1', env restored). No legacy scripts involved. Deploy to a local namespace on docker-desktop; prove rollout AND rollback (`helm upgrade` → `helm rollback`) without legacy scripts
- [x] 2f. ingress-nginx installed (ns `ingress-nginx`; Desktop's kind cloud provider granted LoadBalancer IP 172.19.0.5). Host-split proven by in-cluster Host-header curls: `wa-aas.local`→frontend; `api.`/`events.`/`ws.wa-aas.local`→backend
- [x] 2g. Argo CD (stable manifests, ns `argocd`; applicationsets CRD needed `kubectl apply --server-side` due to annotation size). Admin access: `kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath='{.data.password}' | base64 -d` + `kubectl -n argocd port-forward svc/argocd-server 8083:443`; local-only, rotate/delete initial secret if the install outlives validation
- [x] 2h. `wa-aas-local` Application (auto-sync+selfHeal+prune) syncing `wa-aas-platform` from an in-cluster git origin (`local-dev/gitops-proof/` — pods cannot reach the WSL host network, so origin runs in-cluster; push via port-forward, Argo reads git:// — its resolver can't list refs over dumb HTTP). PROVEN: push 840e3bc → auto-synced (WHOAMI_NAME env updated in-cluster); manual `kubectl scale` 1→3 reverted to 1 by selfHeal. Open (prod-shape): app-of-apps root + pointing at the real GitHub remote with creds
- [x] 2i. CHARTS.md, WORKLOADS.md, OPERATIONS.md 'Current state', helm lane README, kubernetes README (local-dev entries) + consolidated-checklist P1 rows updated (TF-validate and chart-authoring rows closed; Argo CD row annotated PROGRESS). CONFIGURATION.md untouched — its expected surfaces are still accurate
- [x] 2j. Teardown: `helm uninstall wa-aas -n wa-aas-local; helm uninstall ingress-nginx -n ingress-nginx; kubectl delete application wa-aas-local -n argocd; kubectl delete ns wa-aas-local wa-aas-gitops gitops ingress-nginx argocd` (also in helm lane README for the chart part). Left RUNNING for now as the validation environment
