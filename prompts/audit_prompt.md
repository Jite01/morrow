:::WritingBlock{variant="document" id="morrow-audit-v2" title="Morrow — Independent Product, UX, Visual & Technical Audit"}

MORROW — INDEPENDENT PRODUCT, UX, VISUAL & TECHNICAL AUDIT

PURPOSE

This is an audit.

Do not redesign, rewrite, refactor, or rebuild the product during this pass.

Do not make source-code changes unless they are required only to safely inspect or run the existing application.

The purpose of this pass is to understand what currently exists, compare it against the project's documented vision, identify contradictions and weaknesses, and produce a concrete implementation plan for the next phase.



---

1. READ THE PROJECT FIRST

Read:

AGENTS.md

PRODUCT_BRIEF.md

MEDIA_PLAN.md

.agents/skills/frontend/SKILL.md

BRAND_BRIEF.md 

main.jsx

styles.css

package.json

routing/configuration files

public/static assets

existing data files

environment/configuration files where safe to inspect

relevant components and utilities


Do not rely on main.jsx alone.

The objective is to understand the actual repository rather than reconstructing it from assumptions.


---

2. RUN THE EXISTING PRODUCT

Run the application locally.

Inspect the rendered result rather than relying only on source code.

Test:

desktop

mobile

navigation

public homepage

authenticated shell

every major navigation item

major buttons

modals

forms

state changes

responsive behavior


Record discrepancies between the source code and the rendered experience.


---

3. ESTABLISH WHAT CURRENTLY EXISTS

Create an inventory of the current implementation.

Document:

Public experience

routes/pages

navigation

sections

calls to action

product presentation

trust presentation

photography/media

footer

responsive behavior


Authenticated experience

pages/views

navigation

account information

transactions

money movement

savings

cards

investing

credit

borrowing

insights

support

settings/profile behavior


Technical behavior

Identify:

real state

local state

hardcoded data

navigation state

authentication state

persistence

API calls

database access

environment variables

client/server boundaries

simulated behavior

dead controls

incomplete flows



---

4. DO NOT ASSUME THE CURRENT PRODUCT IS CORRECT

Review the current implementation independently.

Do not automatically defend or preserve the agency's existing decisions.

Do not automatically implement the user's ideas either.

For each major issue, distinguish:

objective implementation problem

UX problem

brand problem

content problem

architectural problem

missing functionality

deliberate simplification that is actually reasonable



---

5. BRAND AND POSITIONING AUDIT

Evaluate whether Morrow currently feels like a credible U.S. consumer financial company.

Do not use superficial Americana as evidence.

Evaluate the feeling through:

language

product terminology

financial conventions

customer scenarios

information architecture

tone

visual restraint

product breadth

relationship between marketing and application


Determine whether the current experience feels:

like a complete financial institution

like a fintech startup landing page

like a banking application

or some mixture


Explain why using concrete evidence from the implementation.

Do not invent a new company name.


---

6. INFORMATION ARCHITECTURE AUDIT

Critically examine the current public navigation.

Specifically inspect:

Products

How it works

Trust & security

Learn


Determine:

what each label communicates

what is missing

whether the labels represent customer intent

whether the navigation exposes Morrow's actual product breadth

whether Personal and Business should exist as top-level audience distinctions

how Business could be represented without implying that business onboarding exists

whether current anchors/routes actually work


Pay particular attention to the distinction:

Personal

Morrow intends to support actual individual account onboarding.

Business

Morrow may present products/services for businesses, but business onboarding is not currently intended to be implemented.

Do not invent a business onboarding flow.

Do not copy another fintech's information architecture.

Produce a few possible structural directions only as analysis.

Do not select a "winner" without explaining the tradeoffs.


---

7. COPY AND VERBAL IDENTITY AUDIT

Evaluate the current wording.

Look for:

generic fintech language

repeated concepts

abstract claims

vague CTAs

excessive use of words such as "clear", "confidence", "whole picture", "what's next", "useful"

claims that should require substantiation

