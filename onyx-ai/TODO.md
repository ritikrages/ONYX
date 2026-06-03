# TODO

## Phase 1: Replace /home implementation with uploaded Onyx dashboard
- [ ] Inspect current /home pipeline (home/page.tsx, ONYXDashboardFoundation, ONYXDashboardApp).
- [ ] Move `onyx-dashboard.jsx` into `src/components/onyx/views/onyx-dashboard-foundation/ONYXDashboardApp.tsx` as default export `ONYXDashboardApp.tsx`.
- [ ] Update `ONYXDashboardFoundation.tsx` to render only `<ONYXDashboardApp />` (no legacy wrappers).
- [ ] Update `src/app/home/page.tsx` to render only:
  - [ ] `<RequireOnyxAuth>`
  - [ ] `<ONYXDashboardFoundation />`
- [ ] Remove / bypass `OnyxAuthenticatedLayout` usage on /home.
- [ ] Remove scroll-lock styles only where necessary (ensure natural scrolling).

## Phase 2: Verify
- [ ] Run lint/build.
- [ ] Run dev server and confirm `/home` shows exact imported UI (no duplicate sidebars/orbit systems).

