# Floating mission bubble and official address

The body-mounted bubble used z-index 35 beneath the sticky account header at 40. Its configured layer is now 80, below dialogs. Drag bounds read the actual training header instead of the retired topbar. Hidden startup screens no longer give the position store a zero viewport height; opening Get Started clamps it to the visible header. No scroll listeners, trade schema changes or badge-source changes were introduced.

PaperPit's canonical origin is https://paperpit.vercel.app. The old Bantay host transfers browser visits with their path, query and hash. This is a client transfer rather than an unconditional HTTP redirect: unsaved account caches must finish their existing cloud sync before leaving the old origin. A bilingual notice explains this. Unreadable storage fails safely; `?paperpit-recovery=1` keeps the old address available for recovery. No records are deleted or moved through URLs. Users may need to sign in again on the new host with the same account.

## Validation

- Run `npm run build`: existing trade/account tests plus canonical-host, pending-save, storage failure, stacking and startup-bound regressions.
- At 360px, restore a top-edge saved bubble: it stays fully visible beneath the actual header. Check center hit-testing, scroll and tab switching.
- Drag to either edge, release, then refresh and Get Started: the saved edge and vertical position remain. Drag must not navigate; tapping opens Missions and hides the bubble there.
- Visit the old host with `#arena`: it opens PaperPit with that route. Pending old-origin progress delays transfer until cloud-saved; failed sync leaves it recoverable.
- Device checklist: physical iOS Safari and Android Chrome with expanding browser bars, landscape and keyboard open. Desktop emulation does not certify these physical-device checks.

Position persistence continues through the existing account preference and cloud save. Pending data on another cached account intentionally delays transfer until that account is saved. Server/API aliases and trusted auth origins remain available for recovery.