language that does not feel distinctly Morrow

terminology that may feel unnatural to U.S. consumers

places where concrete product language would communicate more effectively


Do not rewrite the entire site yet.

Identify the patterns that need to change.

Also identify copy that should be preserved because it is already useful or structurally effective.


---

8. VISUAL AND MEDIA AUDIT

Evaluate the actual visual composition of the public experience.

Do not frame this simply as:

"stills versus animation."

Instead evaluate the roles of:

human photography

product imagery

UI demos

card/product renders

charts

diagrams

motion

illustration

decorative graphics


Determine where media is currently doing real communication work and where it is merely filling space.


---

9. HUMAN PHOTOGRAPHY QUESTION

The project owner has supplied a candidate hero photograph of a woman holding a phone with a green screen.

Treat the photograph as a candidate asset, not an instruction to use it blindly.

Evaluate whether the image solves a current problem in the Morrow homepage.

Consider:

human context

trust

warmth

product relevance

composition

available negative space

crop flexibility

relationship to the brand

mobile crop

ability to integrate actual Morrow UI into the phone


The source photograph should remain untouched if used as a web asset.

Do not use generative image editing to recreate or replace the source photograph.

The intended technical direction is to preserve the original photograph and layer Morrow UI over the phone display.

Assess whether that approach is feasible in the existing frontend.


---

10. WATERMARKED REFERENCE ASSET

A second supplied image contains a watermark.

It is a visual reference only.

Do not include it in production assets.

Do not attempt to remove the watermark.

Use it only to analyze the desired category of product/device imagery.


---

11. PUBLIC HOMEPAGE AUDIT

Inspect every section of the current public homepage.

For each section answer:

What is this section trying to communicate?

Does it succeed?

Is it too abstract?

Is it product proof?

Is it repetitive?

Is the hierarchy strong?

Does it need photography?

Does it need actual UI?

Does it need a product render?

Does it need motion?

Should it exist at all?

What customer question does it answer?


Pay special attention to the hero.

Determine whether the current UI-only hero communicates:

1. who Morrow is


2. what Morrow does


3. who it is for


4. why the product is credible


5. what action the user should take




---

12. AUTHENTICATION AND ONBOARDING AUDIT

Document the current behavior of:

Sign in

Open an account

application state

authentication state

sign out

account creation

session persistence


Explicitly identify whether these are currently real, simulated, or absent.

The desired future architecture is:

morrow.com
     ↓
Open an account
     ↓
secure.morrow.com
     ↓
individual onboarding
     ↓
account creation
     ↓
authenticated Morrow experience

Do not implement this during the audit.

Determine what the current architecture would need to support it.

Do not invent a legally complete KYC/AML system.

Instead, identify the appropriate level of realistic simulation for this private product.


---

13. SYNTHETIC ACCOUNT PROVISIONING AUDIT

The product uses fictional balances and data.

The desired future capability is to provision private/demo accounts with predetermined starting state.

For example, a privately provisioned account might need to begin with a specific checking/savings/investment balance.

Evaluate architectural approaches for achieving this securely.

Important constraint:

Do not trust a balance supplied directly by the browser.

Do not place account balances in frontend source code as an administrative mechanism.

Do not recommend GitHub Secrets as a database.

Consider the conceptual architecture:

private provisioning mechanism
        ↓
server-side validation
        ↓
database record
        ↓
account
        ↓
initial financial state

The audit should compare reasonable implementation approaches and describe their tradeoffs.

The project may only have a small private user population.

Do not overengineer this into a production banking infrastructure.


---

14. FINANCIAL DATA CONSISTENCY AUDIT

Audit all financial figures for internal consistency.

Check:

balances

available balances

pending amounts

scheduled amounts

transaction totals

savings progress

goal dates

investment values

portfolio percentages

loan calculations

credit-score visualizations

account totals


Where numbers appear in multiple screens, verify that they logically agree.

Flag any case where the UI says one thing while the underlying data implies another.

Do not merely check arithmetic.

