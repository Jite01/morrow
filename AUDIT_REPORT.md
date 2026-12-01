# Morrow Bank — Independent Product, UX, Visual & Technical Audit

Audit date: September 26, 2026  
Scope: existing repository and rendered product only  
Method: source inspection, local preview, 1440px and 390px rendered captures, browser interaction smoke test, supplied-asset inspection

No application source was changed during this audit. This report is the requested audit output and does not contain implementation code.

## Executive Summary

Morrow currently is a polished single-page React simulation with two modes: a public marketing homepage and an authenticated-looking banking dashboard. The strongest parts are the visual system, the public-to-app transition, the core dashboard hierarchy, responsive layout work, transaction inspection, transfer modal, goal modal, card freeze state, investment range control, and coherent synthetic U.S. consumer-finance vocabulary.

It is not yet a complete financial product foundation. The public site is a static homepage rather than an ecosystem of connected product pages. Several visible controls are decorative or dead. The app has no URL routing, authentication boundary, onboarding, persistence, backend, account provisioning mechanism, or settings implementation. Many financial actions stop at a toast or visual state rather than changing shared financial data.

The highest-risk issue is not visual. Several displayed figures do not reconcile with the visible transaction data or with one another. The transfer flow accepts arbitrary amounts without validation, describes a cancellation capability that is not present, and confirms a hardcoded `$250.00` regardless of the amount entered. The borrowing calculator uses a simple-interest-like formula while presenting an APR and repayment estimate. These issues undermine trust in a product whose primary job is to make money understandable.

The best next phase is a focused foundation pass: establish stable build/runtime architecture, normalize synthetic financial data into one source of truth, replace dead controls with deliberate routes or disabled states, add a simulated individual onboarding/session boundary, and then deepen the core banking, transfer, savings, cards, support, and document flows. Broad product-page expansion and additional lifestyle media should follow that foundation.

## Audit Evidence

- `npm run preview -- --host 127.0.0.1` served the existing built product successfully.
- Rendered captures were inspected at 1440px desktop and 390px mobile widths.
- The public homepage, authenticated dashboard, mobile app drawer, transaction detail, empty transaction search, transfer flow, goal flow, card freeze, investing range control, and borrowing slider were exercised in a browser session.
- The supplied `morrow.jpg` is a 3840×2160 JPEG showing a woman holding a phone with a bright green screen.
- `premium_photo-1682104376321-63afb07e8f97.jpg` is a 1170×780 image with repeated Unsplash+ watermarking and is treated as reference-only.

## Current Architecture

### Repository structure

The repository is small and understandable:

- `src/main.jsx` contains the entire React application, data constants, components, page views, local state, modals, and the application mode switch.
- `src/styles.css` contains the complete visual system, responsive rules, component styling, and reduced-motion rule.
- `index.html` is the Vite entry document.
- `scripts/build.mjs` creates a static `dist/` build by transforming JSX with Babel, copying CSS and React UMD files, and rewriting the entry HTML.
- `package.json` and `package-lock.json` define React, React DOM, Babel, and Vite dependencies.
- `morrow.jpg` and `premium_photo-1682104376321-63afb07e8f97.jpg` are present at the project root but are not referenced by the application.
- There is no `public/` asset directory, route configuration, test suite, server, API, database schema, environment configuration, or account data layer.

### Component and state model

The application has useful shared primitives: `Icon`, `BrandMark`, `Button`, `Badge`, `CashFlowChart`, `GoalProgress`, `CardVisual`, `PageHeader`, `SectionHeader`, and `TransactionRow`. This is a reasonable foundation for a small simulation.

The application is also concentrated in one 225-line JSX file with many dense one-line page components. This is acceptable for a prototype, but it creates real maintenance and correctness risks as soon as data, routes, auth state, and shared financial state are introduced. Page-level hardcoded data is repeated instead of being modeled as shared accounts, goals, holdings, liabilities, and transaction records.

`App` uses a local `mode` state of `public` or `app`. Both “Sign in” and “Open an account” simply set the mode to `app`. `AppShell` uses local `active` navigation state and local modal/card/toast state. A refresh returns to the public page. There is no server/client boundary and no session boundary.

### Build and runtime architecture

