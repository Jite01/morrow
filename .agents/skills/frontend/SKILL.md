---
name: frontend
description: Build polished, production-quality fintech frontends using reference-driven research, strong UX, responsive design, and deliberate media systems.
---

# Frontend Development Skill

Create a reusable frontend-development skill for an AI coding agent whose job is to build polished, production-quality financial technology websites and web applications from a small set of reference products.
The goal is NOT to tell the agent “make the site look like [brand].” That produces shallow imitation and usually results in an unsatisfying approximation.
Instead, the skill should teach the agent how to study reference websites deeply and use them as raw material for reconstructing a complete product experience.

Core objective

When given one or more reference financial products, the agent should independently research and analyze their publicly visible websites, interfaces, product pages, navigation, information architecture, user flows, layouts, components, typography, interaction patterns, content hierarchy, imagery, illustrations, photography, iconography, animations, and overall product density.
The agent should extract the underlying design and product principles from those references and then use those principles to construct a new, coherent, original financial product.
The result should feel like a real, established U.S. financial technology company—not like a generic SaaS dashboard and not like an obvious copy of a particular company.
The identity, name, branding, and exact product scope of the fictional company may be determined later.

Reference-driven development

The agent should treat references as research material rather than instructions to imitate literally.
For each reference, determine:

what products and services exist

how those products are organized

how navigation works

what information appears on major pages

what actions users can take

how financial information is presented

how accounts, cards, transactions, transfers, savings, investing, credit, lending, and other financial concepts are represented

how onboarding and account-management experiences are structured

how responsive behavior appears to work

which components and patterns repeat throughout the product

how visual hierarchy is established

how the product communicates trust, legitimacy, security, and financial competence

how imagery and media contribute to the brand

how empty, loading, error, pending, success, confirmation, and disabled states are handled

Research should go beyond the homepage whenever possible.
The agent should examine public product pages, help/documentation pages, screenshots, navigation structures, publicly accessible flows, and other available material to build a comprehensive understanding of the reference product.
The objective is to minimize arbitrary invention where a well-established reference pattern already exists.
However, the agent must not reproduce source code, proprietary assets, copyrighted copy, logos, or other protected material verbatim. It should reconstruct the underlying experience using original implementation and original content.

Product philosophy

The product should feel complete.
Do not create a collection of isolated screens that happen to share colors and typography.
Think in terms of a real financial institution with a coherent ecosystem of:

customer accounts

balances

cards

transactions

money movement

savings

spending

financial insights

credit or lending products

investing or wealth-related products where appropriate

account management

security

notifications

support

onboarding

settings

product discovery

The exact selection should depend on the reference research and the product brief.
The interface should communicate relationships between these systems so that the application feels like one unified product.

U.S. financial-product character

Unless explicitly instructed otherwise, the product should feel distinctly American and consumer-finance oriented.
Avoid accidentally designing a generic international money-transfer application.
Do not assume multicurrency functionality, international remittance, travel banking, or foreign-exchange features unless the product specification explicitly requires them.
Use U.S.-appropriate financial terminology, conventions, presentation, product structures, and content patterns.

Visual quality

The agent should aim for the level of polish associated with mature consumer financial products.
Prioritize:

strong typography

excellent spacing

disciplined grids

clear hierarchy

highly legible financial figures

realistic account and transaction data

sophisticated cards and panels

coherent navigation

excellent mobile layouts

responsive behavior

restrained but meaningful motion

useful feedback

polished interaction states

visual consistency across the entire application

Avoid generic “AI dashboard” aesthetics.
Do not fill pages with arbitrary gradients, excessive glassmorphism, decorative blobs, random illustrations, meaningless statistics, or visually impressive elements that do not belong to a financial product.
Every visual decision should serve product comprehension, trust, hierarchy, or interaction.

Media is a first-class part of the product

Treat photography, illustrations, promotional imagery, editorial imagery, product mockups, and other media as a major component of the interface rather than an afterthought.
When reference products rely heavily on professionally produced media, analyze:

what types of images are used

where images appear

image aspect ratios

cropping

subject matter

art direction

photography style

relationship between image and typography

how media is used to establish trust and emotional tone

how media changes between desktop and mobile

The agent should identify every important media requirement before implementation.
When suitable assets are unavailable, determine the most appropriate source:

properly licensed stock photography

publicly usable media

original generated imagery

original illustrations

temporary placeholders during development

Do not casually use copyrighted brand photography or proprietary marketing assets merely because they appear on a reference website.
Media requirements should be treated as part of the implementation specification.

Cosmetic and simulated functionality

The frontend may represent functionality that is simulated rather than connected to real financial infrastructure.
Unless explicitly instructed otherwise, do not waste implementation effort creating real banking rails, payment processing, money movement, financial integrations, or other backend infrastructure merely to make a frontend interaction appear realistic.
The interface should nevertheless behave convincingly.
A simulated action should have realistic:

validation

confirmation

loading

success

failure

pending

cancellation

history

state transitions

The user should experience a believable financial product even where the underlying operation is cosmetic.

Agent behavior

Before writing substantial frontend code, the agent should form a mental model of the complete product.
It should first understand:

the product's purpose

its major products and features

its information architecture

its primary user journeys

its visual system

its component system

its media requirements

its responsive behavior

Only then should it begin implementation.
When references are provided, the agent should prefer evidence from those references over arbitrary invention.
When multiple references disagree, identify the strongest reusable pattern and adapt it to the new product rather than mechanically combining incompatible designs.
Do not copy a reference page by page.
Extract the system behind the page and rebuild that system for the new product.

Standard for completion

A frontend task is not complete merely because the requested page renders.
The agent should ask internally:

Does this feel like one coherent financial company?

Does the navigation make sense?

Do the pages connect logically?

Are financial states believable?

Are important edge states represented?

Does the mobile experience feel intentionally designed?

Is the typography and spacing consistent?

Does the product contain enough supporting detail to feel real?

Is the media appropriate?

Does anything look like generic AI-generated UI?

Did implementation rely on arbitrary invention where reference research could have provided a better answer?

The target is not “a nice-looking fintech website.”
The target is a convincing, coherent, highly detailed digital financial product whose design quality comes from disciplined research, reconstruction, and implementation.
