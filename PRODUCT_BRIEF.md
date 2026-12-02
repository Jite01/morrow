PRODUCT BRIEF

1. Product Definition

Build Morrow Bank, a fictional, digital-first U.S. consumer bank for everyday personal finance.

The product should feel like a mature American financial company with a broad consumer offering, not a single-purpose payments app.

It should combine everyday banking, saving, spending, financial organization, credit, investing, and borrowing into one coherent customer experience.

Morrow Bank is the canonical company name for this project. The brand brief defines its identity; this document defines the product relationship and customer model.

The product is being designed primarily as a frontend experience. The interface should feel complete and convincing even where underlying financial operations are simulated.

The objective is to create the experience of using a serious, established U.S. consumer bank that was designed digitally from the beginning.

### Product direction reset

Morrow is primarily an American everyday-banking relationship. Its center of gravity is a customer's paycheck, checking account, savings, debit card, credit, recurring expenses, and next financial decision.

The product should sit between two useful reference qualities:

- Chime's direct, approachable focus on everyday banking, paycheck access, savings, credit building, and concrete customer benefits.
- Ally's mature breadth, operational clarity, human support, savings tools, and sense of being a complete banking relationship.

Morrow should combine those qualities into an independent product. It should be simpler and more approachable than a traditional bank without becoming casual, gimmicky, or feature-led. It should be broader than a checking app without becoming an international money-transfer or travel product.

The product is not UK-first. Do not carry over UK-specific product language or assumptions such as ISAs, current accounts, or international-banking navigation. Use U.S. conventions such as checking, savings, direct deposit, available balance, credit score, card payment, bill pay, and personal loan.

---

2. Target Customer

The primary customer is an everyday U.S. consumer who wants one place to manage their personal finances.

The product should work naturally for:

- people receiving salaries or direct deposits
- people using a primary checking/spending account
- people building savings
- people managing recurring expenses
- people using debit and credit cards
- people monitoring their spending
- people building financial goals
- people interested in investing
- people who may eventually need credit or loans

The product should not be positioned primarily around international banking, travel, foreign exchange, remittances, or expatriate finance.

Its center of gravity is American everyday personal finance.

---

3. Product Philosophy

The product should make a user's financial life feel organized and understandable.

A user should be able to answer, quickly:

- How much money do I have?
- How much is available to spend?
- How much have I saved?
- What did I spend recently?
- What bills or recurring expenses are coming up?
- What am I saving toward?
- What cards and accounts do I have?
- What financial products are available to me?
- What is happening with my money?
- What should I pay attention to?

The interface should reduce cognitive friction rather than overwhelm the customer with financial terminology.

Financial information should be presented with strong hierarchy and context.

Numbers should be visually important.

The product should feel useful even when the user is doing nothing more than checking their balance, reviewing transactions, or moving money between their own accounts.

The primary relationship should be legible in this order:

1. Morrow Checking as the financial home base.
2. Savings and goals as the system for building reserves and planning ahead.
3. Cards, transactions, and money movement as the everyday activity layer.
4. Credit, borrowing, and investing as products that become discoverable when relevant.
5. Insights, security, support, and documents as the trust and understanding layer around the relationship.

The product should make the next useful action obvious without presenting every product as equally urgent.

---

4. Core Product Areas

Everyday Banking

The core relationship with the customer is a primary spending/checking-style account.

It should support the conceptual features expected from a modern U.S. digital bank:

- current balance
- available balance
- account details
- transaction history
- direct deposit
- transfers
- recurring payments
- bill-related activity
- statements
- alerts
- account controls
- debit card management

The account should feel like the user's financial home base.

---

Savings

The product should include a dedicated savings experience.

Savings should not simply display one large number.

Users should be able to organize savings around goals and purposes.

Examples include:

- emergency fund
- vacation
- home
- education
- large purchase
- custom goals

A savings goal should include concepts such as:

- current amount
- target amount
- progress
- target date
- contribution activity
- recurring contribution
- remaining amount

The interface should make savings feel visual and tangible.

---

Money Organization

The product should include lightweight financial organization tools that help customers divide and understand their money without requiring multiple bank accounts for every purpose.

Conceptually, money may be organized into:

- spending allocations
- savings goals
- recurring expenses
- discretionary money
- reserves

This system should make the user's financial position easier to understand while remaining part of the customer's main account structure.

---

Cards

The product should support a serious card-management experience.