The application currently uses a custom static build instead of Vite’s normal React build path. The build script imports the JSX transform from the absolute host path `/usr/share/nodejs/@babel/plugin-transform-react-jsx/lib/index.js`. That makes the build environment-dependent even though the package is listed in `package.json`. A clean machine without that system path may fail to build.

The build also converts the application to a global React/React DOM UMD page and copies those runtime files into `dist/`. This can be a valid deliberate static-export strategy, but it is not explained in the repository and the `dev` script still points at Vite’s native transform path. Build, development, and preview therefore do not share one clearly documented pipeline.

There is no automated validation command beyond the build. There are no unit tests for financial arithmetic, interaction tests, accessibility checks, route checks, or screenshot regression checks.

## Current Product Experience

### Public experience

The homepage contains:

1. A compact header with Morrow Bank mark, Products, How it works, Trust & security, Learn, Sign in, Open an account, and a mobile menu icon.
2. A hero with the headline “Your money, ready for what’s next,” a clear product sentence, two calls to action, a CSS-built phone/dashboard composition, cash-flow proof, and card-control proof.
3. A product-family strip for checking, savings, cards, investing, and credit.
4. A three-card product section for savings/goals, everyday banking, and cards.
5. A two-column proof section for cash flow and three practical product benefits.
6. A dark trust band covering card controls, account alerts, and human support.
7. A final account-opening CTA and footer.

The hero succeeds at communicating what Morrow is and what it does. The dashboard artifact makes the product more credible than a lifestyle-only hero. It communicates an everyday U.S. personal-finance customer through checking, savings, payroll, bills, cards, and goals. The visitor can identify a clear next action.

The public experience does not yet communicate the full product ecosystem as navigable products. “Products” is only an anchor to one section. “Learn” and the footer “Help” point to `#learn`, which does not exist. Product-card links such as Explore savings, Explore checking, and See card controls do not navigate. “See how it works” has no behavior. The homepage therefore reads as a strong concept landing page rather than a complete public financial company website.

### Authenticated experience

The authenticated shell includes:

- Overview: total available money, checking, savings, investing, cash flow, quick actions, primary card, recent activity, goal progress, and rent obligation.
- Accounts: checking, savings, investing, current/pending/available figures, direct deposit, statement link, and checking activity.
- Transactions: search, category filter, row detail drawer, status labels, and an empty search state.
- Move money: transfer entry point, scheduled movement list, and transfer modal.
- Goals: emergency fund, home repairs, progress, dates, and create-goal modal.
- Cards: primary debit card, freeze/unfreeze state, digital wallet prompt, spending controls prompt, and activity.
- Investing: portfolio value, range tabs, chart, recurring-investment toggle, holdings, and risk disclosure.
- Credit: score, score range, score factors, and utilization alert.
- Borrowing: amount slider, term options, payment estimate, APR/interest presentation, and repayment steps.
- Insights: spending bars, recurring expenses, and an emergency-fund recommendation.
- Help & support: article search field, topic tiles, and popular-help rows.
- Settings: exposed in navigation but not implemented; it falls through to the support page.

The authenticated overview has the strongest product quality. At 1440px it has an intentional left navigation, strong financial hierarchy, and enough information density to feel operational. At 390px the balance, action, and cash-flow hierarchy remains readable. The mobile drawer is functional and visually coherent.

The shell is still a view switcher rather than an application. There are no deep links, browser history states, refresh-safe page states, persistent data, sign-out behavior, profile menu behavior, notifications, search overlay, documents, security center, or account-detail navigation.

## Brand / U.S. Market Fit

Morrow feels more like a credible U.S. consumer-finance product than a generic SaaS dashboard. The vocabulary is generally correct: checking, savings, available to spend, direct deposit, statement, transfer, credit score, APR, holdings, recurring expenses, and personal loan estimate. Synthetic merchants and payroll data feel plausible, and the visual language is calm, operational, and not crypto-, travel-, or trading-led.

The public and authenticated experiences share the same mark, palette, typography direction, icon system, card treatment, and plainspoken tone. The dark ink, muted green, warm paper, amber, and restrained blue are consistent with the brand brief. The dashboard uses numbers as primary information rather than decorative metrics.

The product is currently a mixture of mature fintech homepage and credible banking dashboard. The dashboard is closer to a believable bank product; the public side is thinner because it has no actual product pages, transparent fees/rates, security center, help center, documents, or account-opening path.

