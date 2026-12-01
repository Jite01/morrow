# Morrow Bank — Project Handoff

Date: September 26, 2026

## Current status

The data foundation and requested Move Money phase are implemented. The first audit-driven web-product refactor is also underway. The active implementation specification is [PRODUCT_REBUILD_SPEC.md](./PRODUCT_REBUILD_SPEC.md); it is the ordered source for the remaining work.

The current direction is a routed Morrow web product: a connected public product site, a distinct simulated access/onboarding boundary, and deep-linkable authenticated app pages. The visual identity remains grounded in the Brand Brief: Ink and Warm Paper structure, Daybreak Blue for actions, Field Green for savings/positive states, and restrained media that explains the product.

## Completed

- Replaced the custom absolute Babel system-path build with the local Vite build pipeline in `scripts/build.mjs`.
- Added `src/fixtures.js` as the shared fictional source of truth for:
  - customer and reporting period
  - accounts and balances
  - transactions
  - savings goals
  - cards
  - investment holdings
  - credit facts
  - loan configuration
  - scheduled movement and recurring expenses
- Added `src/financial.js` with helpers for:
  - available balance
  - goal progress and remaining amount
  - cash-flow totals
  - amortizing loan payment
  - loan interest
  - summed fixture values
- Added `scripts/verify-financials.mjs` and the `npm run test:financials` script.
- Updated the active product surfaces to read displayed financial values from the fixture and helpers, including overview, accounts, goals, cards, investing, credit, borrowing, insights, transaction period labels, and transfer/goal modal values.
- Added fixture-backed trend and date values where the active UI displays them.
- Added the Move Money flow from `AUDIT_ADDENDUM.md`:
  - external account entry for nickname, routing number, account number, and Checking/Savings/Prepaid type
  - local-storage persistence and destination selection for saved external payees
  - internal/external destination labels in review and confirmation
  - receipt reference, amount, destination, and timestamp
  - successful sub-$500 prepaid-card transfer
  - large external-bank transfer Pending → Reversed outcome
  - suspicious-activity alert, face-verification prompt, restricted-session overlay, and retry path
  - persisted transfer history surfaced in Move Money and Transactions
- Added the first web-product foundation from the audit:
  - addressable public routes for Banking, Savings, Cards, Investing, Credit, Borrowing, Security, and Help
  - `/sign-in` and `/open-account` simulated access paths with explicit fictional-demo framing
  - addressable `/app/*` routes with browser history, Settings, and Sign out
  - working public mobile navigation and public product links
  - removal of unsupported 24/7-support, security-check, soft-pull, and approval implications
  - removal of the misleading balance overlay from the lifestyle photo
  - keyboard focus baseline and live toast semantics
- Added [PRODUCT_REBUILD_SPEC.md](./PRODUCT_REBUILD_SPEC.md) with prioritized P0/P1/P2 demands, route map, language rules, and definition of done.
- Reintroduced the user-approved `morrow.jpg` as human context with a measured responsive phone-screen treatment. The photo carries no customer balance or critical financial copy.
- Added responsive fixture-backed product-proof modules for Banking, Savings, Cards, Investing, and Security, replacing generic decorative proof with original UI artifacts.
- Added restrained entrance/hover motion with a reduced-motion fallback. Visual verification confirmed the photo composition at 390px and the product stages at mobile and desktop sizes.
- Added dedicated public Credit and Borrowing proof stages using the fixture-backed credit snapshot and amortizing loan calculation; both carry explicit demo/illustrative labels.
- Changed section labels with no destination from fake buttons to static text, removing several misleading affordances across accounts, cards, investing, insights, and credit.
- Added the human-media stock review requested by the user: a page-by-page media needs map, curated Unsplash/Pexels candidate links, Revolut-inspired structural observations, and an asset-level rights/release checklist in [`media-research/`](./media-research/).
- Added [`media-research/bank-reference-scrape.md`](./media-research/bank-reference-scrape.md): direct public links to inspirational Revolut, Monzo, Capital One, and SoFi media systems.
- Reworked the public product-page system. Banking, Savings, Cards, Investing, Credit, Borrowing, Security, and Help now have product-specific public copy, fixture-backed UI proof, a practical three-step sequence, explanatory product detail, and a truthful destination into the demo rather than the old sparse repeated hero/bullet template.
- Added `/reference-board`, a separate commentary surface that hotlinks a curated Revolut/Monzo subset from the original hosts, labels each source, and places criticism beside each reference. The same source-linked editorial modules now appear on public product pages; they remain visibly labeled as external references. Capital One and SoFi are not implemented.