At minimum, the conceptual product should include:

- primary debit card
- digital/virtual card representation
- card details
- card status
- freeze/unfreeze
- spending activity
- transaction controls
- payment-related settings
- card delivery/status information
- digital wallet representation where appropriate

A credit card product may also exist as part of the broader financial ecosystem.

Cards should feel like important financial objects within the application rather than decorative UI elements.

---

Transactions

Transactions are a major part of the product.

The experience should support:

- recent transactions
- transaction detail
- merchant
- amount
- date/time
- category
- account/card used
- status
- recurring transaction indicators
- search
- filtering
- spending categorization

Transactions should feel realistic and plentiful enough that the application appears to have an established customer history.

---

Money Movement

The interface should provide familiar U.S. money-movement workflows.

Examples include:

- moving money between personal accounts
- transferring money to another recipient
- receiving money
- scheduled transfers
- recurring transfers
- payment activity
- transfer history

The underlying operation may be simulated, but the interface should represent the full experience.

This includes realistic validation, confirmation, loading, success, pending, failure, and cancellation states.

---

Spending & Financial Insights

The product should help customers understand their financial behavior.

Possible views include:

- spending by category
- spending over time
- recurring expenses
- income vs. spending
- monthly cash flow
- savings progress
- unusual spending
- financial trends
- account activity summaries

Visualizations should exist to answer actual questions rather than to decorate the dashboard.

---

Credit

The product may include a dedicated credit experience.

Possible elements include:

- credit score
- score history
- credit factors
- credit monitoring
- credit-card products
- personalized financial education
- eligibility or offer presentation

The interface should clearly distinguish informational credit data from actual lending decisions.

---

Investing

The broader platform should include an investing area.

The conceptual product may support:

- portfolio overview
- holdings
- cash
- performance
- market values
- recurring investment
- goals
- investment discovery

The investing experience should feel like a natural part of the financial ecosystem without overwhelming the core banking experience.

---

Lending

The product may offer consumer lending products such as:

- personal loans
- auto-related financing
- other consumer credit products

The frontend should allow these products to exist naturally within the ecosystem through discovery, education, application-style flows, and account-management experiences.

Actual lending infrastructure is outside the scope of this project.

---

5. Home / Main Dashboard

The authenticated home experience is the center of the product.

It should give the customer an immediate understanding of their financial position.

The dashboard should be capable of presenting:

- total available money
- primary spending account
- savings
- cards
- recent activity
- upcoming obligations
- savings goals
- spending insights
- relevant financial products
- useful actions

Important actions should be easy to discover.

The dashboard should not become an uncontrolled collection of cards.

There should be an intentional hierarchy:

1. current financial position
2. immediate actions and important activity
3. accounts and savings
4. transactions and spending
5. longer-term financial products and insights

The exact hierarchy may evolve during implementation, but the dashboard must remain understandable at a glance.

---

6. Navigation

The product needs a consistent information architecture across desktop and mobile.

Primary navigation should provide access to the major areas of the financial ecosystem without forcing every feature into the primary navigation.

The information architecture should distinguish between:

- Home / Overview
- Money: Checking, Savings, Goals, Transactions, and Move money
- Products: Cards, Credit, Borrowing, and Investing
- Insights: Spending, Cash flow, and Recurring expenses
- Support and security
- Profile, settings, statements, and tax documents

The navigation should use customer jobs and familiar U.S. financial terms. It should not mirror a competitor's menu or expose a long list of disconnected product links. Product discovery belongs in a deliberate secondary layer, while the authenticated home experience remains centered on the customer's current financial position.

Secondary features should be discoverable without competing with the main financial experience.

---

7. Account & Profile Management

Users should have access to a complete account-management area.

It may include:

- personal information
- contact information
- security
- authentication
- notification preferences
- connected accounts
- beneficiaries where applicable
- tax documents
- statements
- privacy
- support
- device/session management
- legal information

The settings area should feel like part of a real financial institution rather than an afterthought.

---

8. States & Interaction Design

Every major financial action should have believable states.

The frontend should account for:

- initial loading
- skeleton/loading states
- empty accounts
- empty transactions
- invalid input
- insufficient funds
- pending transactions
- successful transactions
- failed transactions
- cancelled transactions
- unavailable products
- disabled cards
- locked accounts
- verification requirements
- confirmation screens
- alerts
- notifications

The system should feel stateful.

A button changing text is not sufficient to represent a completed financial action.