Trust is weakened by unsupported or currently unimplemented assertions:

- “Human support, 24/7” is shown publicly, but the support experience only contains static help content and no support conversation or availability model.
- “Your account is secure” and “Last checked just now” appear in the sidebar without a security check implementation.
- “Checking your options won’t affect your credit score” is presented as a factual lending claim without a real soft-pull model or qualification.
- “VantageScore 3.0” suggests a real scoring source, while the score is hardcoded and not connected to a data source.
- “Morrow U.S. 500 ETF” looks like a product/security name and should be explicitly labeled synthetic/demo if it is not a real offering.

There are no badges, testimonials, partnerships, FDIC claims, approval guarantees, or regulatory seals. 

## Information Architecture

### Current structure

The public navigation exposes four anchors: Products, How it works, Trust & security, and Learn. Only the first three resolve to existing sections. It does not expose banking, savings, cards, investing, credit, borrowing, support, or account access as distinct customer destinations.

The authenticated navigation exposes ten primary items split into “Your money” and “Plan ahead,” plus Help & support and Settings. This is a reasonable application grouping, though Credit and Borrowing are separated even though their customer journeys overlap. Accounts and Transactions are clear. Move money and Goals are clear. There is no visible Security Center, Documents/Statements, Profile, or Notifications destination despite the product brief naming them as part of the ecosystem.

The “Personal” label in the authenticated top bar is useful, but there is no public audience structure. Business is not implemented, which is correct for the scope; the product should not invent a business onboarding flow.

### Structural directions for analysis

The audit prompt asks for possible directions without silently selecting a winner:

1. **Task-first public navigation:** Products opens a structured list for Checking, Savings, Cards, Investing, Credit, Borrowing, and Tools; How it works, Security, Help, and Open an account remain direct destinations. This best matches customer intent and product breadth, but increases page and content requirements.
2. **Audience-first navigation:** Personal is the active audience with the personal product family underneath; Business can exist as a high-level “For business” information page with contact/interest capture only, explicitly stating that business onboarding is not available. This clarifies future positioning but risks adding an audience distinction before the business product exists.
3. **Hybrid ecosystem navigation:** Keep a concise public header, use Products as a mega-menu or popover for the personal product family, and keep Security, Learn, and Help as utility destinations. Add a quiet Business entry only when there is enough business content to justify it. This preserves a calm homepage but requires a well-designed menu and strong product pages behind it.

The current one-page anchor structure is the least capable of expressing Morrow’s stated breadth. Any direction should preserve literal customer language and avoid clever product sub-brands.

## Visual / Media Assessment

The visual composition is coherent and comparatively strong for a first product pass. The homepage uses original CSS-built UI, an original card render, a custom cash-flow chart, a goal progress object, and a money-flow illustration. This follows the media plan’s preference for product proof over decoration. The public page has a clear rhythm: promise, product proof, practical explanation, trust, CTA.

The main visual weakness is not poor design; it is missing media roles. The page has no human context, no responsive photographic crop, no actual phone/device asset system, no static or animated UI walkthrough, no supporting product pages, and no trust/security illustration beyond the small icon rows. The CSS phone is effective as a hero proof object, but it cannot substitute for the P0 media system specified in `MEDIA_PLAN.md`.

The authenticated app appropriately uses almost no photography. It relies on interface components, charts, icons, status labels, and a card object. That is the correct media choice for operational surfaces.

The visual system should preserve:

- calm ink/green/paper contrast;
- readable balances and operational hierarchy;
- original charts and card objects;
- synthetic initials instead of unlicensed merchant logos;
- restrained motion and reduced-motion treatment;
- live text outside imagery.

The decorative orbit lines and pastel backgrounds are restrained enough to remain acceptable, but they should not expand into a generic decorative system that competes with financial proof.

## Photography Assessment

`morrow.jpg` is a strong candidate asset for the intended human hero or a supporting “everyday money” section. It shows a person holding a phone toward the camera, with a clean bright-green screen that provides a practical replacement surface for approved Morrow UI. The 16:9 source is large enough for desktop crops. The subject is centered-right, the phone is left of the subject, and the image has enough surrounding room for a split composition.