Check financial semantics as well.


---

15. INTERACTION AUDIT

Identify every interactive control that:

works correctly

partially works

changes visual state but not underlying data

is decorative but appears interactive

does nothing

navigates nowhere

performs an action that contradicts its label


Pay special attention to:

Sign in

Open an account

mobile menus

search

notifications

profile

cards

card controls

digital wallet

transfers

goals

investment range controls

borrowing terms

credit history

support

statements


Categorize each finding by severity.


---

16. APPLICATION ARCHITECTURE AUDIT

Determine whether the current implementation is still appropriate as a foundation.

Inspect:

component boundaries

state management

data architecture

routing

authentication boundaries

backend requirements

repeated UI

hardcoded data

page-level logic

modal architecture

error/state handling


Do not recommend a framework migration merely because another framework would be fashionable.

Recommend architectural changes only where the current structure creates a genuine problem.


---

17. TRUST AND CREDIBILITY AUDIT

Morrow is a financial product.

Inspect whether the interface accidentally creates false credibility through unsupported claims.

Check statements involving:

security

support availability

credit scoring

investments

APR

loan approval

financial performance

account protection

bank capabilities


Identify claims that need:

clarification

qualification

disclosure

removal

or an explicit fictional/demo treatment


Do not add fake regulatory badges, fake partnerships, fake testimonials, or invented institutional claims.


---

18. RESPONSIVE AND ACCESSIBILITY AUDIT

Inspect desktop and mobile.

Check:

navigation

hero

product cards

charts

transactions

modals

tables

financial figures

card visuals

photography

buttons

forms


Also check:

keyboard access

visible focus

semantic controls

labels

status communication

reduced motion

contrast

screen-reader meaning



---

19. MEDIA PLAN GAP ANALYSIS

Compare the current implementation against MEDIA_PLAN.md.

Create a table with:

Requirement	Present	Partially present	Missing	Problem	Priority



Do not mark a media requirement complete simply because a placeholder exists.

Evaluate whether the media actually performs the intended communication role.


---

20. PRIORITIZATION

Do not produce a generic list of hundreds of minor issues.

Group findings into:

P0 — fundamental

Issues affecting:

product identity

trust

information architecture

authentication/onboarding

financial data integrity

major UX

core visual direction

major responsive/accessibility problems


P1 — substantial

Issues affecting:

important product surfaces

secondary workflows

media coverage

copy quality

incomplete interactions

visual polish


P2 — refinement

Issues involving:

minor copy

micro-interactions

decorative polish

secondary details



---

21. OUTPUT

Create:

AUDIT_REPORT.md

The report must contain:

Executive Summary

A concise description of what Morrow currently is.

Current Architecture

What exists technically.

Current Product Experience

What exists from the customer's perspective.

Brand / U.S. Market Fit

What makes it feel or fail to feel like a believable American consumer financial company.

Information Architecture

Current structure, problems, and possible directions.

Visual / Media Assessment

Current media system and recommended media roles.

Photography Assessment

Specific assessment of the supplied human hero photograph and how it could be integrated without degrading the original asset.

Authentication / Onboarding

Current state and future architectural requirements.

Synthetic Account Provisioning

Architectural options and tradeoffs.

Financial Data Integrity

Every significant inconsistency found.

Interaction Audit

Functional, incomplete, and dead interactions.

Copy / Verbal Identity

Patterns that need to change.

Responsive / Accessibility

Major findings.

Media Plan Gap Analysis

P0/P1/P2 coverage.

P0 Findings

Specific, evidence-based issues.

P1 Findings

Specific issues.

P2 Findings

Specific issues.

Recommended Implementation Sequence

A staged sequence for fixing the product.

Do not write implementation code in this report.

Do not modify the application during the audit.

Do not redesign the application during the audit.

The goal is to leave the project with a precise understanding of:

what Morrow currently is, what is wrong, what is missing, what should be preserved, and what the next implementation phase needs to accomplish.

(side note: i added the images to the project folder) :::
