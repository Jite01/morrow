EXECUTE THE PRODUCT

Before coding, read:

AGENTS.md

PRODUCT_BRIEF.md

BRAND_BRIEF.md

MEDIA_PLAN.md

.agents/skills/frontend/SKILL.md

These files collectively define the product.
Do not begin by inventing requirements.

PHASE 1 — AUDIT

Inspect the current repository.
Determine:

existing application structure

framework

routing

components

styles

assets

data

dependencies

existing reusable work

unfinished or conflicting implementation

Do not replace working architecture unnecessarily.
Produce an internal implementation plan based on the repository and the project documents.
Do not create large amounts of code until the architecture is understood.

PHASE 2 — BRAND LOCK

Treat BRAND_BRIEF.md as the canonical identity.
Use its:

company name

voice

vocabulary

product naming

visual character

image direction

copy rules

throughout the application.
The brand should feel like a believable American consumer financial company.
Do not turn “American” into superficial Americana.
Do not introduce a different name, tone, or visual identity during implementation.

PHASE 3 — FOUNDATION

Establish the reusable frontend system:

typography

color tokens

spacing

layout

borders

radii

shadows

buttons

forms

navigation

cards

account components

transaction components

status components

charts

icons

responsive rules

motion rules

The public website and authenticated product must clearly belong to the same company.

PHASE 4 — CORE PRODUCT

Build the highest-value experience first.
Start with:

public homepage

authenticated dashboard

banking/account experience

transactions

money movement

savings/goals

cards

Then expand into:

investing

credit

borrowing

financial insights/tools

security

support

documents

editorial/company surfaces where justified by the product architecture

Do not create shallow routes merely to claim completeness.
Depth and coherence matter more than route count.

PHASE 5 — SIMULATED FLOWS

Implement believable frontend simulations.
At minimum, make representative flows function end-to-end:

Transfer

source → destination → amount → review → confirmation → pending/success/failure

Savings goal

create → target/date → contribution → confirmation → updated progress

Card control

active → freeze → frozen → unfreeze

Transactions

browse → filter/search → inspect → status/detail

Investing

portfolio → time range → holdings → recurring investment

Credit

score → factors → history → alert → explanation

Borrowing

calculator → review → offer/decision → repayment
The UI should behave like a product, even though there are no real financial rails.

PHASE 6 — PRODUCT STATES

Do not implement only happy paths.
Where relevant, support:

loading

skeleton

empty

first-use

pending

scheduled

success

failure

declined

cancelled

insufficient funds

unavailable

verification

restricted

frozen

compromised

expired

replacement

Make state changes understandable without relying only on color.

PHASE 7 — MEDIA IMPLEMENTATION

Use MEDIA_PLAN.md as the media specification.
Implement the P0 media system first.
Where possible, create media directly from the actual product being built:

UI renders

screen demonstrations

charts

diagrams

card renders

device compositions

state illustrations

SVG systems

Use licensed/approved photography only where the plan calls for it.
Do not use reference-site assets as production assets.
Do not invent random photography because a section looks empty.
Every major media element must have a role.

PHASE 8 — RESPONSIVE + ACCESSIBILITY

Treat responsive behavior as part of implementation, not post-processing.
Validate approximately at:

390px

768px

1024px

1440px

Check:

navigation

financial figures

cards

charts

media crops

forms

tables/lists

dialogs

product previews

CTA placement

Also verify:

keyboard interaction

focus states

semantic controls

accessible labels

chart/text equivalents

reduced-motion behavior

sufficient contrast

PHASE 9 — VISUAL EVALUATION

After the first complete implementation, inspect the actual rendered product.
Evaluate it against:

Brand

Does it actually feel like the company defined in BRAND_BRIEF.md?

American consumer context

Does it feel naturally U.S.-oriented through its language, products, financial conventions, and customer scenarios rather than through clichés?

Product

Does it feel like one mature financial ecosystem?

UX

Can a customer understand the hierarchy and next action?

Media

Does the media communicate something useful?

Visual quality

Are typography, spacing, imagery, cards, charts, motion, and UI states coherent?

Mobile

Does the mobile experience feel intentionally designed?

Completeness

Are major P0 requirements represented?
Fix the highest-impact problems.

PHASE 10 — FINAL PASS

Before declaring completion:

verify core routes

verify navigation

verify representative flows

verify responsive behavior

verify major states

verify P0 media requirements

verify brand consistency

remove accidental placeholders

remove unnecessary duplicated components

check for reference-site assets or copy

check that fictional financial data is consistent

check accessibility basics

Do not stop when the application merely builds.
Do not stop because all routes exist.
Stop when the result convincingly reads as a single, polished U.S. consumer financial product governed by the project's documents.