The image does not automatically solve the current hero. The yellow/blue/red interior is more colorful and lifestyle-led than the current quiet Morrow palette, and the phone plus hand occupy the left-center area where a headline would normally sit. The safest composition is a two-column module with copy outside the photograph, or a phone/UI proof section below the opening promise. A hero use would require a deliberate crop and text-safe region rather than text laid over the photograph.

Layering Morrow UI onto the phone is feasible without editing the source photograph: preserve the JPEG untouched, place the UI as an absolutely positioned layer over the green display, and use a perspective transform plus a four-corner clip or mask. The implementation must provide a separate mobile crop, keep the phone readable at 390px, and preserve an accessible live-text explanation outside the image. The green-screen area should be measured against the original asset rather than assumed from an automatic center crop.

Before production use, confirm source provenance, license, model/property releases, and permission to modify the phone display through an overlay. The asset should not be treated as automatically cleared merely because it is present in the folder.

`premium_photo-1682104376321-63afb07e8f97.jpg` contains repeated Unsplash+ watermarking and should not ship. It is useful only as a reference for product/device imagery. It should not be cropped, retouched, or used as a placeholder that resembles a final asset.

## Authentication / Onboarding

### Current behavior

- Sign in is simulated by switching from public mode to the authenticated shell.
- Open an account does exactly the same thing.
- No email, password, passkey, MFA, verification, or account creation occurs.
- No session is persisted.
- Refresh returns to the public homepage.
- There is no sign-out control despite `AppShell` receiving an unused `onSignOut` prop.
- There is no secure subdomain, onboarding route, account creation record, or account-specific authorization boundary.

This is acceptable as a visual prototype, but it must be explicit in future demo framing. It is not an onboarding experience.

### Future requirements

The desired conceptual path is:

`morrow.com` → Open an account → `secure.morrow.com` → individual onboarding → account creation → authenticated Morrow experience.

For this project, a realistic simulation should include a small individual onboarding sequence: contact entry, password/passkey placeholder, consent/disclosure step, verification-in-progress state, account-created state, and entry to a provisioned demo account. It should essentially simulate KYC/AML.

The future architecture needs a server-owned session, an explicit account/user record, route protection, a demo/fictional environment flag, and clear copy that prevents simulated actions from being mistaken for real banking activity.

## Synthetic Account Provisioning

The current balances are constants in frontend source. That is acceptable for a static visual prototype but not as an administrative mechanism and not as a basis for private demo accounts.

Reasonable approaches:

1. **Server-side seed command:** an internal CLI or protected server script validates an account template and writes a complete user/account/goal/transaction/holding state to a database. It is simple and auditable for a small private population, but changes require trusted access to the environment.
2. **Single-use invite/provisioning token:** an admin creates a server-side invite tied to a named template; the browser submits only the token, and the server validates it and creates the account. This is useful for private demos, but requires expiry, replay protection, and careful logging.
3. **Environment fixtures:** a known demo environment loads seed data on startup. This is simplest for design reviews and automated screenshots, but it is not suitable for multiple private users or durable account state.
4. **Admin dashboard:** a protected internal interface selects a template and creates the account through server-side validation. This is the most usable long-term option but is more work than the project’s small population currently needs.

In every approach, the browser must not be trusted to submit a balance, and balances must not be stored in GitHub Secrets or exposed as a frontend administrative control. The conceptual flow should remain private provisioning mechanism → server validation → database record → account → initial financial state.

## Financial Data Integrity

### Consistent figures

- Morrow Checking available balance is `$4,286.42`.
- Accounts shows current balance `$4,412.16` and pending `$125.74`; these correctly reconcile to `$4,286.42`.
- Morrow Savings is `$4,355.76`.
- Checking plus savings correctly equals dashboard total available money `$8,642.18`.
- Investing holdings `$3,860.24 + $2,140.16 + $920.00` correctly equal portfolio value `$6,920.40`.
- Emergency fund `$3,420 / $5,000` reasonably rounds to 68%.
- Home repairs `$685 / $2,000` reasonably rounds to 34%.
- Dates such as Sep 24, Sep 28 rent, Sep 30 direct deposit, and Oct 1 transfer are internally plausible as fictional U.S. dates.

### Significant inconsistencies or semantic risks

