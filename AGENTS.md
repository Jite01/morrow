AGENTS.md

Read First

Before substantial implementation work, read:

PRODUCT_BRIEF.md

BRAND_BRIEF.md

MEDIA_PLAN.md

.agents/skills/frontend/SKILL.md

These documents are the project's source of truth.

Authority

Use this hierarchy:

PRODUCT_BRIEF.md — product scope and customer model

BRAND_BRIEF.md — company identity, name, voice, and visual character

MEDIA_PLAN.md — media requirements and sourcing strategy

.agents/skills/frontend/SKILL.md — frontend design and implementation methodology

Existing project architecture — preserve where practical

Implementation judgment — only where the documents do not already decide the matter

Do not silently contradict these documents.
When requirements conflict, use the most specific applicable requirement and preserve consistency across the product.

Brand

The chosen company name in BRAND_BRIEF.md is the product's canonical name.
Use it consistently in:

page titles

navigation

copy

product surfaces

account UI

support

empty states

metadata

browser-visible branding

Do not invent alternate company names.
Do not create additional sub-brands unless BRAND_BRIEF.md explicitly supports them.
The product should feel American through realistic U.S. consumer-finance conventions and language, not superficial patriotic symbolism.

Reference Research

References are research sources only.
Extract useful patterns from them without reproducing:

source code

proprietary assets

logos

brand identity

distinctive copy

testimonials

card designs

screenshots as production assets

proprietary illustrations

The final product must have an independent identity.

Product Scope

The product is a fictional U.S. consumer financial platform.
The target experience includes:

everyday banking/spending

savings/goals

cards

transactions

money movement

financial insights

credit

investing

borrowing/lending

security

support

documents

The frontend is a realistic simulation.
Do not spend major implementation effort on real:

banking rails

payment processing

brokerage execution

lending infrastructure

KYC systems

financial integrations

regulatory infrastructure

Simulated functionality should still behave believably.

Media

MEDIA_PLAN.md is authoritative for media.
Prioritize product proof over decoration.
Prefer:

original UI

original charts/diagrams

original product/card renders

custom SVG/illustration

properly licensed photography

secondary editorial imagery

Do not use generic imagery when UI proof communicates the concept better.
Do not ship reference-site assets.
Do not disguise placeholders as production assets.

Financial Data

All financial data is fictional.
Use coherent synthetic:

names

merchants

balances

transactions

dates

goals

holdings

scores

loan examples

Maintain consistency between screens and flows.
Never expose real personal or financial information.
Do not create false:

testimonials

certifications

partnerships

approval guarantees

financial performance claims

regulatory claims

State Design

Major financial interactions should account for:

loading

empty

first-use

pending

scheduled

completed

failed

declined

cancelled

unavailable

insufficient funds

verification

restricted

frozen

compromised

expired

replacement

Never communicate critical state through color alone.

UX Scope Control

Do not overbuild merely because the product brief mentions a broad ecosystem.
Build the core customer experience deeply first.
Prioritize:

public homepage and core product story

authenticated financial dashboard

banking/account experience

transactions and money movement

savings/goals

cards

supporting financial products

secondary editorial/support surfaces

Avoid building many shallow pages simply to increase route count.

Architecture

Inspect the repository before changing technology.
Preserve useful existing architecture.
Create reusable systems for repeated patterns rather than page-specific duplicates.
Prefer:

shared components

shared design tokens

shared data structures

shared state patterns

reusable responsive media

reusable status components

Do not perform framework migrations without a clear technical reason.

Responsive Design

Treat mobile as a first-class product.
Validate around:

390px

768px

1024px

1440px

Do not simply scale desktop layouts downward.
Charts, financial figures, media, navigation, tables, forms, and product objects must remain usable.

Accessibility

Critical information must remain semantic and accessible.
Do not embed essential:

balances

rates

disclosures

instructions

status

transaction information

inside images.
Support:

keyboard navigation

visible focus

semantic controls

accessible labels

text equivalents for charts/video

sufficient contrast

reduced-motion behavior

Motion

Motion should communicate:

hierarchy

state changes

cause and effect

interaction feedback

Avoid:

perpetual decorative motion

excessive parallax

financial confetti

distracting ticker animation

pulsing that creates anxiety

animation that obscures financial information

Honor prefers-reduced-motion.

Evaluation

Do not declare completion solely because the application builds.
After implementation passes:

run the product

inspect rendered pages

inspect mobile and desktop

test core interactions

verify major states

compare against PRODUCT_BRIEF.md

compare against BRAND_BRIEF.md

compare against MEDIA_PLAN.md

Fix the largest structural, UX, visual, and consistency problems before minor polish.
The final result should read as one coherent company and product, not a collection of unrelated screens.