---

9. Data Realism

The application should use realistic fictional financial data.

Data should resemble information a real U.S. customer would encounter:

- plausible account balances
- realistic transaction amounts
- recognizable but non-proprietary merchant-style names
- recurring payroll
- subscriptions
- bills
- groceries
- transportation
- dining
- shopping
- transfers
- savings contributions
- card payments
- investment activity where applicable

Avoid obviously fabricated placeholder data such as:

"Lorem Ipsum"

"Merchant 123"

"Transaction #001"

or repetitive round numbers everywhere.

The data itself contributes to the credibility of the product.

---

10. Public Website

The product should also have a public-facing marketing and product website.

The public experience should explain the company's ecosystem rather than merely advertise an app. It should present Morrow as a ready consumer banking relationship, not as an experimental product demo.

The homepage should establish Morrow as a primary financial relationship before introducing secondary products. The story should move from everyday money to savings and goals, then to cards, credit, borrowing, investing, and supporting tools. Each section should explain a real customer job and show relevant product proof. The hero should lead with a concrete everyday-banking proposition and a clear path to get started; it should not frame the site as a demo or lead with unsupported rewards claims.

Likely sections include:

- homepage
- banking/spending
- savings
- cards
- investing
- credit
- borrowing
- financial tools
- security/trust
- help/support
- about
- login/access to the customer application

Product pages should feel connected to the authenticated product.

Marketing content should explain actual product benefits and workflows rather than relying on empty financial-industry slogans.

---

11. Brand Character

Morrow Bank should feel:

- American
- established
- contemporary
- trustworthy
- consumer-oriented
- technologically competent
- financially serious
- approachable

It should not feel like:

- a crypto exchange
- a remittance startup
- a travel wallet
- a generic SaaS dashboard
- a cryptocurrency trading terminal
- a speculative Web3 product
- an experimental design project

The product should feel capable of becoming a household financial brand.

The detailed visual identity is governed by `BRAND_BRIEF.md`, but the product itself must remain recognizable as one American consumer-finance company across public pages, the authenticated experience, support, statements, and product discovery.

---

12. Visual & Media Requirements

Visual media is a major part of the product rather than filler.

The final experience should be capable of using:

- professional lifestyle photography
- product imagery
- card imagery
- people/family imagery
- financial-life imagery
- editorial imagery
- illustrations
- icons
- interface previews
- device/product mockups
- supporting graphic elements

Media should have an intentional art direction.

Images should support a page's purpose, emotional tone, and information hierarchy.

Do not treat photography as a final decorative layer added after the UI is finished.

Each major marketing page should be considered together with its required media.

The final media production strategy will be determined separately.

---

13. Responsive Product

The product must be designed as a serious responsive experience.

Desktop and mobile should not merely be the same layout compressed into a narrower viewport.

Navigation, dashboards, transaction tables, cards, charts, account information, and financial actions should adapt intentionally to screen size.

Mobile should feel like a first-class product.

Desktop should take advantage of available space without becoming unnecessarily dense.

---

14. Scope of Reality

This is a frontend product simulation.

The visual and interaction experience should be convincing enough to resemble a functioning financial platform.

However, the project does not currently require:

- real banking rails
- real money movement
- real payment processing
- real investment execution
- real lending
- real KYC infrastructure
- real financial-account integrations
- real regulatory infrastructure
- production banking partnerships

Where functionality is simulated, the interface should still behave as though it belongs to a complete product.

The distinction between simulated functionality and genuine financial infrastructure should never be represented deceptively as actual completed transactions or real financial activity.

---

15. Standard of the Finished Product

The finished product should feel like a complete financial ecosystem, not a collection of attractive screens.

A visitor should be able to understand the company.

A customer should be able to understand their money.

The major features should connect logically.

The product should contain enough detail, realistic data, meaningful states, supporting content, and media to create the impression of a mature financial platform.

The design should be coherent across:

- public marketing pages
- authenticated banking interfaces
- account pages
- transaction experiences
- cards
- savings
- financial insights
- investing
- credit
- support
- settings

The final result should be original in implementation and identity while drawing on established patterns from successful consumer financial products.

The product should not depend on a single reference company to define what it is.This version deliberately leaves the visual system, brand name, exact color palette, and exact screen-by-screen implementation undecided. Those should be determined after the product foundation is fixed, rather than accidentally becoming consequences of whichever reference site was researched most heavily.