1. **Cash flow does not reconcile.** The visible transaction set nets approximately `$2,216.74` when income and the listed outflows are combined. The homepage/dashboard presents September cash flow and balance change as `+$1,426.80`. If the transaction list is intentionally partial, the UI needs to say so; otherwise these figures conflict.
2. **Insights spending does not reconcile.** Insights shows September spending of `$1,624.32`, while the visible transaction set contains `$623.26` of listed outflows. The page presents the figure as a month total without explaining omitted transactions.
3. **Savings goals do not reconcile to the savings account.** The displayed goals total `$4,105.00` (`$3,420 + $685`), while Morrow Savings shows `$4,355.76`; the difference is `$250.76`. The scheduled contribution is `$250.00`, but it is not clearly separated from current goal balances, leaving `$0.76` unexplained.
4. **Goal timing is contradictory.** The emergency fund has `$1,580` left and a `$250` monthly contribution. The modal says this is about seven months, while the goal target is Dec 31, 2026 from Sep 24, roughly three months away. “On track” is not supported by the shown contribution amount and target date.
5. **Transfer confirmation is hardcoded.** The user can edit the amount, but the success state always says `$250.00` and the toast always says October 1. Confirmation should reflect the selected amount, source, destination, date, and recurring choice.
6. **Transfer timing is underspecified.** The flow says the transfer will use the “next available business day” but displays Oct 1 without a date selector. The result is not obviously the next business day from Sep 24.
7. **Transfer validation is absent.** Negative values, zero, malformed currency, amounts greater than available funds, and invalid source/destination combinations are not rejected. There is no insufficient-funds, failed, cancelled, or unavailable state.
8. **Borrowing math is mislabeled.** The monthly estimate is calculated as `amount × 1.085 ÷ 36`, which is a simple total-cost approximation. At `$12,000`, 8.50% APR over 36 months, an amortizing payment is approximately `$378.81` with approximately `$1,637.18` interest; the current simple estimate is `$361.67` and `$1,020.00` interest. Either label the current value as a deliberately simplified illustration or implement an amortization calculation.
9. **Card availability is unexplained.** The debit card shows `$2,140.66` available to spend while checking available balance is `$4,286.42`. If this is a card-specific control or reserved amount, the UI needs to explain its relationship to the checking balance.
10. **Credit claims lack data basis.** Score 742, +12 points, 24% utilization, and factor ratings are hardcoded without a credit account, balance, limit, or score history data model. They should be explicitly demo data and should not look like a real credit decision.

## Interaction Audit

### Working or substantially working

- Public Open an account and Sign in enter the authenticated shell.
- Authenticated primary navigation switches between the ten implemented views.
- Mobile authenticated menu opens, animates, and closes; selected navigation switches pages.
- Transaction search produces a real empty state; category selection filters the local records.
- Transaction rows open a detail drawer and the drawer closes.
- Transfer modal moves through Details, Review, and Confirm and produces a scheduled toast.
- Goal modal moves from Create a goal to Set your target and can close.
- Card freeze/unfreeze changes the visual card state, status text, and toast.
- Investment range buttons update the chart’s accessible range label; recurring investment toggles its local label/state.
- Borrowing amount slider updates the displayed amount and derived estimate.
- Reduced-motion CSS is present.

### Partial, dead, or misleading controls

| Control / area | Actual behavior | Severity |
|---|---|---|
| Public mobile menu | Visible at mobile width but has no click handler or menu content | P0 |
| Public Learn and footer Help | Point to missing `#learn` anchor | P0 |
| Public “See how it works” | No action | P1 |
| Public product-card links | Buttons have no action or destination | P1 |
| Topbar search, notifications, profile | Visually present with no behavior | P1 |
| Settings navigation | Sets `active` to `settings`, then falls through to SupportPage | P0 |
| Sidebar account row | Looks like a profile control but is not interactive | P1 |
| Account chevrons/routing details | No detail view or reveal | P1 |
| Download statement | No download or document view; only the overview quick action produces a generic toast | P1 |
| Transaction Filters button | No filter sheet or behavior beyond the separate category select | P1 |
| Cards Add a card | No flow | P1 |
| Digital wallet and Spending controls | Buttons do not open a state or detail | P1 |
| Card activity View all | No action | P2 |
| Investing Invest money | No action | P1 |
| Explore investments | No action | P1 |
| Credit history and Learn more links | No action | P1 |
| Borrowing term options | 48/60 month buttons do not change selection or calculation | P0 |
| Borrowing Check your options / View options | No application or eligibility state | P1 |
| Insights Review goal | No navigation or modal | P1 |
| Support search, topic tiles, popular help | Static controls; no search results, article, message, or escalation | P1 |
| Sign out | No visible control; `onSignOut` is unused | P0 |
| Created goal | Shows a toast but does not add a goal or change balances | P1 |
| Transfer completion | Visual success only; does not add a scheduled transaction or modify any data | P1 |