## Verification

Before the final small fixture-backed date/trend cleanup, these checks passed:

- `npm run test:financials`
- `npm run build`
- Browser smoke test against the preview:
  - public homepage rendered
  - authenticated dashboard rendered
  - transactions search, drawer, and empty state worked
  - existing transfer three-step flow worked
  - goal modal worked
  - card freeze worked
  - investment range changed
  - borrowing slider changed
  - mobile authenticated drawer opened

The final Phase 1 checks and the Move Money browser flow have now been rerun successfully.

Move Money browser verification covered:

- saved `Wise Travel Card` as a Prepaid / Reloadable Card
- persisted and reselected its masked account number
- completed the prepaid transfer and generated a receipt/reference
- sent a large `Northstar Checking` external transfer
- observed Pending, Reversed, security alert, face-verification prompt, verification completion, and Reversed transaction history

## Important data decision

The visible transaction fixture totals `$623.26` in spending and `$2,216.74` net cash flow. This replaces the audit-era displayed `$1,624.32` spending and `$1,426.80` cash-flow figures so the active UI now derives from the visible fixture rather than preserving contradictory hardcoded values. The two goal balances total `$4,105.00`; the savings account remains `$4,355.76`, leaving unallocated savings explicit rather than incorrectly labeling all savings as goal-funded.

## Deferred

These remain active next-phase work; do not treat the current routed foundation as project completion:

- deeper server-owned persistence and real authentication/session boundaries
- true account-balance mutation and server-side transfer authority
- cancellation, insufficient funds, unavailable account, and other broader transfer states from the audit’s later core-state phase
- accessibility hardening for modal focus trapping, live announcements, and keyboard restoration
- one shared mutable demo store so transfers, goals, cards, and transaction history reconcile across pages
- remaining dead authenticated controls, including support articles, card wallet/controls, statements, and credit history
- broader public product-page proof using original UI rather than generic decorative stills (first tranche complete across Banking, Savings, Cards, Investing, Credit, Borrowing, and Security; deeper walkthroughs remain)
- human media across the public Banking, Savings, Cards, Investing, Credit, Borrowing, Security, and Help sections; candidates are researched but not approved or shipped

These requirements are documented in `AUDIT_ADDENDUM.md` and belong to Move Money.

## Ordered next steps

1. Establish one mutable demo store and reconcile transfer, goal, card, and transaction states across refresh and route changes.
2. Finish the P0/P1 dead-control and accessibility sweep: modal focus trap, statements, support articles, card wallet/replacement states, credit actions, and transaction filters.
3. Import only user-approved human images after the rights checklist is complete, then add the responsive editorial modules and verify 390px, 768px, 1024px, and 1440px captures for each public route.
4. Rerun `npm run test:financials`, `npm run build`, browser smoke tests, and responsive captures.

## Checkpoint — September 26, 2026

- Latest verified build: `npm run build` passed.
- Latest verified financial checks: `npm run test:financials` passed.
- Latest verified build includes Credit and Borrowing public media stages and static treatment for non-destination section labels.
- Latest responsive captures: `/credit` at 1440px and `/borrowing` at 390px; both rendered without overflow or overlap.
- Current preview for this resumed checkpoint: `http://localhost:4178/`.
- Verified responsive captures: homepage at 390px and 1440px; Savings at 390px; Cards at 1440px; human-context photo at mobile; settled product-media animation.
- Preview currently available at `http://localhost:4177/` in the active preview session. Existing stale previews may also occupy `4173`–`4176`; use `4177` for the build started during this checkpoint.
- Online research was used only for implementation patterns and licensing reference. No watermarked or unverified stock image was added. `morrow.jpg` remains the only approved photographic asset.
- Latest public refactor verification: `npm run test:financials` and `npm run build` passed. Settled visual captures of `/savings` at 1440px and `/cards` at 390px confirmed the richer public-page hierarchy and no mobile overflow.
- Current preview for the public refactor: `http://localhost:4180/`.
- Reference board: `http://localhost:4180/reference-board`.
- Stock review folder added: [`media-research/README.md`](./media-research/README.md), [`stock-candidates.md`](./media-research/stock-candidates.md), and [`rights-checklist.md`](./media-research/rights-checklist.md). 
- `PRODUCT_REBUILD_SPEC.md` is the ordered demand list. Read it together with `AUDIT_REPORT.md`, `PRODUCT_BRIEF.md`, `BRAND_BRIEF.md`, `MEDIA_PLAN.md`, and `.agents/skills/frontend/SKILL.md` before the next substantial phase.