The product should either make these controls work, make their disabled/unavailable status explicit, or remove them until the destination exists. Silent dead controls are particularly damaging in a financial product because they make the customer uncertain whether an action was safe or recorded.

## Copy / Verbal Identity

The copy generally follows the brief: plainspoken, calm, U.S.-appropriate, and not overly promotional. Strong examples include “Move money,” “Give every goal a place to grow,” “Plan before you borrow,” “View details,” and “Review every detail before you confirm.” The public hero headline and authenticated greeting are structurally effective.

Patterns to correct:

- “Clear,” “whole picture,” “what’s next,” “useful,” and “confidence” recur across the homepage and app. They are compatible with Morrow but lose distinctiveness when repeated without a concrete financial fact.
- “Always in your hands,” “Trust is a product feature,” and “A better place to begin” are atmospheric claims; they need nearby observable proof or should be treated as campaign language.
- “Set it and keep it moving” is less precise than the surrounding banking language.
- “See what may be available” and “Your next step” soften the lending experience but do not identify what action happens when the user clicks.
- “VantageScore 3.0” needs source/demo treatment; “estimated APR” needs clear illustrative/eligibility context adjacent to the value.
- Transfer and goal confirmation copy promises capabilities that are not implemented, including cancellation and durable scheduled history.

Preserve the product’s ordinary financial vocabulary, short headings, explicit dates, and neutral treatment of spending. Do not replace it with more clever fintech slogans.

## Responsive / Accessibility

### Responsive findings

The rendered 1440px homepage and authenticated dashboard have good hierarchy, whitespace, and readable financial figures. The 390px public capture preserves the headline, CTA, trust row, and phone proof. The 390px authenticated dashboard preserves the balance, action, and cash-flow chart hierarchy. The mobile app drawer is a solid first-class adaptation rather than a compressed desktop sidebar.

The main responsive risks are:

- The public hero phone and floating proof cards are heavily scaled and positioned with negative offsets at narrow widths; they should be checked at 390px with longer localized copy and keyboard zoom.
- Large charts are visually readable but require a stable text summary on small screens and for chart failure.
- Transaction rows intentionally hide their chevron on very small screens, which is acceptable only if the whole row remains obviously actionable and focusable.
- The app drawer has no focus management or explicit `aria-expanded`/`aria-controls` relationship.
- The supplied hero photo has no responsive crop system because it is not integrated.

### Accessibility findings

Positive:

- Native buttons, inputs, selects, and links are used extensively.
- Search inputs have accessible labels.
- The main charts use `role="img"` and `aria-label`.
- Icon SVGs are marked `aria-hidden="true"` and meaningful labels are generally supplied by adjacent text or button labels.
- Frozen, pending, scheduled, and completed states use text, not color alone.
- The reduced-motion media query disables long transitions and animations.

Gaps:

- There is no consistent `:focus-visible` system. Form fields have custom focus treatment, but custom buttons, tabs, nav items, icon buttons, and rows do not have an explicitly designed visible focus state.
- The transfer and goal modals lack `role="dialog"`, `aria-modal`, labelled dialog relationships, focus trapping, Escape handling, and reliable focus restoration.
- Toasts are not `aria-live` regions, so scheduled transfer and freeze confirmation may not be announced to screen readers.
- Investment range tabs and toggle controls do not expose `aria-selected`, `aria-pressed`, or equivalent state semantics.
- The chart labels describe the chart generally but do not expose a text data summary, values, or a table fallback.
- The public mobile menu has an accessible label but no behavior, making it an inaccessible dead end.
- Many visually interactive cards and rows are buttons without explicit type attributes outside forms; this is low risk today but should be standardized.
- Support and document controls lack semantic destinations, so keyboard users encounter controls that do not produce an outcome.

## Media Plan Gap Analysis

| Requirement | Present | Partially present | Missing | Problem | Priority |
|---|---:|---:|---:|---|---|
| P0-01 homepage hero photograph and responsive crops |  |  | ✓ | Supplied candidate exists but is unused; no crop, rights, or alt-text system | P0 |
| P0-02 homepage/dashboard UI composition | ✓ |  |  | CSS-built phone and dashboard proof communicate the core idea | P0 complete for prototype |
| P0-03 primary debit-card render set |  | ✓ |  | CSS card front exists; no back, angled master, transparent render, or delivery set | P0 |
| P0-04 phone/device frame set |  | ✓ |  | One CSS phone exists; no reusable phone/desktop render system | P0 |
| P0-05 banking/spending UI demonstration |  | ✓ |  | Dashboard contains proof, but no public banking page or screen sequence | P0 |
| P0-06 savings goal UI/progress graphic | ✓ |  |  | Goal ring/progress and goal modal exist; no contribution history/media sequence | P0 complete for prototype |
| P0-07 authenticated dashboard state set |  | ✓ |  | Populated dashboard exists; loading, first-use, empty, alert, and restricted variants do not | P0 |
| P0-08 account/transaction visual system |  | ✓ |  | Rows, search, filter, and drawer exist; failed/cancelled/recurring/complete coverage is incomplete | P0 |
| P0-09 transfer status/receipt system |  | ✓ |  | Three-step modal and scheduled toast exist; failure, cancellation, insufficient funds, and receipt are absent | P0 |
| P0-10 card controls/digital-card states |  | ✓ |  | Freeze state exists; wallet, replacement, expired, compromised, and digital-card flows do not | P0 |
| P0-11 core icon/state library |  | ✓ |  | Shared custom icons exist; state-specific semantic coverage is incomplete | P0 |
| P0-12 trust/security illustration/control states |  | ✓ |  | Trust band and sidebar security copy exist; security center and observable controls do not | P0 |
| P0-13 static/video alternatives |  |  | ✓ | No video, poster, transcript, or step-sequence media | P0 |
| P1 product-page UI sets |  | ✓ |  | Auth pages cover some concepts, but public banking/savings/cards/investing/credit/borrowing pages do not exist | P1 |
| P1 transfer, savings, card walkthroughs |  |  | ✓ | No recorded or replayable walkthroughs | P1 |
| P1 investing/credit/borrowing diagrams |  | ✓ |  | App charts and panels exist; disclosures and complete flow diagrams are missing | P1 |
| P1 help/document/proof-of-account media |  |  | ✓ | Support only has static topic rows; no annotated UI or document preview | P1 |
| P2 brand film/lifestyle library/3D scenes |  |  | ✓ | Correctly deferred; not a first-release blocker | P2 |

The current product proves that original UI can carry the visual story. The next media investment should be P0 product/state coverage and the supplied hero candidate, not a broad lifestyle campaign.

## P0 Findings

1. **Financial figures are not governed by one coherent data model.** Cash flow, spending totals, goal totals, dates, transfer amounts, credit data, and loan math can contradict visible records. This is the most important product-trust problem.
2. **Core money movement has no validation or failure state.** There is no insufficient-funds, invalid amount, unavailable account, failed transfer, cancellation, or durable scheduled record.
3. **The public and authenticated experiences have no real navigation boundary.** Open an account and Sign in are identical mode switches; there is no onboarding, session, secure app boundary, or sign-out.
4. **Primary visible controls are dead.** The public mobile menu, Learn/Help anchors, Settings, transfer-term buttons, and several core product actions either do nothing or route incorrectly.
5. **The build path is not portable.** The custom script imports a Babel plugin from an absolute system path and relies on a static UMD export path that is not documented as the project architecture.
6. **The app has no persistent or server-owned state.** Every simulated financial action disappears on refresh and cannot provision a private account safely.
7. **Security/credit/lending claims exceed the implementation.** “Secure,” 24/7 human support, VantageScore, soft-pull language, and loan estimates need demo labels, qualification, or real simulated state behind them.

## P1 Findings

1. Create a public product architecture behind Products, including connected banking, savings, cards, investing, credit, borrowing, security, and help surfaces.
2. Add a real Settings/Profile/Notifications/Documents structure or remove those affordances until they exist.
3. Add durable simulated entities: accounts, current/available/pending balances, goals, scheduled transfers, transactions, cards, holdings, credit facts, and loan estimates.
4. Make goal creation, transfer completion, recurring investment, card controls, and loan options update shared state or explicitly present as demo-only previews.
5. Add modal semantics, toast announcements, focus management, state semantics for tabs/toggles, and accessible chart summaries.
6. Integrate the supplied human hero photo only after rights/provenance review, with responsive crops and layered UI treatment.
7. Add P0/P1 product-state media: transfer receipt, card controls, goal contribution, document preview, security controls, and static alternatives for motion.
8. Replace or qualify unsupported claims around support availability, security checks, score source, loan eligibility, rates, and approval.
9. Create a shared customer-data fixture so public UI previews, dashboard records, insights, goals, and transfers use the same fictional facts.

## P2 Findings

1. Add a broader editorial/help illustration library for statements, transfer timing, card replacement, and reading charts.
2. Add optional lifestyle photography for payday, savings planning, and ordinary financial-life context.
3. Add card delivery, credit-card, and material/color render variants only after product scope and identity decisions are final.
4. Add richer motion or short UI walkthrough videos only after the static flows are correct and accessible.
5. Add a real company/about/editorial surface only when there are real claims, real subjects, and rights-cleared content.
6. Refine repeated abstract copy after concrete product states and destinations are in place.

## Recommended Implementation Sequence

### Phase 1 — Reliability and data foundation

- Make the build and dev pipeline portable and documented; remove the absolute Babel system path.
- Establish shared typed or schema-validated fixture data for accounts, balances, pending items, transactions, goals, cards, holdings, credit, and loans.
- Define arithmetic helpers and tests for totals, pending/available balances, goal progress, loan payments, and cash-flow summaries.
- Add a clear demo-mode treatment so fictional data and simulated actions are not mistaken for real financial activity.

### Phase 2 — Core stateful journeys

- Implement transfer validation, source/destination rules, amount limits, insufficient funds, review, loading, pending, success, failure, cancellation, and scheduled-history states.
- Make goal creation and contributions update shared goal/account state.
- Make card freeze/unfreeze, replacement, wallet, and spending-control states explicit.
- Make investment range, recurring investment, credit facts, and borrowing terms use data-backed state.

### Phase 3 — Auth and private demo boundary

- Add simulated individual onboarding and a protected authenticated route.
- Add sign-in, sign-out, session restoration, verification-in-progress, account-created, and restricted states.
- Add a server-side or controlled fixture provisioning mechanism; never accept browser-supplied balances as authoritative.
- Keep Business as an informational direction only; do not implement business onboarding.

### Phase 4 — Information architecture and dead-control cleanup

- Choose and document one public navigation direction after comparing the tradeoffs above.
- Create real destinations for product pages, Security, Help, Documents, Settings, and Profile, or remove their controls until ready.
- Add URL routing and deep-link-safe state while preserving the calm app shell.
- Replace unsupported trust and lending claims with observable controls and nearby qualifications.

### Phase 5 — Accessibility and responsive hardening

- Add explicit `:focus-visible` styles, modal dialog semantics, focus trap/restoration, Escape behavior, live toast announcements, and tab/toggle state semantics.
- Add accessible chart summaries and non-chart fallbacks.
- Test 390px, 768px, 1024px, and 1440px with long text, empty states, error states, and keyboard-only navigation.
- Implement the public mobile menu and verify that all public anchors resolve.

### Phase 6 — Media system

- Confirm rights for `morrow.jpg`; integrate it only where it improves human context and preserve the original source file.
- Build responsive device/UI compositions, card render variants, transfer/goal/card walkthroughs, and P0 state posters.
- Keep the watermarked image out of production.
- Defer broad lifestyle campaigns and brand film until product proof and state fidelity are complete.

## Final Assessment

Morrow has a strong visual and product-direction base: it already feels like one calm consumer-finance company, and the rendered dashboard is more convincing than a collection of isolated cards. The audit does not recommend a visual reset or framework migration. It recommends making the current direction trustworthy: one data model, real state transitions, intentional navigation, a clear simulated-auth architecture, accessible controls, and media that proves the product’s most important jobs.

The product should preserve its current restraint and clarity while becoming more honest about what is simulated and more precise about what the numbers mean.
