import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import './styles.css';
import { fixture } from './fixtures.js';
import { amortizingLoanPayment, availableBalance, cashFlowTotals, goalProgress, goalRemaining, loanInterest, sumValues } from './financial.js';
const money = (value, digits = 2) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
const { customer, period, balances, accounts, transactions, goals, cards, holdings, credit, loans, scheduled } = fixture;
const cashFlow = cashFlowTotals(transactions);
const checkingAvailable = availableBalance(balances.checking);
const savingsAvailable = availableBalance(balances.savings);
const totalAvailable = sumValues([balances.checking, balances.savings].map(balance => ({ value: availableBalance(balance) })), 'value');
const emergencyGoal = goals.find(goal => goal.id === 'emergency-fund');
const homeRepairsGoal = goals.find(goal => goal.id === 'home-repairs');
const totalGoalSavings = sumValues(goals, 'currentAmount');
const primaryCard = cards[0];
const primaryCardBalance = balances.primaryCard;
const portfolioValue = sumValues(holdings, 'value');
const payrollTransaction = transactions.find(transaction => transaction.merchant === 'Acme Payroll');
const rentAmount = scheduled.rent.amount;
const goalContribution = scheduled.goalContribution.amount;
const checkingAccount = accounts.find(account => account.id === 'checking');
const savingsAccount = accounts.find(account => account.id === 'savings');
const investingAccount = accounts.find(account => account.id === 'investing');
const loanFixture = loans.personal;
const loanAmount = loanFixture.amount;
const loanPayment = amortizingLoanPayment({ principal: loanAmount, apr: loanFixture.apr, termMonths: loanFixture.termMonths });
const loanTotalInterest = loanInterest({ principal: loanAmount, apr: loanFixture.apr, termMonths: loanFixture.termMonths });

const readStored = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  try { return JSON.parse(window.localStorage.getItem(key) || 'null') || fallback; } catch { return fallback; }
};
const writeStored = (key, value) => { if (typeof window !== 'undefined') window.localStorage.setItem(key, JSON.stringify(value)); };
const maskAccountNumber = (accountNumber) => `••••${String(accountNumber).slice(-4)}`;
const transferReference = () => `${fixture.transfer.referencePrefix}-${Date.now().toString(36).toUpperCase()}`;
const transferTimestamp = () => new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date());
const accountTypeLabel = (accountType) => ({ checking: 'Checking', savings: 'Savings', prepaid: 'Prepaid / Reloadable Card' }[accountType] || accountType);

const navItems = [
  { id: 'overview', label: 'Overview', icon: 'grid' },
  { id: 'accounts', label: 'Accounts', icon: 'wallet' },
  { id: 'transactions', label: 'Transactions', icon: 'list' },
  { id: 'move', label: 'Move money', icon: 'arrow' },
  { id: 'goals', label: 'Goals', icon: 'target' },
  { id: 'cards', label: 'Cards', icon: 'card' },
  { id: 'investing', label: 'Investing', icon: 'chart' },
  { id: 'credit', label: 'Credit', icon: 'shield' },
  { id: 'borrowing', label: 'Borrowing', icon: 'percent' },
  { id: 'insights', label: 'Insights', icon: 'spark' },
];

const publicProducts = {
  banking: { eyebrow: 'Everyday banking', title: 'Know what is ready to spend before the next bill is due.', description: 'Bring checking, direct deposit, upcoming bills, and recent activity into the same everyday view.', proof: 'Available balance is the money ready to use. Pending activity stays visible so the number has context.', points: [['Available and current balance', 'See money ready to spend separately from money still settling.'], ['Paycheck and bill timing', 'Keep direct deposit and upcoming obligations in the same view.'], ['Activity you can inspect', 'Open transactions and account details when a charge needs a second look.']], story: { eyebrow: 'The everyday moment', title: 'Payday, groceries, rent. The order matters.', body: 'A checking account should make the next few decisions easier to see—not ask you to assemble a picture from separate screens.', steps: [['See the deposit', 'Direct deposit appears alongside the account that received it.'], ['Spot what is committed', 'Upcoming bills and pending activity explain what is already spoken for.'], ['Move with the facts', 'Review the source, destination, timing, and status before a transfer is confirmed.']], next: ['Move money', '/app/move-money'] } },
  savings: { eyebrow: 'Savings & goals', title: 'Give every goal a home, a date, and a next contribution.', description: 'Organize savings around the things you are planning for, with a target, progress, and a contribution schedule.', proof: 'A savings goal is useful when the amount, remaining total, and target date are all visible together.', points: [['A goal with a purpose', 'Keep an emergency fund, repair, or custom goal separate without opening another account.'], ['Progress you can use', 'See the saved amount, target, date, and remaining amount in one place.'], ['A scheduled next step', 'Plan a recurring contribution, then review it before it moves.']], story: { eyebrow: 'The planning moment', title: 'Make room for what a household is actually planning.', body: 'Savings is not a mood board. It is a concrete target, a date, and a contribution you can decide to make again next month.', steps: [['Name the goal', 'Start with an emergency fund, repair, education expense, or a purpose of your own.'], ['Set the target', 'Choose an amount and date so the remaining amount has meaning.'], ['Keep progress visible', 'A contribution updates the goal instead of disappearing into a generic savings total.']], next: ['Explore goals', '/app/goals'] } },
  cards: { eyebrow: 'Cards', title: 'Keep the card, its activity, and its controls connected.', description: 'Use a debit card that stays tied to the account details and controls you need when something changes.', proof: 'A card state should be visible: active, frozen, replaced, or under review—not left to guesswork.', points: [['A card you can manage', 'Review status and freeze or unfreeze the card from the same product view.'], ['Activity in context', 'Card purchases belong with the transaction history and account they affect.'], ['Control before urgency', 'Use clear card states and support guidance when a purchase does not look right.']], story: { eyebrow: 'The spending moment', title: 'A card control should be there before it becomes a problem.', body: 'Whether you are checking a purchase, replacing a card, or pausing it for a minute, the relevant state should be plain and close at hand.', steps: [['Review the activity', 'Start with the merchant, amount, date, and card used.'], ['Change the card state', 'Freeze the card when you need to stop new purchases.'], ['Choose the next action', 'Use the support path or replacement state that matches what happened.']], next: ['View card controls', '/app/cards'] } },
  investing: { eyebrow: 'Investing', title: 'Keep long-term investing connected to the rest of your money.', description: 'Review holdings, recurring investments, and portfolio context without turning everyday banking into a trading screen.', proof: 'Investing information is educational and simulated in this demo. Market values can change.', points: [['Portfolio in context', 'See holdings and cash without losing sight of savings and everyday money.'], ['A considered schedule', 'Review a recurring investment preference before it becomes a habit.'], ['Risk stays visible', 'Performance is not a promise; market values can move in either direction.']], story: { eyebrow: 'The long-view moment', title: 'A portfolio is one part of a financial life, not the whole screen.', body: 'The useful question is not whether a chart is exciting. It is whether holdings, cash, risk, and a recurring plan are understandable together.', steps: [['Review what you hold', 'Use holdings and cash to understand the current portfolio mix.'], ['Choose a time range', 'Look at a selected period with a plain-language chart summary.'], ['Set a considered cadence', 'A recurring investment preference is visible and changeable.']], next: ['View investing', '/app/investing'] } },
  credit: { eyebrow: 'Credit', title: 'Understand credit information without treating it like a verdict.', description: 'Review score factors, changes, and educational guidance without confusing information with a lending decision.', proof: 'Credit information in this demo is fictional and shown for product illustration.', points: [['A score with context', 'See the score alongside the factors that can affect it.'], ['Neutral monitoring', 'An alert can name what changed without making a promise about an outcome.'], ['Education before action', 'Plain language helps separate information from an offer or lending decision.']], story: { eyebrow: 'The review moment', title: 'Credit information is more useful when it explains itself.', body: 'A number alone does not tell someone what to do next. Factors, timing, and a calm explanation make the information more practical.', steps: [['Review the snapshot', 'Start with the score and its most relevant factors.'], ['Understand the factor', 'Use a short explanation instead of an unexplained label or color.'], ['Decide what to review next', 'Information stays distinct from any future credit product or application.']], next: ['View credit', '/app/credit'] } },
  borrowing: { eyebrow: 'Borrowing', title: 'See the payment and total cost before you make a borrowing decision.', description: 'Use a clear payment estimate to understand a loan’s term, cost, and next steps.', proof: 'Payment examples are illustrative. Eligibility and final terms would depend on an application.', points: [['Payment and total cost', 'Compare the estimated payment, APR, term, and total interest together.'], ['A term you can compare', 'Changing a term should change the estimate and the repayment picture.'], ['A careful next step', 'An application is separate from education and never an implied approval.']], story: { eyebrow: 'The decision moment', title: 'Borrowing should start with the full payment picture.', body: 'A loan is a tradeoff. The amount, term, estimated payment, and total interest should be visible before someone considers an application.', steps: [['Choose the amount', 'Start with the expense rather than a promotional maximum.'], ['Compare the term', 'See how the repayment length changes the estimate.'], ['Review before applying', 'Eligibility and final terms remain subject to a future application.']], next: ['Try the estimate', '/app/borrowing'] } },
  security: { eyebrow: 'Security', title: 'Make account activity easier to review and act on.', description: 'Review card controls, alerts, device approvals, and support paths in one place.', proof: 'Security should be observable through clear controls and status, not a vague promise.', points: [['A clear card state', 'Freeze or unfreeze the card and see that state reflected in the product.'], ['Activity that names itself', 'Alerts should say what happened and what needs attention.'], ['A next step when it matters', 'Verification and support guidance should be direct when a transfer or device needs review.']], story: { eyebrow: 'The check-in moment', title: 'The most reassuring security control is one you can use.', body: 'A calm security experience does not promise that nothing can happen. It makes the current status and next available action easy to find.', steps: [['Review the alert', 'Start with the activity, status, and reason for the review.'], ['Use the relevant control', 'Freeze a card or complete verification when the state calls for it.'], ['Find a clear path forward', 'Support guidance explains the next step without vague reassurance.']], next: ['Explore account security', '/app/settings'] } },
  help: { eyebrow: 'Help Center', title: 'Get practical guidance for the account task in front of you.', description: 'Find clear help for transfers, cards, statements, and account security.', proof: 'Support content should explain what happened, what it means, and what you can do next.', points: [['Answers tied to a task', 'Start with a transfer, card, statement, or account-security question.'], ['Plain next steps', 'Guidance names timing, status, and the action a customer can take.'], ['Help that stays connected', 'Article guidance should point back to the right product control when one exists.']], story: { eyebrow: 'The help moment', title: 'When a financial task is confusing, the answer should be specific.', body: 'Support is part of the product experience: explain the status, name the next step, and connect the customer back to the relevant control.', steps: [['Name the task', 'Search or browse by transfer, card, document, or security topic.'], ['Read the status', 'Guidance explains what a pending, frozen, or unavailable state means.'], ['Take the next step', 'Return to the right product area when an action is available.']], next: ['Open Help in the app', '/app/help'] } },
};

publicProducts.international = {
  eyebrow: 'International transfers',
  title: 'See what your money could become across borders.',
  description: 'Explore exchange rates, destination currencies, and transfer details in a calm visual preview.',
  proof: 'This is a visual product concept. No real transfer is initiated and rates are illustrative.',
  points: [['A clear conversion', 'Compare a U.S. dollar amount with a selected destination currency.'], ['The destination in view', 'Keep the country, currency, and estimated amount together before the next step.'], ['A considered transfer', 'Real transfers would show timing, fees, limits, and confirmation before sending.']],
  story: { eyebrow: 'The transfer moment', title: 'A money movement experience should make the destination feel clear.', body: 'This visual concept explores the kind of international transfer product Morrow could offer later. It is not a live financial service.', steps: [['Choose the currency', 'Start with a destination and a clearly labeled illustrative rate.'], ['Review the estimate', 'See the amount, conversion, and destination before any confirmation.'], ['Keep the conditions visible', 'Timing, fees, and availability would belong beside the action.']], next: ['Explore banking', '/banking'] },
};

const externalMedia = [
  { id: 'revolut-life', company: 'Revolut', category: 'Borrowing / bills', title: 'Show the decision around the financial product.', source: '/media/revolut-bills.png', sourcePage: 'https://www.revolut.com/en-US/', alt: 'External reference showing a person and an upcoming household bill', kind: 'photo' },
  { id: 'monzo-hero', company: 'Monzo', category: 'Everyday banking / human context', title: 'Let the account begin with a real day, then prove it with product detail.', source: '/media/monzo-hero.avif', sourcePage: 'https://monzo.com/current-account/personal', alt: 'External reference showing a person relaxing at home with a newspaper and coffee', kind: 'photo' },
  { id: 'revolut-savings-wedding', company: 'Revolut', category: 'Savings / life goal', title: 'A savings goal should feel connected to a life decision.', source: '/media/revolut-savings-wedding.png', sourcePage: 'https://www.revolut.com/en-US/', alt: 'External reference showing a couple planning a wedding', kind: 'photo' },
  { id: 'revolut-home-move', company: 'Revolut', category: 'Borrowing / home decision', title: 'Put the larger decision behind the payment estimate.', source: '/media/revolut-home-move.png', sourcePage: 'https://www.revolut.com/en-US/', alt: 'External reference showing a family planning a move', kind: 'photo' },
  { id: 'external-current-direct-deposit', company: 'Current', category: 'Banking / direct deposit', title: 'Payday should feel like a useful product moment.', source: '/media/external-current-direct-deposit.jpg', sourcePage: 'https://current.com/blog/benefits-of-choosing-online-banking/', alt: 'External reference showing a direct deposit notification and debit card', kind: 'photo' },
  { id: 'external-current-direct-deposit-portrait', company: 'Current', category: 'Cards / everyday payment', title: 'Keep the phone, card, and person in the same spending moment.', source: '/media/external-current-direct-deposit-portrait.jpg', sourcePage: 'https://current.com/blog/benefits-of-choosing-online-banking/', alt: 'External reference showing a hand holding a banking phone and debit card', kind: 'photo' },
  { id: 'monzo-savings-human', company: 'Monzo', category: 'Savings / everyday life', title: 'Make saving feel like a life that is already in motion.', source: '/media/monzo-savings-human.avif', sourcePage: 'https://monzo.com/savings-isas/instant-access', alt: 'External reference showing a person at home with groceries and a phone', kind: 'photo' },
  { id: 'monzo-savings-human-wide', company: 'Monzo', category: 'Savings / wide crop', title: 'Leave room for the product story beside the human moment.', source: '/media/monzo-savings-human-wide.jpg', sourcePage: 'https://monzo.com/savings-isas/instant-access', alt: 'External wide crop showing a person at home with groceries', kind: 'photo' },
  { id: 'monzo-savings-human-portrait', company: 'Monzo', category: 'Savings / mobile crop', title: 'Keep the human connection intact on a narrow screen.', source: '/media/monzo-savings-human-portrait.jpg', sourcePage: 'https://monzo.com/savings-isas/instant-access', alt: 'External portrait crop showing a person at home with groceries', kind: 'photo' },
  { id: 'monzo-savings-family', company: 'Monzo', category: 'Savings / family goal', title: 'Show the future a savings habit is meant to support.', source: '/media/monzo-savings-family.avif', sourcePage: 'https://monzo.com/savings-isas/instant-access', alt: 'External reference showing an adult helping a child learn to ride a bicycle', kind: 'photo' },
  { id: 'monzo-savings-family-wide', company: 'Monzo', category: 'Savings / family wide crop', title: 'Pair progress with a scene that feels lived in.', source: '/media/monzo-savings-family-wide.jpg', sourcePage: 'https://monzo.com/savings-isas/instant-access', alt: 'External wide crop showing an adult and child with a bicycle', kind: 'photo' },
  { id: 'monzo-savings-family-portrait', company: 'Monzo', category: 'Savings / family mobile crop', title: 'Keep the goal legible when the layout becomes vertical.', source: '/media/monzo-savings-family-portrait.jpg', sourcePage: 'https://monzo.com/savings-isas/instant-access', alt: 'External portrait crop showing an adult and child with a bicycle', kind: 'photo' },
  { id: 'revolut-joint-couple', company: 'Revolut', category: 'Shared money / couple', title: 'Shared money can sit inside an ordinary day, not a staged finance scene.', source: '/media/revolut-joint-couple.png', sourcePage: 'https://www.revolut.com/en-IE/savings/joint-savings-account/', alt: 'External reference showing a couple walking together outdoors', kind: 'photo' },
  { id: 'revolut-joint-couple-wide', company: 'Revolut', category: 'Shared money / wide crop', title: 'Use a wide frame when the copy needs space beside the people.', source: '/media/revolut-joint-couple-wide.jpg', sourcePage: 'https://www.revolut.com/en-IE/savings/joint-savings-account/', alt: 'External wide crop showing a couple walking together outdoors', kind: 'photo' },
  { id: 'revolut-joint-couple-portrait', company: 'Revolut', category: 'Shared money / mobile crop', title: 'Keep the shared decision visible on smaller screens.', source: '/media/revolut-joint-couple-portrait.jpg', sourcePage: 'https://www.revolut.com/en-IE/savings/joint-savings-account/', alt: 'External portrait crop showing a couple walking together outdoors', kind: 'photo' },
  { id: 'revolut-joint-car', company: 'Revolut', category: 'Cards / movement', title: 'Connect a card decision to the movement it helps make possible.', source: '/media/revolut-joint-car.png', sourcePage: 'https://www.revolut.com/en-IE/savings/joint-savings-account/', alt: 'External reference showing a person riding in a car', kind: 'photo' },
  { id: 'revolut-joint-car-portrait', company: 'Revolut', category: 'Cards / movement mobile crop', title: 'Preserve the sense of movement in a vertical product panel.', source: '/media/revolut-joint-car-portrait.jpg', sourcePage: 'https://www.revolut.com/en-IE/savings/joint-savings-account/', alt: 'External portrait crop showing a person riding in a car', kind: 'photo' },
  { id: 'revolut-investing-person', company: 'Revolut', category: 'Investing / long view', title: 'A long-term money decision can feel confident without becoming corporate.', source: '/media/revolut-investing-person.png', sourcePage: 'https://www.revolut.com/en-US/', alt: 'External reference showing a person in bright daylight', kind: 'photo' },
  { id: 'revolut-investing-person-portrait', company: 'Revolut', category: 'Investing / long view mobile crop', title: 'Give the investing story a human face without inventing a return.', source: '/media/revolut-investing-person-portrait.jpg', sourcePage: 'https://www.revolut.com/en-US/', alt: 'External portrait crop showing a person in bright daylight', kind: 'photo' },
];

const publicEditorial = {
  banking: ['monzo-hero', 'external-current-direct-deposit', 'monzo-savings-human-wide'],
  savings: ['revolut-savings-wedding', 'monzo-savings-human', 'monzo-savings-family-wide', 'revolut-joint-couple-wide'],
  cards: ['external-current-direct-deposit-portrait', 'revolut-joint-car'],
  investing: ['revolut-investing-person'],
  credit: ['revolut-investing-person-portrait', 'revolut-joint-couple-portrait'],
  borrowing: ['revolut-life', 'revolut-home-move', 'revolut-joint-car-portrait'],
  security: ['external-current-direct-deposit-portrait'],
  help: ['revolut-joint-couple-portrait', 'monzo-savings-family-portrait'],
};

const appPaths = { overview: '/app', accounts: '/app/accounts', transactions: '/app/transactions', move: '/app/move-money', goals: '/app/goals', cards: '/app/cards', investing: '/app/investing', credit: '/app/credit', borrowing: '/app/borrowing', insights: '/app/insights', settings: '/app/settings', support: '/app/help' };

function useBrowserPath() {
  const [pathname, setPathname] = useState(() => window.location.pathname || '/');
  useEffect(() => {
    const updatePath = () => setPathname(window.location.pathname || '/');
    window.addEventListener('popstate', updatePath);
    return () => window.removeEventListener('popstate', updatePath);
  }, []);
  const navigate = (to) => {
    if (window.location.pathname !== to) window.history.pushState({}, '', to);
    setPathname(to);
    window.requestAnimationFrame(() => window.scrollTo(0, 0));
  };
  return [pathname, navigate];
}

function RouteLink({ to, navigate, className = '', children, onClick }) {
  return <a className={className} href={to} onClick={(event) => { if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onClick?.(event); navigate(to); }}>{children}</a>;
}

function Icon({ name, size = 18, stroke = 1.8 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    wallet: <><path d="M4 7.5h15.5A1.5 1.5 0 0 1 21 9v9.5A1.5 1.5 0 0 1 19.5 20h-15A2.5 2.5 0 0 1 2 17.5v-11A2.5 2.5 0 0 1 4.5 4H18"/><path d="M16 13h5"/><circle cx="16" cy="13" r=".5" fill="currentColor"/></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01" strokeLinecap="round" strokeWidth="3"/></>,
    arrow: <><path d="M5 7h14M15 3l4 4-4 4M19 17H5M9 13l-4 4 4 4"/></>,
    target: <><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></>,
    card: <><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9h19M6 14h4"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 3-4 3 2 5-7"/></>,
    shield: <><path d="M12 3 20 6v5.5c0 4.7-3.1 7.9-8 9.5-4.9-1.6-8-4.8-8-9.5V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
    percent: <><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="m18.5 5.5-13 13"/></>,
    spark: <><path d="m12 3 1.2 5.8L19 10l-5.8 1.2L12 17l-1.2-5.8L5 10l5.8-1.2L12 3Z"/><path d="m19 16 .5 2.5L22 19l-2.5.5L19 22l-.5-2.5L16 19l2.5-.5L19 16Z"/></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 22h4"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    chevron: <path d="m9 5 7 7-7 7"/>,
    download: <><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    user: <><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    check: <path d="m5 12 4.5 4.5L19 7"/>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 8h.01"/></>,
    play: <path d="m9 6 9 6-9 6V6Z" fill="currentColor" stroke="none"/>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    eye: <><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.info}</svg>;
}

function BrandMark({ compact = false }) {
  return <div className={`brand-lockup ${compact ? 'compact' : ''}`}><span className="brand-mark">m</span><span>Morrow<span className="brand-suffix"> Bank</span></span></div>;
}

function Button({ children, variant = 'primary', icon, onClick, type = 'button', className = '', disabled = false }) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`button button-${variant} ${className}`}>{children}{icon && <Icon name={icon} size={16}/>}</button>;
}

function Badge({ children, tone = 'neutral' }) { return <span className={`badge badge-${tone}`}>{children}</span>; }

function CashFlowChart({ compact = false }) {
  return <div className={`cash-chart ${compact ? 'compact-chart' : ''}`}>
    {!compact && <div className="chart-labels"><span>Cash flow · {period.startLabel}–{period.endLabel}</span><span className="chart-legend"><i className="income-dot"/> Income <i className="spend-dot"/> Spending</span></div>}
    <svg viewBox="0 0 600 180" role="img" aria-label="Cash flow chart showing income above spending over the month" preserveAspectRatio="none">
      <defs><linearGradient id="flowFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#75a895" stopOpacity=".22"/><stop offset="1" stopColor="#75a895" stopOpacity="0"/></linearGradient></defs>
      <path d="M0 141 H600" stroke="#dfe8e7" strokeDasharray="3 5"/><path d="M0 96 H600" stroke="#e6edeb" strokeDasharray="3 5"/><path d="M0 51 H600" stroke="#e6edeb" strokeDasharray="3 5"/>
      <path d="M0 120 C30 118 32 136 58 128 S89 90 115 102 145 113 169 74 202 86 225 93 254 62 280 69 303 90 327 65 357 77 380 94 406 47 434 58 464 92 489 67 514 78 540 44 565 58 600 40 V180 H0Z" fill="url(#flowFill)"/>
      <path d="M0 120 C30 118 32 136 58 128 S89 90 115 102 145 113 169 74 202 86 225 93 254 62 280 69 303 90 327 65 357 77 380 94 406 47 434 58 464 92 489 67 514 78 540 44 565 58 600 40" fill="none" stroke="#4f9078" strokeWidth="3"/>
      <path d="M0 150 C28 146 43 153 66 145 S102 152 128 139 155 147 181 136 213 145 238 128 267 139 293 126 320 141 346 122 370 137 398 112 422 128 448 119 476 134 503 109 531 122 560 101 600 106" fill="none" stroke="#e19b60" strokeWidth="2.5" strokeDasharray="5 5"/>
    </svg>
    {!compact && <div className="chart-axis"><span>{period.startLabel}</span><span>{period.midpointLabel}</span><span>{period.endLabel}</span></div>}
  </div>;
}

function GoalProgress({ percent = 68, size = 'large' }) {
  return <div className={`goal-progress ${size}`} style={{ '--progress': `${percent * 3.6}deg` }}><div><strong>{percent}%</strong><span>funded</span></div></div>;
}

function CardVisual({ frozen = false, virtual = false }) {
  return <div className={`card-visual ${frozen ? 'frozen' : ''} ${virtual ? 'virtual' : ''}`}>
    <div className="card-visual-top"><span>{virtual ? 'VIRTUAL' : 'MORROW'}</span><span className="contact-mark">)))</span></div>
    <div className="card-chip"><span/><span/><span/><span/></div>
    <div className="card-number">•••• &nbsp; •••• &nbsp; •••• &nbsp; {primaryCard.lastFour}</div>
    <div className="card-visual-bottom"><span>{customer.name.toUpperCase()}</span><span>DEBIT</span></div>
    {frozen && <div className="frozen-label"><Icon name="lock" size={15}/> Frozen</div>}
  </div>;
}

function PublicHeader({ navigate, overlay = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMode, setMenuMode] = useState('personal');
  const [openMobileGroup, setOpenMobileGroup] = useState(0);
  const menuCloseTimer = useRef(null);
  const clearMenuClose = () => { if (menuCloseTimer.current) window.clearTimeout(menuCloseTimer.current); menuCloseTimer.current = null; };
  const closeMenu = () => { clearMenuClose(); setMenuOpen(false); };
  const deferMenuClose = () => { clearMenuClose(); menuCloseTimer.current = window.setTimeout(closeMenu, 140); };
  const productGroups = {
    personal: [
      { nav: 'banking', label: 'Banking products', items: [{ label: 'Checking', detail: 'Direct deposit, available money, and activity', to: '/banking' }, { label: 'Savings', detail: 'A clear home for money set aside', to: '/savings' }, { label: 'Goals', detail: 'Save toward a target and a date', to: '/savings' }, { label: 'Move money', detail: 'Transfer money and review timing', to: '/app/move-money' }, { label: 'International transfers', detail: 'Explore exchange and transfer concepts', to: '/international' }] },
      { nav: 'banking', label: 'Tools & calculators', items: [{ label: 'APY calculator', detail: 'See how a rate may affect savings' }, { label: 'Emergency fund calculator', detail: 'Estimate a useful reserve target' }] },
      { nav: 'banking', label: 'Related resources', items: [{ label: 'Find an ATM', detail: 'Locate an in-network cash machine' }, { label: 'What is APY?', detail: 'Understand the annual percentage yield' }] },
      { nav: 'cards', label: 'Card products', items: [{ label: 'Morrow Debit Card', detail: 'Everyday spending and card controls', to: '/cards' }, { label: 'Morrow Credit Card', detail: 'Credit-building and payment context', to: '/cards' }, { label: 'Virtual card', detail: 'A digital card for online spending' }] },
      { nav: 'cards', label: 'Card resources', items: [{ label: 'Manage card controls', detail: 'Freeze, unfreeze, and review activity', to: '/app/cards' }, { label: 'Card payment help', detail: 'Understand payments, status, and timing', to: '/help' }] },
      { nav: 'investing', label: 'Investing products', items: [{ label: 'Morrow Investing', detail: 'Holdings, cash, and portfolio context', to: '/investing' }, { label: 'Stocks & ETFs', detail: 'Explore long-term investing concepts' }, { label: 'Recurring investing', detail: 'Review a considered investing schedule' }] },
      { nav: 'investing', label: 'Investing resources', items: [{ label: 'Investing insights', detail: 'Learn what a chart and holding show' }, { label: 'Stocks analysis', detail: 'Review a simulated analysis view' }] },
      { nav: 'credit', label: 'Credit products', items: [{ label: 'Credit score', detail: 'See your score with useful context', to: '/credit' }, { label: 'Credit monitoring', detail: 'Review changes and important alerts' }, { label: 'Credit factors', detail: 'Understand what can affect a score' }] },
      { nav: 'credit', label: 'Credit resources', items: [{ label: 'Credit education', detail: 'Plain-language guidance before action' }, { label: 'Credit card options', detail: 'Explore a product when it is relevant', to: '/cards' }] },
      { nav: 'borrowing', label: 'Borrowing products', items: [{ label: 'Personal loans', detail: 'See payment and total cost estimates', to: '/borrowing' }, { label: 'Auto financing', detail: 'A future product for a larger purchase' }] },
      { nav: 'borrowing', label: 'Borrowing resources', items: [{ label: 'Loan calculator', detail: 'Compare payment, term, and total interest' }, { label: 'Borrowing education', detail: 'Understand the full cost before applying' }] },
      { nav: 'more', label: 'Understand your money', items: [{ label: 'Spending insights', detail: 'See cash flow and recurring expenses', to: '/app/insights' }, { label: 'Security', detail: 'Controls, alerts, and account review', to: '/security' }] },
      { nav: 'more', label: 'Support & resources', items: [{ label: 'Help Center', detail: 'Practical guidance for the task at hand', to: '/help' }, { label: 'About Morrow', detail: 'The company and the product philosophy' }, { label: 'Statements & documents', detail: 'Find account records and tax documents' }] },
    ],
    business: [
      { nav: 'banking', label: 'Business banking', items: [{ label: 'Business account', detail: 'A clear home for business money' }, { label: 'Cash flow', detail: 'See what is coming in and going out' }] },
      { nav: 'banking', label: 'Business tools', items: [{ label: 'Cards and spending', detail: 'Give spending the right controls' }, { label: 'Payments and invoices', detail: 'Make it easier to get paid' }] },
      { nav: 'more', label: 'Business resources', items: [{ label: 'Business savings', detail: 'Set money aside for tax and plans' }, { label: 'Business support', detail: 'Talk through the next product need', to: '/help' }] },
    ],
    company: [
      { nav: 'more', label: 'About Morrow', items: [{ label: 'Our approach', detail: 'Everyday banking built around clear decisions' }, { label: 'Security', detail: 'How we help protect your account', to: '/security' }, { label: 'Help Center', detail: 'Get practical help with your account', to: '/help' }] },
    ],
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') closeMenu(); };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    if (window.innerWidth <= 820) document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      clearMenuClose();
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const selectAudience = (mode) => { clearMenuClose(); setMenuMode(mode); setOpenMobileGroup(0); setMenuOpen(true); };
  const audienceLinks = ['personal', 'business', 'company'];

  return <>
  <header className={`public-header ${overlay ? 'public-header-overlay' : ''}`} onMouseEnter={clearMenuClose} onMouseLeave={() => { if (window.innerWidth > 820) deferMenuClose(); }}>
    <div className="public-nav wrap">
      <div className="public-nav-left">
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close product menu' : 'Open product menu'} aria-expanded={menuOpen} aria-controls="public-product-menu" onClick={() => setMenuOpen(open => !open)}><Icon name={menuOpen ? 'close' : 'menu'} size={20}/></button>
        <RouteLink to="/" navigate={navigate} className="brand-link"><BrandMark /></RouteLink>
      </div>
      <div className="public-audience-switch" role="group" aria-label="Morrow services">
        {audienceLinks.map(mode => <button key={mode} type="button" aria-haspopup="true" aria-controls="public-product-menu" aria-expanded={menuOpen && menuMode === mode} className={menuMode === mode ? 'active' : ''} onMouseEnter={() => selectAudience(mode)} onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) selectAudience(mode); }} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') selectAudience(mode); }}>{mode === 'company' ? 'Company' : mode[0].toUpperCase() + mode.slice(1)}</button>)}
      </div>
      <div className="public-actions"><RouteLink to="/sign-in" navigate={navigate} className="public-login-link">Login</RouteLink><RouteLink to="/open-account" navigate={navigate} className="button button-primary public-get-started">Get started <Icon name="chevron" size={15}/></RouteLink></div>
    </div>
  </header>
  {menuOpen && typeof document !== 'undefined' && createPortal(<>
    {window.innerWidth > 820 && <button type="button" className="public-menu-scrim" aria-label="Close product menu" onClick={closeMenu} onMouseEnter={clearMenuClose} onMouseLeave={deferMenuClose}/>}
    <nav id="public-product-menu" className="public-product-menu" aria-label="Morrow products" onMouseEnter={clearMenuClose} onMouseLeave={() => { if (window.innerWidth > 820) deferMenuClose(); }}>
      <div className={`public-product-menu-inner menu-mode-${menuMode}`}>
        <div className="menu-panel-intro"><b>{menuMode === 'personal' ? 'Personal banking' : menuMode === 'business' ? 'Business services' : 'About Morrow'}</b><span>Explore the parts of Morrow that matter to you.</span></div>
        <div className="menu-mobile-audience public-audience-switch" role="tablist" aria-label="Morrow services">
          {audienceLinks.map(mode => <button key={mode} type="button" role="tab" aria-selected={menuMode === mode} className={menuMode === mode ? 'active' : ''} onClick={() => selectAudience(mode)}>{mode === 'company' ? 'Company' : mode[0].toUpperCase() + mode.slice(1)}</button>)}
        </div>
        <div className="menu-content">
          <div className="menu-groups">{productGroups[menuMode].map((group, index) => <section className={`menu-group ${openMobileGroup === index ? 'mobile-group-open' : ''}`} key={`${group.nav}-${group.label}`}><button className="menu-group-label" type="button" aria-expanded={openMobileGroup === index} onClick={() => { if (window.innerWidth <= 820) setOpenMobileGroup(openMobileGroup === index ? -1 : index); }}>{group.label}<Icon name="chevron" size={17}/></button><div className="menu-group-items">{group.items.map(item => item.to ? <RouteLink className="menu-item" key={item.label} to={item.to} navigate={navigate} onClick={closeMenu}><span><b>{item.label}</b><small>{item.detail}</small></span><Icon name="chevron" size={16}/></RouteLink> : <div className="menu-item menu-item-muted" key={item.label}><span><b>{item.label}</b><small>{item.detail}</small></span><em>Coming next</em><Icon name="chevron" size={16}/></div>)}</div></section>)}</div>
        </div>
      </div>
    </nav>
  </>, document.body)}
  </>;
}

const heroStoryScenes = [
  { eyebrow: 'Everyday banking, made clearer', title: 'Banking that keeps your next move clear.', body: 'Morrow brings checking, savings, cards, credit, and investing together in one place.', label: 'A clear financial home', image: '/media/morrow_hero_lightmode_4k.png' },
  { eyebrow: 'One clear view', title: 'The money you use, organized around real life.', body: 'See what is available, what is saved, and what needs your attention next.', label: 'The full picture', image: '/media/slideshow2.png' },
  { eyebrow: 'Made for real life', title: 'Move through the money moments that matter.', body: 'From a routine card purchase to a larger plan, Morrow keeps the details close at hand.', label: 'Built around the next decision', image: '/media/morrow-card-visa-payment.png' },
  { eyebrow: 'Ready for what comes next', title: 'Make room for the plans ahead.', body: 'Build a stronger everyday money system with useful products and clear context.', label: 'Built for the next step', image: '/media/slideshow4.png' },
];
const heroStoryImageSources = [
  ...heroStoryScenes.map(scene => scene.image),
];

const pressMarks = [
  ['Fast Company', '/media/press/fastcompany.svg'],
  ['Business Insider', '/media/press/businessinsider.svg'],
  ['The Wall Street Journal', '/media/press/wallstreetjournal.svg'],
  ['CNBC', '/media/press/cnbc.svg'],
  ['Forbes', '/media/press/forbes.svg'],
  ['NerdWallet', '/media/press/nerdwallet.svg'],
  ['USA TODAY', '/media/press/usatoday.svg'],
];

function PressCarousel() {
  return <section className="press-strip wrap" aria-label="Featured in">
    <div className="press-strip-heading"><span className="eyebrow">As seen on</span></div>
    <div className="press-carousel">
      <div className="press-carousel-track">
        {[0, 1].map(copy => <div className="press-carousel-group" aria-hidden={copy === 1} key={copy}>
          {pressMarks.map(([label, source]) => <div className="press-logo-frame" key={`${copy}-${label}`}><img src={source} alt={copy === 1 ? '' : label}/></div>)}
        </div>)}
      </div>
    </div>
  </section>;
}

function HeroStory({ navigate }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [slidesReady, setSlidesReady] = useState(false);

  useEffect(() => {
    let remaining = heroStoryImageSources.length;
    let cancelled = false;
    const markReady = () => {
      remaining -= 1;
      if (!cancelled && remaining === 0) setSlidesReady(true);
    };
    heroStoryImageSources.forEach(source => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = markReady;
      image.onerror = markReady;
      image.src = source;
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!slidesReady || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setSceneIndex(current => (current + 1) % heroStoryScenes.length), 5000);
    return () => window.clearInterval(timer);
  }, [slidesReady]);

  const scene = heroStoryScenes[sceneIndex];

  return <section className="hero-slide-story">
    <div className="hero-slide-shell">
      <div className="hero-story-copy">
        <div className="hero-story-copy-inner">
          <div className="eyebrow"><span className="eyebrow-dot"/> {scene.eyebrow}</div>
          <h1>{scene.title}</h1>
          <p className="hero-lede">{scene.body}</p>
          <form className="hero-email-form" onSubmit={event => { event.preventDefault(); navigate('/open-account'); }}>
            <label className="sr-only" htmlFor="hero-email">Email address</label>
            <input id="hero-email" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="Enter your email" autoComplete="email" required/>
            <button type="submit" className="button button-primary">Get started <Icon name="chevron" size={15}/></button>
          </form>
        </div>
      </div>

      <div className="hero-story-stage" aria-label="Morrow product story">
        <div className={`hero-story-scene hero-story-scene-human ${sceneIndex === 0 ? 'is-active' : ''}`} aria-hidden={sceneIndex !== 0}>
          <img src="/media/morrow_hero_lightmode_4k.png" alt="A person holding a phone showing the Morrow account view." fetchPriority="high" loading="eager" decoding="async"/>
        </div>
        <div className={`hero-story-scene hero-story-scene-dashboard ${sceneIndex === 1 ? 'is-active' : ''}`} aria-hidden={sceneIndex !== 1}>
          <img src="/media/slideshow2.png" alt="Morrow banking app and debit card shown together." loading="eager" decoding="async"/>
        </div>
        <div className={`hero-story-scene hero-story-scene-payment ${sceneIndex === 2 ? 'is-active' : ''}`} aria-hidden={sceneIndex !== 2}>
          <img src="/media/morrow-card-visa-payment.png" alt="A Morrow card being used for a contactless payment." loading="eager" decoding="async"/>
        </div>
        <div className={`hero-story-scene hero-story-scene-four ${sceneIndex === 3 ? 'is-active' : ''}`} aria-hidden={sceneIndex !== 3}>
          <img src="/media/slideshow4.png" alt="A customer holding a Morrow card beside a phone." loading="eager" decoding="async"/>
        </div>
      </div>

      <div className="hero-slide-dots" role="tablist" aria-label="Hero slides">
        {heroStoryScenes.map((item, index) => <button key={item.label} type="button" role="tab" aria-selected={sceneIndex === index} aria-label={`Show slide ${index + 1}`} className={sceneIndex === index ? 'is-active' : ''} onClick={() => setSceneIndex(index)}><span/></button>)}
      </div>
    </div>
  </section>;
}

function PublicHome({ navigate }) {
  return <div className="public-site">
    <PublicHeader navigate={navigate} overlay/>

    <main>
      <HeroStory navigate={navigate}/>

      <PressCarousel/>

      <section className="banking-features-section" id="products">
        <div className="banking-features-inner wrap">
          <h2>Everything you need to bank better.</h2>
          <div className="banking-features-grid">
            <article className="banking-feature-card"><div className="banking-feature-image"><img className="illustration-pig" src="/media/01.webp" alt="Pink piggy bank illustration" loading="lazy"/></div><p>Open a free bank account.<sup>°</sup></p></article>
            <article className="banking-feature-card"><div className="banking-feature-image"><img className="illustration-cash" src="/media/02.webp" alt="Bundled wad of cash illustration" loading="lazy"/></div><p>Borrow cash when you need it.</p></article>
            <article className="banking-feature-card"><div className="banking-feature-image"><img className="illustration-card" src="/media/03-transparent.png" alt="Purple Morrow card illustration" loading="lazy"/></div><p>Build credit as you spend.<sup>⁴</sup></p></article>
            <article className="banking-feature-card"><div className="banking-feature-image"><img className="illustration-wallet" src="/media/04.webp" alt="Purple envelope containing cash illustration" loading="lazy"/></div><p>Get paid up to 2 days early.<sup>²</sup></p></article>
          </div>
          <p className="banking-features-note"><sup>°</sup>Loans and optional services have fees.</p>
        </div>
      </section>

      <section className="public-section split-proof wrap" id="how"><div className="proof-panel proof-chart"><div className="eyebrow">Understand your cash flow</div><h2>Your balance should explain itself.</h2><p>See income, spending, and upcoming money together so the number has useful context.</p><CashFlowChart/></div><div className="proof-panel proof-list"><div className="eyebrow">The next useful action</div><h2>Clarity for the moments between paydays.</h2><div className="proof-list-items"><div><span className="number-chip">01</span><div><b>Know what is available</b><p>Separate money you can spend from money already spoken for.</p></div></div><div><span className="number-chip">02</span><div><b>Move money with the details</b><p>Review the source, destination, timing, and status before you confirm.</p></div></div><div><span className="number-chip">03</span><div><b>Keep the next goal visible</b><p>From an emergency fund to a first investment, make progress tangible.</p></div></div></div></div></section>

      <section className="trust-band" id="trust"><div className="wrap trust-inner"><div><div className="eyebrow light-eyebrow">Security you can use</div><h2>Clear controls when something needs attention.</h2><p>Review account activity, manage your card, and find a specific next step when something does not look right.</p><RouteLink to="/security" navigate={navigate} className="arrow-link light-link">Explore security <Icon name="chevron" size={15}/></RouteLink></div><div className="trust-controls"><div><Icon name="shield" size={20}/><span><b>Card controls</b><small>Freeze or unfreeze from your account</small></span></div><div><Icon name="bell" size={20}/><span><b>Account alerts</b><small>Review changes and pending activity</small></span></div><div><Icon name="user" size={20}/><span><b>Help Center</b><small>Find guidance for a specific task</small></span></div></div></div></section>

      <section className="final-cta wrap"><div><div className="eyebrow">Start with Morrow Checking</div><h2>Make the current picture easier to understand.</h2><p>Start with checking, then bring saving, spending, and planning into one place.</p></div><RouteLink to="/open-account" navigate={navigate} className="button button-primary">Get started <Icon name="chevron" size={16}/></RouteLink></section>
    </main>
    <footer className="public-footer wrap"><BrandMark compact/><div className="footer-links"><RouteLink to="/banking" navigate={navigate}>Products</RouteLink><RouteLink to="/security" navigate={navigate}>Security</RouteLink><RouteLink to="/help" navigate={navigate}>Help</RouteLink><span>© 2026 Morrow Bank</span></div></footer>
  </div>;
}

function InternationalTransferMedia() {
  const [amount, setAmount] = useState('1000');
  const [currency, setCurrency] = useState('EUR');
  const rates = { EUR: 0.92, GBP: 0.79, JPY: 151.4, CAD: 1.36 };
  const symbols = { EUR: '€', GBP: '£', JPY: '¥', CAD: 'C$' };
  const converted = (Number(amount) || 0) * rates[currency];
  return <div className="product-media-stage international-media">
    <video className="international-media-video" src="/media/international-money-trasfer.mp4" autoPlay muted loop playsInline aria-label="Illustrative international money transfer product video"/>
    <div className="international-converter">
      <div className="media-stage-label">Illustrative conversion</div>
      <label><span>Send from the U.S.</span><input inputMode="decimal" value={amount} onChange={event => setAmount(event.target.value)} aria-label="Amount in U.S. dollars"/><b>USD</b></label>
      <label><span>Destination currency</span><select value={currency} onChange={event => setCurrency(event.target.value)} aria-label="Destination currency">{Object.keys(rates).map(code => <option key={code} value={code}>{code}</option>)}</select><b>{symbols[currency]}{converted.toFixed(2)}</b></label>
      <small>Illustrative rate · no transfer initiated</small>
    </div>
  </div>;
}

function ProductMedia({ productKey }) {
  if (productKey === 'savings') return <div className="product-media-stage savings-media"><div className="media-stage-label">Savings goal</div><div className="media-goal-object"><GoalProgress percent={goalProgress(emergencyGoal)}/><div><b>{emergencyGoal.name}</b><span>{money(emergencyGoal.currentAmount, 0)} saved</span></div></div><div className="media-stage-row"><span>Target {emergencyGoal.targetDate}</span><b>{money(goalRemaining(emergencyGoal), 0)} to go</b></div></div>;
  if (productKey === 'cards') return <div className="product-media-stage cards-media"><div className="media-stage-label">Morrow Debit Card</div><CardVisual/><div className="media-control"><span className="status-dot"/> Active <b>Freeze card</b></div></div>;
  if (productKey === 'investing') return <div className="product-media-stage investing-media"><div className="media-stage-label">Portfolio value · demo data</div><b className="media-stage-total">{money(portfolioValue)}</b><span className="media-stage-change">Market values can change</span><CashFlowChart compact/><div className="media-stage-row"><span>Holdings</span><b>{holdings.length} positions</b></div></div>;
  if (productKey === 'credit') return <div className="product-media-stage credit-media"><div className="media-stage-label">Credit snapshot · demo data</div><div className="public-score-object"><div className="public-score-ring"><strong>{credit.score}</strong><small>Good</small></div><div><b>Score factors</b><span>{credit.utilizationPercent}% utilization</span><span>Updated {credit.updatedLabel}</span></div></div><div className="media-stage-row"><span>Change since last month</span><b>+{credit.score - credit.previousScore} points</b></div></div>;
  if (productKey === 'borrowing') return <div className="product-media-stage borrowing-media"><div className="media-stage-label">Illustrative payment estimate</div><div className="media-stage-total">Estimated monthly payment</div><b className="media-stage-balance">{money(loanPayment)}</b><span className="media-stage-change">{(loanFixture.apr * 100).toFixed(2)}% APR · {loanFixture.termMonths} months</span><div className="media-stage-row"><span>Estimated interest</span><b>{money(loanTotalInterest)}</b></div></div>;
  if (productKey === 'security') return <div className="product-media-stage security-media"><div className="media-stage-label">Security review</div><div className="security-media-row"><span className="control-icon"><Icon name="shield"/></span><div><b>Card controls</b><small>Freeze or unfreeze from the app</small></div><Badge tone="info">Available</Badge></div><div className="security-media-row"><span className="control-icon control-amber"><Icon name="bell"/></span><div><b>Account alerts</b><small>Review changes and pending activity</small></div><Badge tone="info">Demo</Badge></div></div>;
  if (productKey === 'help') return <div className="product-media-stage help-media"><div className="media-stage-label">Help Center</div><div className="security-media-row"><span className="control-icon"><Icon name="arrow"/></span><div><b>Why is my transfer pending?</b><small>Timing, review, and next steps</small></div><Icon name="chevron" size={16}/></div><div className="security-media-row"><span className="control-icon control-amber"><Icon name="card"/></span><div><b>How do I freeze my card?</b><small>Find the control and see its status</small></div><Icon name="chevron" size={16}/></div><div className="security-media-row"><span className="control-icon"><Icon name="download"/></span><div><b>Find a statement</b><small>Document guidance and availability</small></div><Icon name="chevron" size={16}/></div></div>;
  if (productKey === 'international') return <InternationalTransferMedia/>;
  return <div className="product-media-stage banking-media"><div className="media-stage-label">Money overview · demo data</div><div className="media-stage-total">Available to spend</div><b className="media-stage-balance">{money(checkingAvailable)}</b><CashFlowChart compact/><div className="media-stage-row"><span>Upcoming</span><b>{scheduled.rent.label} · {money(rentAmount)}</b></div></div>;
}

function PublicEditorialMedia() {
  // Reference photography stays in the media folder for research only. Production
  // pages use original Morrow UI and approved Morrow media instead.
  return null;
}

function PublicProductPage({ productKey, navigate }) {
  const product = publicProducts[productKey] || publicProducts.banking;
  return <div className="public-site"><PublicHeader navigate={navigate}/><main className={`public-product-page wrap ${productKey === 'international' ? 'international-page' : ''}`}><section className="product-page-hero"><div><div className="eyebrow"><span className="eyebrow-dot"/> {product.eyebrow}</div><h1>{product.title}</h1><p>{product.description}</p><div className="hero-actions"><RouteLink to="/open-account" navigate={navigate} className="button button-primary">Open an account <Icon name="chevron" size={16}/></RouteLink><RouteLink to={product.story.next[1]} navigate={navigate} className="text-button">{product.story.next[0]} <Icon name="chevron" size={15}/></RouteLink></div></div><ProductMedia productKey={productKey}/></section><PublicEditorialMedia productKey={productKey}/><section className="product-context"><div className="product-context-copy"><div className="eyebrow">{product.story.eyebrow}</div><h2>{product.story.title}</h2><p>{product.story.body}</p><span className="media-direction"><Icon name="user" size={15}/> Designed around ordinary money decisions.</span></div><div className="context-sequence" aria-label={`${product.eyebrow} product sequence`}>{product.story.steps.map(([title, body], index) => <div key={title}><span>0{index + 1}</span><b>{title}</b><p>{body}</p></div>)}</div></section><section className="product-points"><div><div className="eyebrow">What the product shows</div><h2>Details that help a customer decide what to do next.</h2></div><div>{product.points.map(([title, body], index) => <div className="product-point" key={title}><span>0{index + 1}</span><div><b>{title}</b><p>{body}</p></div></div>)}</div></section><section className="product-route-panel"><div><div className="eyebrow">Continue in the demo</div><h2>{product.proof}</h2></div><RouteLink to={product.story.next[1]} navigate={navigate} className="button button-secondary">{product.story.next[0]} <Icon name="chevron" size={16}/></RouteLink></section><section className="product-page-note"><Icon name="info" size={18}/><p>This is a fictional product demonstration. Product screens use synthetic data and do not provide banking, credit, investing, or lending services.</p></section></main><footer className="public-footer wrap"><BrandMark compact/><div className="footer-links"><RouteLink to="/help" navigate={navigate}>Help</RouteLink><RouteLink to="/security" navigate={navigate}>Security</RouteLink><span>© 2026 Morrow Bank</span></div></footer></div>;
}

function AccessPage({ kind, navigate }) {
  const opening = kind === 'open';
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const title = opening ? (step === 1 ? 'Start your demo account.' : step === 2 ? 'Review the demo terms.' : 'Your demo account is ready.') : 'Sign in to the demo account.';
  const continueFlow = () => {
    if (step === 1 && !email.includes('@')) { setError('Enter an email address to continue.'); return; }
    setError('');
    if (!opening || step === 2) { setStep(3); window.setTimeout(() => navigate('/app'), 650); return; }
    setStep(2);
  };
  return <div className="public-site access-site"><PublicHeader navigate={navigate}/><main className="access-page wrap"><section className="access-card panel"><RouteLink to="/" navigate={navigate} className="text-button">Back to Morrow</RouteLink><div className="eyebrow">{opening ? 'Open an account' : 'Sign in'}</div><h1>{title}</h1>{step < 3 ? <><p>{opening ? 'This is a fictional product demo. No real account, funds, or credit application will be created.' : 'Use any email address to enter the fictional Morrow demo account.'}</p>{step === 1 && <label>Email address<input type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email"/></label>}{step === 2 && <label className="check-label access-consent"><input type="checkbox" defaultChecked/> I understand this is a fictional demo and no real financial service is being provided.</label>}{error && <div className="form-error" role="alert">{error}</div>}<Button onClick={continueFlow}>{opening && step === 1 ? 'Continue' : opening ? 'Create demo account' : 'Sign in'} <Icon name="chevron" size={15}/></Button></> : <div className="access-complete"><span className="success-circle"><Icon name="check" size={25}/></span><h2>Opening your demo account</h2><p>Taking you to a fictional, pre-provisioned Morrow account.</p></div>}</section></main></div>;
}

function Sidebar({ active, setActive, onClose, onSignOut }) {
  const itemButton = (item) => <button key={item.id} className={active === item.id ? 'active' : ''} onClick={() => { setActive(item.id); onClose?.(); }}><Icon name={item.icon}/><span>{item.label}</span>{item.id === 'transactions' && <em>3</em>}</button>;
  return <aside className="sidebar"><div className="sidebar-brand"><BrandMark compact/><button className="sidebar-close" onClick={onClose} aria-label="Close menu"><Icon name="close" size={18}/></button></div><button className="sidebar-account" onClick={() => setActive('settings')}><div className="avatar">JM</div><div><b>{customer.name}</b><small>Personal demo account</small></div><Icon name="chevron" size={15}/></button><nav className="side-nav"><span className="nav-label">Money</span>{navItems.slice(0, 6).map(itemButton)}<span className="nav-label nav-label-space">Products</span>{navItems.slice(6, 9).map(itemButton)}<span className="nav-label nav-label-space">Insights</span>{itemButton(navItems[9])}</nav><div className="sidebar-bottom"><button onClick={() => setActive('support')}><Icon name="info"/><span>Help & support</span></button><button onClick={() => setActive('settings')}><Icon name="user"/><span>Settings</span></button><button onClick={onSignOut}><Icon name="arrow"/><span>Sign out</span></button><div className="sidebar-demo"><Icon name="info" size={15}/><span><b>Fictional demo</b><small>Balances and activity are simulated</small></span></div></div></aside>;
}

function AppShell({ pathname, navigate, onSignOut }) {
  const active = Object.entries(appPaths).find(([, path]) => path === pathname)?.[0] || 'overview';
  const setActive = (next) => navigate(appPaths[next] || appPaths.overview);
  const [mobileNav, setMobileNav] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const [goalOpen, setGoalOpen] = useState(false);
  const [cardFrozen, setCardFrozen] = useState(false);
  const [toast, setToast] = useState(null);
  const [externalPayees, setExternalPayees] = useState(() => readStored('morrow.externalPayees', []));
  const [transferRecords, setTransferRecords] = useState(() => readStored('morrow.transferRecords', []));
  const [sessionRestricted, setSessionRestricted] = useState(false);

  const showToast = (message, tone = 'success') => { setToast({ message, tone }); window.setTimeout(() => setToast(null), 3600); };
  const savePayee = (payee) => setExternalPayees(current => { const next = [...current.filter(item => item.id !== payee.id), payee]; writeStored('morrow.externalPayees', next); return next; });
  const recordTransfer = (record) => setTransferRecords(current => { const next = [record, ...current]; writeStored('morrow.transferRecords', next); return next; });
  const closeTransfer = (requiresVerification = false) => { setTransferOpen(false); if (requiresVerification) setSessionRestricted(true); };
  const completeVerification = () => { setSessionRestricted(false); showToast('Face verification complete. Your session is available again.'); };
  const renderPage = () => {
    const props = { setActive, showToast, openTransfer: () => setTransferOpen(true), openGoal: () => setGoalOpen(true), cardFrozen, setCardFrozen, externalPayees, transferRecords };
    if (active === 'overview') return <OverviewPage {...props}/>;
    if (active === 'accounts') return <AccountsPage {...props}/>;
    if (active === 'transactions') return <TransactionHistoryPage {...props}/>;
    if (active === 'move') return <MoveMoneyPageWithState {...props}/>;
    if (active === 'goals') return <GoalsPage {...props}/>;
    if (active === 'cards') return <CardsPage {...props}/>;
    if (active === 'investing') return <InvestingPage {...props}/>;
    if (active === 'credit') return <CreditPage {...props}/>;
    if (active === 'borrowing') return <BorrowingPage {...props}/>;
    if (active === 'insights') return <InsightsPage {...props}/>;
    if (active === 'settings') return <SettingsPage {...props}/>;
    return <SupportPage {...props}/>;
  };
  return <div className="app-shell"><div className={`sidebar-drawer ${mobileNav ? 'open' : ''}`}><Sidebar active={active} setActive={setActive} onClose={() => setMobileNav(false)} onSignOut={onSignOut}/></div><div className="app-main"><header className="app-topbar"><button className="topbar-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation" aria-expanded={mobileNav}><Icon name="menu"/></button><div className="topbar-title"><span className="desktop-only">Personal demo account</span><span className="mobile-only">Morrow</span></div><div className="topbar-actions"><button className="topbar-profile" onClick={() => setActive('settings')}><span className="avatar small-avatar">JM</span><span className="desktop-only">{customer.firstName}</span><Icon name="chevron" size={14}/></button></div></header><main className="app-content">{renderPage()}</main></div>{transferOpen && <TransferFlowModal payees={externalPayees} onPayeeAdded={savePayee} onClose={closeTransfer} onTransferOutcome={(record) => { recordTransfer(record); if (record.status === 'Reversed') showToast('Transfer reversed. Your funds have been returned.', 'error'); else showToast(`Receipt ${record.reference} generated.`); }} />}{goalOpen && <GoalModal onClose={() => setGoalOpen(false)} onComplete={(message) => { setGoalOpen(false); showToast(message); }}/>} {sessionRestricted && <div className="modal-backdrop"><div className="modal verification-required" role="dialog" aria-modal="true" aria-labelledby="session-restricted-title"><div className="modal-header"><div><div className="eyebrow">Security review</div><h2 id="session-restricted-title">Session restricted</h2></div></div><div className="verification-prompt"><span className="confirm-icon"><Icon name="shield" size={22}/></span><h3>Face verification required</h3><p>Complete verification before taking another account action.</p><Button onClick={completeVerification}>Complete face verification <Icon name="chevron" size={15}/></Button></div></div></div>}{toast && <div className={`toast toast-${toast.tone}`} role="status" aria-live="polite"><span><Icon name={toast.tone === 'success' ? 'check' : 'info'} size={16}/></span>{toast.message}</div>}</div>;
}

function PageHeader({ eyebrow, title, description, action, children }) { return <div className="page-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="page-header-action">{action}</div>}{children}</div>; }
function SectionHeader({ title, link, onClick }) { return <div className="section-header"><h2>{title}</h2>{link && (onClick ? <button className="section-link" onClick={onClick}>{link}<Icon name="chevron" size={14}/></button> : <span className="section-link section-link-static">{link}</span>)}</div>; }

function OverviewPage({ setActive, openTransfer, openGoal, showToast, cardFrozen, setCardFrozen }) {
  return <div className="dashboard-page"><PageHeader eyebrow={period.asOfLabel} title={`Good morning, ${customer.firstName}.`} description="Here’s your money at a glance." action={<Button onClick={openTransfer} icon="arrow">Move money</Button>}/>
    <div className="overview-grid"><div className="overview-main"><div className="balance-card panel"><div className="balance-top"><span className="panel-label">Total available money <button className="inline-icon" aria-label="About total available money"><Icon name="info" size={14}/></button></span><button className="inline-icon" aria-label="Hide balance"><Icon name="eye" size={17}/></button></div><div className="total-balance">{money(totalAvailable)}</div><div className="balance-change"><span className="trend-up">↑ {money(cashFlow.net)}</span> since {period.startLabel}</div><div className="balance-breakdown"><div><span className="balance-icon checking-icon"><Icon name="wallet" size={16}/></span><span><small>{checkingAccount.name}</small><b>{money(checkingAvailable)}</b></span></div><div><span className="balance-icon savings-icon"><Icon name="target" size={16}/></span><span><small>{savingsAccount.name}</small><b>{money(savingsAvailable)}</b></span></div><div><span className="balance-icon invest-icon"><Icon name="chart" size={16}/></span><span><small>{investingAccount.name}</small><b>{money(portfolioValue)}</b></span></div></div></div><div className="panel cash-panel"><SectionHeader title="Cash flow" link="View insights" onClick={() => setActive('insights')}/><CashFlowChart/></div></div><div className="overview-side"><div className="panel quick-panel"><SectionHeader title="Quick actions"/><div className="quick-grid"><button onClick={openTransfer}><span className="quick-icon green-quick"><Icon name="arrow"/></span><b>Move money</b><small>Between accounts</small></button><button onClick={openGoal}><span className="quick-icon amber-quick"><Icon name="target"/></span><b>Create a goal</b><small>Start saving</small></button><button onClick={() => setActive('cards')}><span className="quick-icon blue-quick"><Icon name="card"/></span><b>Manage cards</b><small>Controls & details</small></button><button onClick={() => showToast('Statements are ready to download.', 'success')}><span className="quick-icon purple-quick"><Icon name="download"/></span><b>View statements</b><small>{period.label}</small></button></div></div><div className="panel card-mini-panel"><SectionHeader title="Your primary card" link="Manage" onClick={() => setActive('cards')}/><div className="card-mini-body"><CardVisual frozen={cardFrozen}/><div className="card-mini-details"><div><small>Available to spend</small><b>{money(primaryCardBalance.availableToSpend)}</b></div><div className="card-mini-status"><span className={`status-dot ${cardFrozen ? 'status-red' : ''}`}/>{cardFrozen ? 'Frozen' : 'Active'}<button onClick={() => { setCardFrozen(!cardFrozen); showToast(cardFrozen ? 'Your card is active again.' : 'Your card is frozen.', 'success'); }}>{cardFrozen ? 'Unfreeze' : 'Freeze'}</button></div></div></div></div></div></div>
    <div className="below-grid"><div className="panel activity-panel"><SectionHeader title="Recent activity" link="View all" onClick={() => setActive('transactions')}/><div className="transaction-list">{transactions.slice(0, 5).map(tx => <TransactionRow key={tx.id} tx={tx}/>)}</div></div><div className="panel goal-panel"><SectionHeader title="Keep your goals in view" link="See goals" onClick={() => setActive('goals')}/><div className="goal-summary"><GoalProgress percent={goalProgress(emergencyGoal)}/><div><span className="panel-label">{emergencyGoal.name}</span><b className="goal-amount">{money(emergencyGoal.currentAmount, 0)} <small>of {money(emergencyGoal.targetAmount, 0)}</small></b><div className="progress-line"><i style={{ width: `${goalProgress(emergencyGoal)}%` }}/></div><p>{money(goalRemaining(emergencyGoal), 0)} left · Target {emergencyGoal.targetDate}</p><button className="text-button green-text" onClick={openGoal}>Add money <Icon name="chevron" size={14}/></button></div></div><div className="goal-divider"/><div className="next-obligation"><span className="date-tile"><b>{scheduled.rent.day}</b><small>{scheduled.rent.month}</small></span><div><b>{scheduled.rent.label}</b><small>Due in 4 days · {checkingAccount.name}</small></div><strong>{money(rentAmount)}</strong></div></div></div>
  </div>;
}

function TransactionRow({ tx, onClick }) { return <button className="transaction-row" onClick={onClick}><span className={`merchant-dot ${tx.color}`}>{tx.initials}</span><span className="tx-main"><b>{tx.merchant}</b><small>{tx.category} · {tx.date}</small></span><span className="tx-amount"><b className={tx.amount > 0 ? 'positive' : ''}>{tx.amount > 0 ? '+' : '−'}{money(Math.abs(tx.amount))}</b><small className={`tx-status ${tx.status.toLowerCase()}`}>{tx.status}</small></span><Icon name="chevron" size={15}/></button>; }

function AccountsPage({ openTransfer }) { return <div className="inner-page"><PageHeader eyebrow="Your money" title="Accounts" description="The accounts that make up your financial home base." action={<Button onClick={openTransfer} icon="arrow">Move money</Button>}/><div className="account-cards"><div className="account-card primary-account"><div className="account-card-head"><span className="account-type"><span className="account-symbol"><Icon name="wallet" size={17}/></span> {checkingAccount.type}</span></div><div className="account-balance">{money(checkingAvailable)}</div><span className="account-sub">Available balance</span><div className="account-card-foot"><span>{checkingAccount.masked}</span><span>Routing details <Icon name="chevron" size={13}/></span></div></div><div className="account-card savings-account"><div className="account-card-head"><span className="account-type"><span className="account-symbol"><Icon name="target" size={17}/></span> {savingsAccount.type}</span></div><div className="account-balance">{money(savingsAvailable)}</div><span className="account-sub">Available balance</span><div className="account-card-foot"><span>{savingsAccount.masked}</span><span>{savingsAccount.apy.toFixed(2)}% APY <Icon name="info" size={13}/></span></div></div><div className="account-card investment-account"><div className="account-card-head"><span className="account-type"><span className="account-symbol"><Icon name="chart" size={17}/></span> {investingAccount.name}</span></div><div className="account-balance">{money(portfolioValue)}</div><span className="account-sub">Market value <span className="trend-up">↑ {balances.investing.changePercent}%</span></span><div className="account-card-foot"><span>{investingAccount.type}</span><span>View portfolio <Icon name="chevron" size={13}/></span></div></div></div><div className="panel account-detail-panel"><SectionHeader title="Checking activity" link="Download statement"/><div className="account-detail-bar"><div><small>Current balance</small><b>{money(balances.checking.current)}</b></div><div><small>Pending</small><b>{money(balances.checking.pending)}</b></div><div><small>Available to spend</small><b>{money(checkingAvailable)}</b></div><div><small>Next direct deposit</small><b>{period.nextDirectDepositLabel}</b></div></div><div className="transaction-list">{transactions.slice(0, 5).map(tx => <TransactionRow key={tx.id} tx={tx}/>)}</div></div></div>; }

function MoveMoneyPage({ openTransfer }) { return <div className="inner-page"><PageHeader eyebrow="Money movement" title="Move money" description="Move money between your accounts or schedule it for later." action={<Button onClick={openTransfer} icon="plus">New transfer</Button>}/><div className="move-hero panel"><div className="move-illustration"><span className="move-node node-one"><Icon name="wallet"/></span><span className="move-path"><i/><i/><i/></span><span className="move-node node-two"><Icon name="target"/></span></div><div><h2>Money moves with a plan.</h2><p>Review every detail before you confirm. Scheduled and completed transfers stay here for easy reference.</p><Button onClick={openTransfer} icon="arrow">Start a transfer</Button></div></div><div className="section-header"><h2>Upcoming movement</h2></div><div className="scheduled-list panel"><div className="scheduled-row"><span className="date-tile"><b>{scheduled.goalContribution.day}</b><small>{scheduled.goalContribution.month}</small></span><div><b>{scheduled.goalContribution.label}</b><small>{checkingAccount.name} → {scheduled.goalContribution.destination} · {scheduled.goalContribution.status}</small></div><strong>{money(goalContribution)}</strong><Badge tone="info">{scheduled.goalContribution.status}</Badge></div><div className="scheduled-row"><span className="date-tile"><b>{scheduled.rent.day}</b><small>{scheduled.rent.month}</small></span><div><b>{scheduled.rent.label}</b><small>{checkingAccount.name} → {scheduled.rent.destination} · {scheduled.rent.status}</small></div><strong>{money(rentAmount)}</strong><Badge>{scheduled.rent.status}</Badge></div></div></div>; }

function GoalsPage({ openGoal }) { return <div className="inner-page"><PageHeader eyebrow="Savings" title="Goals" description="Give every goal a place to grow." action={<Button onClick={openGoal} icon="plus">Create a goal</Button>}/><div className="goals-highlight panel"><div><div className="eyebrow">Your focus this month</div><h2>{emergencyGoal.name}</h2><p>At this pace, you’re on track to reach your target by {emergencyGoal.targetDate}.</p><div className="progress-line wide-line"><i style={{ width: `${goalProgress(emergencyGoal)}%` }}/></div><div className="goals-highlight-meta"><b>{money(emergencyGoal.currentAmount, 0)} <small>saved</small></b><span>{money(goalRemaining(emergencyGoal), 0)} to go</span><span>{goalProgress(emergencyGoal)}% funded</span></div></div><GoalProgress percent={goalProgress(emergencyGoal)}/></div><div className="section-header"><h2>All goals</h2><span className="muted-copy">{money(totalGoalSavings, 0)} saved</span></div><div className="goal-grid">{goals.map(goal => <div key={goal.id} className={`goal-tile goal-tile-${goal.tone}`}><div className="goal-tile-top"><span className="goal-icon"><Icon name={goal.icon}/></span></div><b>{goal.name}</b><small>{money(goal.currentAmount, 0)} of {money(goal.targetAmount, 0)}</small><div className="progress-line"><i style={{ width: `${goalProgress(goal)}%` }}/></div><span>Target {goal.targetDate}</span></div>)}<button className="goal-tile goal-add-tile" onClick={openGoal}><span><Icon name="plus" size={22}/></span><b>Start a new goal</b><small>Make something important easier to plan for.</small></button></div></div>; }

function CardsPage({ cardFrozen, setCardFrozen, showToast }) { return <div className="inner-page"><PageHeader eyebrow="Morrow cards" title="Cards" description="Your cards, controls, and spending activity." action={<Button variant="secondary" icon="plus">Add a card</Button>}/><div className="cards-overview"><div className="card-product-panel panel"><div className="card-product-copy"><div className="eyebrow">Primary debit card</div><h2>In your hands, wherever you are.</h2><p>Freeze your card, manage spending controls, and keep an eye on what’s happening.</p><div className="card-control-list"><button onClick={() => { setCardFrozen(!cardFrozen); showToast(cardFrozen ? 'Your card is active again.' : 'Your card is frozen.', 'success'); }}><span className={`control-icon ${cardFrozen ? 'control-danger' : ''}`}><Icon name={cardFrozen ? 'lock' : 'shield'}/></span><span><b>{cardFrozen ? 'Unfreeze card' : 'Freeze card'}</b><small>{cardFrozen ? 'Ready to use again' : 'Stop new purchases instantly'}</small></span><span className="toggle-switch"><i className={cardFrozen ? 'on' : ''}/></span></button><button><span className="control-icon control-blue"><Icon name="card"/></span><span><b>Digital wallet</b><small>Add to Apple Pay or Google Pay</small></span><Icon name="chevron" size={16}/></button><button><span className="control-icon control-amber"><Icon name="list"/></span><span><b>Spending controls</b><small>Set limits and merchant categories</small></span><Icon name="chevron" size={16}/></button></div></div><div className="large-card-wrap"><CardVisual frozen={cardFrozen}/><span className={`large-card-status ${cardFrozen ? 'frozen-status' : ''}`}><span className="status-dot"/> {cardFrozen ? 'Frozen' : primaryCard.status} · ending {primaryCard.lastFour}</span></div></div><div className="panel card-activity"><SectionHeader title="Card activity" link="View all"/><div className="transaction-list">{transactions.filter(tx => tx.card.includes(primaryCard.name.split(' ')[1])).slice(0, 4).map(tx => <TransactionRow key={tx.id} tx={tx}/>)}</div></div></div></div>; }

function InvestingPage() { const [range, setRange] = useState('1M'); const [recurring, setRecurring] = useState(false); return <div className="inner-page"><PageHeader eyebrow="Morrow Investing" title="Investing" description="A simple view of your portfolio, holdings, and goals." action={<Button icon="plus">Invest money</Button>}/><div className="investment-top"><div className="panel portfolio-panel"><div className="portfolio-top"><div><span className="panel-label">Portfolio value</span><h2>{money(portfolioValue)}</h2><span className="trend-up">↑ {money(balances.investing.changeAmount)} ({balances.investing.changePercent}%)</span> <small className="muted-copy">all time</small></div><div className="range-tabs">{['1W','1M','3M','1Y','All'].map(item => <button key={item} className={range === item ? 'active' : ''} onClick={() => setRange(item)}>{item}</button>)}</div></div><div className="investment-chart"><svg viewBox="0 0 720 210" preserveAspectRatio="none" role="img" aria-label={`Portfolio performance over ${range}`}><defs><linearGradient id="investFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4f9078" stopOpacity=".24"/><stop offset="1" stopColor="#4f9078" stopOpacity="0"/></linearGradient></defs><path d="M0 160 C32 150 52 168 82 145 S126 158 153 120 190 137 215 127 246 140 271 95 306 113 333 91 358 101 382 64 422 89 448 72 476 90 511 53 542 71 568 42 604 56 637 31 668 49 720 16 V210 H0Z" fill="url(#investFill)"/><path d="M0 160 C32 150 52 168 82 145 S126 158 153 120 190 137 215 127 246 140 271 95 306 113 333 91 358 101 382 64 422 89 448 72 476 90 511 53 542 71 568 42 604 56 637 31 668 49 720 16" fill="none" stroke="#4f9078" strokeWidth="3"/></svg><div className="chart-axis"><span>{period.startLabel}</span><span>{period.midpointLabel}</span><span>{period.endLabel}</span></div></div><p className="disclosure">Investments can go down as well as up. Past performance is not a guarantee of future results.</p></div><div className="panel recurring-panel"><div className="eyebrow">Set it and keep it moving</div><h3>Recurring investment</h3><p>Invest a little on a schedule that works for you.</p><div className="recurring-amount">{money(balances.investing.recurringAmount)} <small>monthly</small></div><button className={`toggle-row ${recurring ? 'enabled' : ''}`} onClick={() => setRecurring(!recurring)}><span className="toggle-switch"><i className={recurring ? 'on' : ''}/></span><span>{recurring ? 'Recurring investment is on' : 'Turn on recurring investment'}</span></button><small className="muted-copy">Next investment · {balances.investing.nextInvestmentLabel}</small></div></div><div className="panel holdings-panel"><SectionHeader title="Holdings" link="Explore investments"/><div className="holdings-table"><div className="holding-row table-head"><span>Investment</span><span>Shares</span><span>Value</span><span>Today</span></div>{holdings.map(holding => <div className="holding-row" key={holding.id}><span><i className={`holding-logo ${holding.tone}-logo`}>{holding.logo}</i><b>{holding.name}</b><small>{holding.ticker}</small></span><span>{holding.shares}</span><span>{money(holding.value)}</span><span className={holding.today === '—' ? '' : 'trend-up'}>{holding.today}</span></div>)}</div></div></div>; }


function TransactionsPage() { const [query, setQuery] = useState(''); const [filter, setFilter] = useState('All'); const [selected, setSelected] = useState(null); const filtered = transactions.filter(tx => (filter === 'All' || tx.category === filter) && tx.merchant.toLowerCase().includes(query.toLowerCase())); return <div className="inner-page"><PageHeader eyebrow="Morrow Checking" title="Transactions" description="Every purchase, payment, and deposit in one place."/><div className="panel transactions-panel"><div className="transaction-toolbar"><label className="search-field"><Icon name="search" size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search transactions" aria-label="Search transactions"/></label><select value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter transactions"><option>All</option><option>Groceries</option><option>Income</option><option>Bills & utilities</option><option>Dining</option><option>Transfer</option></select><button className="filter-button"><Icon name="list" size={16}/> Filters</button></div><div className="transactions-total"><span><b>{filtered.length}</b> transactions</span><span>{period.label}</span></div><div className="transaction-list">{filtered.length ? filtered.map(tx => <TransactionRow key={tx.id} tx={tx} onClick={() => setSelected(tx)}/>) : <div className="empty-state"><span className="empty-icon"><Icon name="search"/></span><b>No transactions found</b><p>Try a different search or filter.</p></div>}</div></div>{selected && <div className="detail-drawer"><div className="drawer-top"><span>Transaction details</span><button className="inline-icon" onClick={() => setSelected(null)}><Icon name="close"/></button></div><span className={`merchant-dot large-dot ${selected.color}`}>{selected.initials}</span><h2>{selected.merchant}</h2><strong className="drawer-amount">{selected.amount > 0 ? '+' : '−'}{money(Math.abs(selected.amount))}</strong><Badge tone={selected.status.toLowerCase() === 'completed' ? 'success' : 'warning'}>{selected.status}</Badge><div className="detail-fields"><div><small>Date</small><b>{selected.date}</b></div><div><small>Category</small><b>{selected.category}</b></div><div><small>Paid with</small><b>{selected.card}</b></div><div><small>Transaction ID</small><b>MRW-0924-{selected.id}84</b></div></div><Button variant="secondary" onClick={() => setSelected(null)}>Done</Button></div>}</div>; }








function CreditPage() { const scoreDelta = credit.score - credit.previousScore; const scorePosition = ((credit.score - credit.scoreRange.min) / (credit.scoreRange.max - credit.scoreRange.min)) * 100; return <div className="inner-page"><PageHeader eyebrow="Credit" title="Know what’s shaping your score." description="A clear view of fictional demo data, score history, and the factors behind it."/><div className="credit-grid"><div className="panel score-panel"><div className="eyebrow">Demo credit snapshot</div><div className="score-wrap"><div className="score-ring"><div><strong>{credit.score}</strong><small>Good</small></div></div><div><p>Your score is <b>{scoreDelta} points higher</b> than last month.</p><span className="muted-copy">Fictional data · Updated {credit.updatedLabel}</span></div></div><div className="score-range"><span>{credit.scoreRange.min}</span><i><b style={{ left: `${scorePosition}%` }}/></i><span>{credit.scoreRange.max}</span></div><button className="text-button green-text">View score history <Icon name="chevron" size={14}/></button></div><div className="panel factors-panel"><SectionHeader title="Score factors" link="Learn more"/>{credit.factors.map(factor => <div className="factor-row" key={factor.name}><span className={`factor-icon factor-${factor.tone}`}><Icon name={factor.icon}/></span><div><b>{factor.name}</b><small>{factor.rating} · {factor.weight}% of your score</small></div><strong>{factor.rating}</strong></div>)}</div></div><div className="panel credit-alert"><span className="alert-icon"><Icon name="info"/></span><div><b>Keep your utilization in view</b><p>Your reported card balance is {credit.utilizationPercent}% of your available credit. Paying before the statement date may lower the reported balance.</p></div><button className="section-link">Learn more <Icon name="chevron" size={14}/></button></div></div>; }

function BorrowingPage() { const [amount, setAmount] = useState(loanAmount); const [termMonths, setTermMonths] = useState(loanFixture.termMonths); const monthly = amortizingLoanPayment({ principal: amount, apr: loanFixture.apr, termMonths }); const interest = loanInterest({ principal: amount, apr: loanFixture.apr, termMonths }); return <div className="inner-page"><PageHeader eyebrow="Borrowing" title="Plan before you borrow." description="Explore an illustrative estimate and understand the payment before you apply."/><div className="borrow-grid"><div className="panel calculator-panel"><div className="eyebrow">Illustrative personal-loan estimate</div><h2>What would you like to cover?</h2><div className="loan-field"><label>Loan amount</label><b>{money(amount, 0)}</b><input type="range" min={loanFixture.minAmount} max={loanFixture.maxAmount} step={loanFixture.step} value={amount} onChange={event => setAmount(Number(event.target.value))}/><div><span>{money(loanFixture.minAmount, 0)}</span><span>{money(loanFixture.maxAmount, 0)}</span></div></div><div className="loan-field"><label>Repayment term</label><div className="term-options">{loanFixture.terms.map(term => <button key={term} className={termMonths === term ? 'selected' : ''} onClick={() => setTermMonths(term)}>{term} months</button>)}</div></div><div className="estimate-row"><span>Estimated monthly payment <Icon name="info" size={14}/></span><b>{money(monthly)}</b></div><Button disabled>Check your options</Button><small className="disclosure">This demo does not run a credit check or return an offer. A real application would show eligibility, rate, and terms before you decide.</small></div><div className="panel offer-panel"><span className="offer-mark"><Icon name="spark"/></span><div className="eyebrow">Illustrative cost</div><h2>See the full payment picture.</h2><p>Use the amount and term controls to compare the estimated payment and total interest. Final terms would depend on eligibility.</p><div className="offer-line"><span>Estimated APR</span><b>{(loanFixture.apr * 100).toFixed(2)}%</b></div><div className="offer-line"><span>Estimated total interest</span><b>{money(interest)}</b></div><Button variant="secondary" disabled>View options</Button></div></div><div className="panel repayment-panel"><SectionHeader title="How repayment works"/><div className="repayment-steps"><div><span>01</span><b>Choose an amount</b><p>Start with what the expense actually requires.</p></div><div><span>02</span><b>Review the full cost</b><p>See the payment, rate, and total interest together.</p></div><div><span>03</span><b>Make a decision</b><p>Apply only when the payment fits your plan.</p></div></div></div></div>; }

function InsightsPage() { const recurringTotal = sumValues(fixture.recurringExpenses, 'amount'); return <div className="inner-page"><PageHeader eyebrow="Insights" title="Make your money easier to read." description="A few useful signals from your accounts this month."/><div className="insight-grid"><div className="panel insight-spend"><div className="eyebrow">{period.label} spending</div><h2>{money(cashFlow.spending)}</h2><span className="trend-down">↓ {fixture.trends.spendingChangePercent}% from August</span><div className="spend-bars"><div style={{ '--h': '62%' }}><i/><span>Housing</span></div><div style={{ '--h': '44%' }}><i/><span>Food</span></div><div style={{ '--h': '30%' }}><i/><span>Transport</span></div><div style={{ '--h': '22%' }}><i/><span>Health</span></div><div style={{ '--h': '16%' }}><i/><span>Other</span></div></div></div><div className="panel insight-recurring"><SectionHeader title="Recurring expenses" link="View all"/>{fixture.recurringExpenses.map(expense => <div className="recurring-item" key={expense.merchant}><span className={`merchant-dot ${expense.color}`}>{expense.initials}</span><div><b>{expense.merchant}</b><small>{expense.dueLabel}</small></div><strong>{money(expense.amount)}</strong></div>)}<small className="muted-copy">{money(recurringTotal)} recurring each month</small></div></div><div className="panel insight-tip"><span className="tip-icon"><Icon name="spark"/></span><div><div className="eyebrow">A useful next step</div><h3>You have {money(goalRemaining(emergencyGoal), 0)} left to reach your emergency-fund goal.</h3><p>A {money(goalContribution, 0)} contribution keeps you on track for your December target.</p><button className="text-button green-text">Review goal <Icon name="chevron" size={14}/></button></div></div></div>; }

function SettingsPage() { return <div className="inner-page"><PageHeader eyebrow="Profile & settings" title="Your account settings" description="Review the details and controls connected to this fictional demo account."/><div className="settings-grid"><section className="panel settings-section"><SectionHeader title="Personal details"/><div className="settings-row"><span><b>{customer.name}</b><small>Demo account holder</small></span><Badge tone="info">Fictional</Badge></div><div className="settings-row"><span><b>Contact preferences</b><small>Notifications are not connected in this demo.</small></span><Badge>Unavailable</Badge></div></section><section className="panel settings-section"><SectionHeader title="Security"/><div className="settings-row"><span><b>Device approvals</b><small>Security review states are simulated for product demonstration.</small></span><Badge tone="info">Demo</Badge></div><div className="settings-row"><span><b>Account alerts</b><small>Review transfer and card-control states in the app.</small></span><Badge tone="info">Demo</Badge></div></section><section className="panel settings-section"><SectionHeader title="Documents"/><div className="settings-row"><span><b>Statements and proof of account</b><small>Document delivery is not available in this demo yet.</small></span><Badge>Unavailable</Badge></div></section></div></div>; }

function SupportPage() { return <div className="inner-page"><PageHeader eyebrow="Help & support" title="How can we help?" description="Find an answer or send a secure message to our support team."/><div className="support-search"><Icon name="search"/><input placeholder="Search help articles" aria-label="Search help articles"/></div><div className="support-grid"><div className="support-topic"><span><Icon name="arrow"/></span><b>Move money</b><small>Transfers, timing, and limits</small></div><div className="support-topic"><span><Icon name="card"/></span><b>Cards</b><small>Freeze, replace, or add to wallet</small></div><div className="support-topic"><span><Icon name="download"/></span><b>Statements</b><small>Download and understand documents</small></div><div className="support-topic"><span><Icon name="shield"/></span><b>Security</b><small>Protect your account and devices</small></div></div><div className="panel help-list"><SectionHeader title="Popular help"/><button><div><b>Why is my transfer pending?</b><small>Understand timing and next steps</small></div><Icon name="chevron"/></button><button><div><b>How do I download proof of account?</b><small>Get an official account document</small></div><Icon name="chevron"/></button><button><div><b>How can I freeze my card?</b><small>Stop new purchases in a tap</small></div><Icon name="chevron"/></button></div></div>; }



function TransferModal({ onClose, onComplete }) { const [step, setStep] = useState(1); const [amount, setAmount] = useState(String(goalContribution)); const [status, setStatus] = useState(''); const next = () => { if (step < 3) setStep(step + 1); else { setStatus('pending'); window.setTimeout(() => onComplete(`Transfer scheduled for ${scheduled.goalContribution.arrivalLabel}.`), 900); } }; return <div className="modal-backdrop"><div className="modal transfer-modal"><div className="modal-header"><div><div className="eyebrow">Move money</div><h2>{status ? 'Transfer pending' : 'Start a transfer'}</h2></div><button className="inline-icon" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div>{status ? <div className="modal-success"><span className="success-circle"><Icon name="check" size={25}/></span><h3>Your transfer is scheduled.</h3><p>{money(Number(amount) || 0)} will move from {checkingAccount.name} to {emergencyGoal.name} on {scheduled.goalContribution.arrivalLabel}.</p><Badge tone="info">Scheduled</Badge></div> : <><div className="stepper"><span className="complete">1 <small>Details</small></span><i className={step > 1 ? 'active' : ''}/><span className={step > 1 ? 'complete' : ''}>2 <small>Review</small></span><i className={step > 2 ? 'active' : ''}/><span className={step > 2 ? 'complete' : ''}>3 <small>Confirm</small></span></div>{step === 1 && <div className="form-stack"><label>From<select><option>{checkingAccount.name} · {money(checkingAvailable)}</option><option>{savingsAccount.name} · {money(savingsAvailable)}</option></select></label><label>To<select><option>{emergencyGoal.name} · {money(emergencyGoal.currentAmount)}</option><option>{savingsAccount.name} · {money(savingsAvailable)}</option></select></label><label>Amount<div className="input-money"><span>$</span><input value={amount} onChange={event => setAmount(event.target.value)}/></div></label><label className="check-label"><input type="checkbox"/> Make this a recurring transfer</label></div>}{step === 2 && <div className="review-stack"><div className="review-route"><span className="route-avatar checking-icon"><Icon name="wallet"/></span><div><small>From</small><b>{checkingAccount.name}</b></div><Icon name="arrow" size={18}/><span className="route-avatar savings-icon"><Icon name="target"/></span><div><small>To</small><b>{emergencyGoal.name}</b></div></div><div className="review-amount"><small>Amount</small><b>{money(Number(amount) || 0)}</b><span>Arrives {scheduled.goalContribution.arrivalLabel}</span></div><div className="info-callout"><Icon name="info" size={16}/><span>This transfer will be scheduled for the next available business day.</span></div></div>}{step === 3 && <div className="confirm-stack"><div className="confirm-icon"><Icon name="lock" size={22}/></div><h3>Ready to schedule?</h3><p>Review the details one more time. You can cancel a scheduled transfer before it begins.</p><div className="confirm-summary"><span>From <b>{checkingAccount.name}</b></span><span>To <b>{emergencyGoal.name}</b></span><span>Amount <b>{money(Number(amount) || 0)}</b></span></div></div>}<div className="modal-actions"><Button variant="ghost" onClick={step === 1 ? onClose : () => setStep(step - 1)}>{step === 1 ? 'Cancel' : 'Back'}</Button><Button onClick={next}>{step === 3 ? 'Schedule transfer' : 'Continue'} <Icon name="chevron" size={15}/></Button></div></>}</div></div>; }

function GoalModal({ onClose, onComplete }) { const [step, setStep] = useState(1); return <div className="modal-backdrop"><div className="modal"><div className="modal-header"><div><div className="eyebrow">Savings goals</div><h2>{step === 1 ? 'Create a goal' : 'Set your target'}</h2></div><button className="inline-icon" onClick={onClose}><Icon name="close"/></button></div>{step === 1 ? <div className="form-stack"><label>What are you saving for?<input placeholder="e.g. Emergency fund" autoFocus/></label><div className="goal-icon-select"><span className="selected"><Icon name="shield"/></span><span><Icon name="home"/></span><span><Icon name="target"/></span><span><Icon name="spark"/></span></div><label>Target amount<div className="input-money"><span>$</span><input defaultValue={emergencyGoal.targetAmount}/></div></label></div> : <div className="form-stack"><label>Target date<input type="date" defaultValue={emergencyGoal.targetDateISO}/></label><label>How much would you like to add each month?<div className="input-money"><span>$</span><input defaultValue={goalContribution}/></div></label><div className="info-callout"><Icon name="spark" size={16}/><span>At {money(goalContribution, 0)} a month, you’ll reach this goal in about 7 months.</span></div></div>}<div className="modal-actions"><Button variant="ghost" onClick={step === 1 ? onClose : () => setStep(1)}>{step === 1 ? 'Cancel' : 'Back'}</Button><Button onClick={() => step === 1 ? setStep(2) : onComplete('Your new savings goal is ready.')}>{step === 1 ? 'Continue' : 'Create goal'} <Icon name="chevron" size={15}/></Button></div></div></div>; }

function MoveMoneyPageWithState({ openTransfer, externalPayees, transferRecords }) {
  const savedReceipts = transferRecords.filter(record => record.status === 'Completed');
  return <div className="inner-page"><PageHeader eyebrow="Money movement" title="Move money" description="Move money between your accounts or schedule it for later." action={<Button onClick={openTransfer} icon="plus">New transfer</Button>}/><div className="move-hero panel"><div className="move-illustration"><span className="move-node node-one"><Icon name="wallet"/></span><span className="move-path"><i/><i/><i/></span><span className="move-node node-two"><Icon name="target"/></span></div><div><h2>Money moves with a plan.</h2><p>Review every detail before you confirm. Internal and external transfers show their destination and status here.</p><Button onClick={openTransfer} icon="arrow">Start a transfer</Button></div></div><div className="section-header"><h2>Saved external accounts</h2><span className="muted-copy">{externalPayees.length} saved</span></div><div className="panel payee-summary">{externalPayees.length ? externalPayees.map(payee => <div className="payee-row" key={payee.id}><span className="route-avatar savings-icon"><Icon name="arrow"/></span><div><b>{payee.nickname}</b><small>{accountTypeLabel(payee.accountType)} · {payee.maskedAccountNumber} · External</small></div><Badge tone="info">Saved</Badge></div>) : <div className="empty-inline"><b>No external accounts saved</b><span>Add a destination during your next transfer.</span></div>}</div><div className="section-header"><h2>Transfer history</h2><span className="muted-copy">Receipts stay in Transactions</span></div><div className="panel transfer-history-list">{transferRecords.length ? transferRecords.map(record => <div className="transfer-history-row" key={record.id}><div><b>{record.destination.nickname}</b><small>{record.destination.type === 'Internal' ? 'Internal' : `${accountTypeLabel(record.destination.accountType)} · ${record.destination.maskedAccountNumber} · External`} · {record.timestamp}</small></div><span><strong>{money(record.amount)}</strong><Badge tone={record.status === 'Completed' ? 'success' : 'warning'}>{record.status}</Badge></span></div>) : <div className="empty-inline"><b>No new transfer receipts</b><span>Completed transfers and security outcomes will appear here.</span></div>}</div><div className="section-header"><h2>Upcoming movement</h2></div><div className="scheduled-list panel"><div className="scheduled-row"><span className="date-tile"><b>{scheduled.goalContribution.day}</b><small>{scheduled.goalContribution.month}</small></span><div><b>{scheduled.goalContribution.label}</b><small>{checkingAccount.name} → {scheduled.goalContribution.destination} · {scheduled.goalContribution.status}</small></div><strong>{money(goalContribution)}</strong><Badge tone="info">{scheduled.goalContribution.status}</Badge></div><div className="scheduled-row"><span className="date-tile"><b>{scheduled.rent.day}</b><small>{scheduled.rent.month}</small></span><div><b>{scheduled.rent.label}</b><small>{checkingAccount.name} → {scheduled.rent.destination} · {scheduled.rent.status}</small></div><strong>{money(rentAmount)}</strong><Badge>{scheduled.rent.status}</Badge></div></div></div>;
}

function TransactionHistoryPage({ transferRecords }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const transferTransactions = transferRecords.map(record => ({ id: `transfer-${record.id}`, merchant: record.destination.nickname, category: 'Transfer', date: record.timestamp, amount: -record.amount, status: record.status, initials: record.destination.nickname.slice(0, 2).toUpperCase(), color: record.status === 'Reversed' ? 'coral' : 'teal', card: record.destination.type === 'Internal' ? 'Morrow transfer' : 'External transfer', transfer: record }));
  const allTransactions = [...transferTransactions, ...transactions];
  const filtered = allTransactions.filter(tx => (filter === 'All' || tx.category === filter) && tx.merchant.toLowerCase().includes(query.toLowerCase()));
  return <div className="inner-page"><PageHeader eyebrow="Morrow Checking" title="Transactions" description="Every purchase, payment, deposit, and transfer in one place."/><div className="panel transactions-panel"><div className="transaction-toolbar"><label className="search-field"><Icon name="search" size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search transactions" aria-label="Search transactions"/></label><select value={filter} onChange={event => setFilter(event.target.value)} aria-label="Filter transactions"><option>All</option><option>Groceries</option><option>Income</option><option>Bills & utilities</option><option>Dining</option><option>Transfer</option></select><button className="filter-button"><Icon name="list" size={16}/> Filters</button></div><div className="transactions-total"><span><b>{filtered.length}</b> transactions</span><span>{period.label}</span></div><div className="transaction-list">{filtered.length ? filtered.map(tx => <TransactionRow key={tx.id} tx={tx} onClick={() => setSelected(tx)}/>) : <div className="empty-state"><span className="empty-icon"><Icon name="search"/></span><b>No transactions found</b><p>Try a different search or filter.</p></div>}</div></div>{selected && <div className="detail-drawer"><div className="drawer-top"><span>Transaction details</span><button className="inline-icon" onClick={() => setSelected(null)}><Icon name="close"/></button></div><span className={`merchant-dot large-dot ${selected.color}`}>{selected.initials}</span><h2>{selected.merchant}</h2><strong className="drawer-amount">{selected.amount > 0 ? '+' : '−'}{money(Math.abs(selected.amount))}</strong><Badge tone={selected.status === 'Completed' ? 'success' : 'warning'}>{selected.status}</Badge><div className="detail-fields"><div><small>Date</small><b>{selected.date}</b></div><div><small>Category</small><b>{selected.category}</b></div><div><small>Paid with</small><b>{selected.card}</b></div><div><small>Transaction ID</small><b>{selected.transfer?.reference || `MRW-0924-${selected.id}84`}</b></div>{selected.transfer && <div><small>Destination</small><b>{selected.transfer.destination.nickname} · {selected.transfer.destination.type === 'Internal' ? 'Internal' : `${accountTypeLabel(selected.transfer.destination.accountType)} · ${selected.transfer.destination.maskedAccountNumber}`}</b></div>}</div><Button variant="secondary" onClick={() => setSelected(null)}>Done</Button></div>}</div>;
}

function TransferFlowModal({ payees, onPayeeAdded, onClose, onTransferOutcome }) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(String(fixture.transfer.defaultAmount));
  const [destinationId, setDestinationId] = useState('internal:emergency');
  const [entryOpen, setEntryOpen] = useState(false);
  const [draft, setDraft] = useState({ nickname: '', routingNumber: '', accountNumber: '', accountType: 'checking' });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [receipt, setReceipt] = useState(null);
  const activePayee = payees.find(payee => `external:${payee.id}` === destinationId);
  const isExternal = Boolean(activePayee);
  const destination = isExternal ? { nickname: activePayee.nickname, type: 'External', accountType: activePayee.accountType, maskedAccountNumber: activePayee.maskedAccountNumber } : destinationId === 'internal:savings' ? { nickname: savingsAccount.name, type: 'Internal' } : { nickname: emergencyGoal.name, type: 'Internal' };
  const displayDestination = destination.type === 'Internal' ? `${destination.nickname} — internal` : `${destination.nickname} · ${accountTypeLabel(destination.accountType)} · ${destination.maskedAccountNumber} — external`;
  const updateDraft = (field, value) => setDraft(current => ({ ...current, [field]: value }));
  const saveExternalAccount = () => {
    const routingNumber = draft.routingNumber.replace(/\D/g, '');
    const accountNumber = draft.accountNumber.replace(/\D/g, '');
    if (!draft.nickname.trim() || routingNumber.length !== 9 || accountNumber.length < 4 || accountNumber.length > 17) { setError('Enter a nickname, a 9-digit routing number, and an account number between 4 and 17 digits.'); return; }
    const payee = { id: `payee-${Date.now()}`, nickname: draft.nickname.trim(), routingNumber, accountNumber, accountType: draft.accountType, maskedAccountNumber: maskAccountNumber(accountNumber) };
    onPayeeAdded(payee);
    setDestinationId(`external:${payee.id}`);
    setEntryOpen(false);
    setError('');
  };
  const createRecord = (recordStatus) => ({ id: transferReference(), reference: transferReference(), amount: Number(amount), destination, timestamp: transferTimestamp(), status: recordStatus });
  const submitTransfer = () => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) { setError('Enter an amount greater than $0.'); return; }
    if (isExternal && destination.accountType === 'prepaid' && numericAmount >= fixture.transfer.prepaidSuccessLimit) { setError(`Prepaid card transfers must be under ${money(fixture.transfer.prepaidSuccessLimit, 0)}.`); return; }
    const shouldReverse = isExternal && destination.accountType !== 'prepaid' && numericAmount >= fixture.transfer.reversalThreshold;
    setStatus('pending');
    window.setTimeout(() => {
      if (shouldReverse) {
        const reversed = createRecord('Reversed');
        setStatus('reversed');
        setReceipt(reversed);
        onTransferOutcome(reversed);
      } else {
        const completed = createRecord('Completed');
        setStatus('success');
        setReceipt(completed);
        onTransferOutcome(completed);
      }
    }, shouldReverse ? fixture.transfer.reversalDelayMs : fixture.transfer.processingDelayMs);
  };
  const next = () => {
    setError('');
    if (step === 1) {
      if (entryOpen) { saveExternalAccount(); return; }
      if (!destinationId || destinationId === 'new-external') { setEntryOpen(true); return; }
      if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) { setError('Enter an amount greater than $0.'); return; }
      setStep(2);
    } else if (step === 2) setStep(3);
    else submitTransfer();
  };
  const renderReceipt = () => receipt && <div className="receipt-card"><div><small>Reference number</small><b>{receipt.reference}</b></div><div><small>Amount sent</small><b>{money(receipt.amount)}</b></div><div><small>Destination</small><b>{displayDestination}</b></div><div><small>Timestamp</small><b>{receipt.timestamp}</b></div></div>;
  return <div className="modal-backdrop"><div className="modal transfer-modal"><div className="modal-header"><div><div className="eyebrow">Move money</div><h2>{status === 'pending' ? 'Transfer pending' : status === 'reversed' ? 'Transfer reversed' : status === 'success' ? 'Transfer receipt' : 'Start a transfer'}</h2></div><button className="inline-icon" onClick={() => onClose(status === 'reversed')} aria-label="Close"><Icon name="close"/></button></div>{status === 'pending' && <div className="modal-success"><span className="success-circle pending-circle"><Icon name="arrow" size={25}/></span><h3>We’re reviewing your transfer.</h3><p>Your transfer to {destination.nickname} is pending briefly while we confirm the destination.</p><Badge tone="info">Pending</Badge></div>}{status === 'success' && <div className="modal-success"><span className="success-circle"><Icon name="check" size={25}/></span><h3>Transfer complete.</h3><p>Your funds were sent to {displayDestination}.</p>{renderReceipt()}<Badge tone="success">Completed</Badge></div>}{status === 'reversed' && <div className="modal-success"><span className="success-circle reversal-circle"><Icon name="info" size={25}/></span><h3>Transfer reversed.</h3><div className="risk-alert"><b>This transaction was flagged for security review.</b><span>Unusual activity was detected on your account. Your funds have been returned.</span></div>{renderReceipt()}<div className="verification-prompt"><span className="confirm-icon"><Icon name="shield" size={20}/></span><div><b>Face verification required</b><small>Complete verification before another account action.</small></div><Button onClick={() => { setStatus('verifying'); window.setTimeout(() => setStatus('verified'), 700); }}>Verify</Button></div></div>}{status === 'verifying' && <div className="modal-success"><span className="success-circle pending-circle"><Icon name="shield" size={25}/></span><h3>Face verification in progress.</h3><p>Keep this window open while we verify your identity.</p></div>}{status === 'verified' && <div className="modal-success"><span className="success-circle"><Icon name="check" size={25}/></span><h3>Verification complete.</h3><p>You may retry the transfer now. Your available balance has been restored.</p><Button onClick={() => { setStatus(''); setStep(1); setReceipt(null); }}>Retry transfer <Icon name="chevron" size={15}/></Button></div>}{!status && <><div className="stepper"><span className="complete">1 <small>Details</small></span><i className={step > 1 ? 'active' : ''}/><span className={step > 1 ? 'complete' : ''}>2 <small>Review</small></span><i className={step > 2 ? 'active' : ''}/><span className={step > 2 ? 'complete' : ''}>3 <small>Confirm</small></span></div>{step === 1 && <div className="form-stack"><label>From<select><option>{checkingAccount.name} · {money(checkingAvailable)}</option><option>{savingsAccount.name} · {money(savingsAvailable)}</option></select></label><label>To<select value={destinationId} onChange={event => { setDestinationId(event.target.value); setEntryOpen(event.target.value === 'new-external'); setError(''); }}><option value="internal:emergency">{emergencyGoal.name} · internal</option><option value="internal:savings">{savingsAccount.name} · internal</option>{payees.length > 0 && <optgroup label="Saved external accounts">{payees.map(payee => <option key={payee.id} value={`external:${payee.id}`}>{payee.nickname} · {accountTypeLabel(payee.accountType)} · {payee.maskedAccountNumber}</option>)}</optgroup>}<option value="new-external">+ Add external account</option></select></label>{entryOpen && <div className="external-entry"><div className="external-entry-header"><b>Add an external account</b><span>U.S. accounts only</span></div><label>Nickname<input value={draft.nickname} onChange={event => updateDraft('nickname', event.target.value)} placeholder="e.g. Wise Travel Card"/></label><label>Routing number<input inputMode="numeric" value={draft.routingNumber} onChange={event => updateDraft('routingNumber', event.target.value)} placeholder="9 digits"/></label><label>Account number<input inputMode="numeric" value={draft.accountNumber} onChange={event => updateDraft('accountNumber', event.target.value)} placeholder="4–17 digits"/></label><label>Account type<select value={draft.accountType} onChange={event => updateDraft('accountType', event.target.value)}><option value="checking">Checking</option><option value="savings">Savings</option><option value="prepaid">Prepaid / Reloadable Card</option></select></label><p className="muted-copy">Saved account details are masked after entry and available as a destination next time.</p></div>}<label>Amount<div className="input-money"><span>$</span><input value={amount} onChange={event => setAmount(event.target.value)}/></div></label>{error && <div className="form-error" role="alert">{error}</div>}<label className="check-label"><input type="checkbox"/> Make this a recurring transfer</label></div>}{step === 2 && <div className="review-stack"><div className="review-route"><span className="route-avatar checking-icon"><Icon name="wallet"/></span><div><small>From</small><b>{checkingAccount.name}</b></div><Icon name="arrow" size={18}/><span className="route-avatar savings-icon"><Icon name="target"/></span><div><small>To</small><b>{displayDestination}</b></div></div><div className="review-amount"><small>Amount</small><b>{money(Number(amount) || 0)}</b><span>{isExternal ? 'External destination' : `Arrives ${scheduled.goalContribution.arrivalLabel}`}</span></div><div className="info-callout"><Icon name="info" size={16}/><span>{isExternal ? 'External transfers may be pending while we confirm the destination.' : 'This transfer will be scheduled for the next available business day.'}</span></div></div>}{step === 3 && <div className="confirm-stack"><div className="confirm-icon"><Icon name="lock" size={22}/></div><h3>Ready to schedule?</h3><p>Review the destination type, amount, and timing one more time.</p><div className="confirm-summary"><span>From <b>{checkingAccount.name}</b></span><span>To <b>{displayDestination}</b></span><span>Amount <b>{money(Number(amount) || 0)}</b></span></div></div>}<div className="modal-actions"><Button variant="ghost" onClick={step === 1 ? () => onClose(false) : () => setStep(step - 1)}>{step === 1 ? 'Cancel' : 'Back'}</Button><Button onClick={next}>{entryOpen ? 'Save account' : step === 3 ? 'Confirm transfer' : 'Continue'} <Icon name="chevron" size={15}/></Button></div></>}</div></div>;
}

function App() {
  const [pathname, navigate] = useBrowserPath();
  if (pathname === '/') return <PublicHome navigate={navigate}/>;
  if (pathname === '/sign-in') return <AccessPage kind="sign-in" navigate={navigate}/>;
  if (pathname === '/open-account') return <AccessPage kind="open" navigate={navigate}/>;
  if (pathname.startsWith('/app')) return <AppShell pathname={pathname} navigate={navigate} onSignOut={() => navigate('/')}/>;
  const productKey = pathname.slice(1);
  if (publicProducts[productKey]) return <PublicProductPage productKey={productKey} navigate={navigate}/>;
  return <PublicProductPage productKey="help" navigate={navigate}/>;
}

createRoot(document.getElementById('root')).render(<App/>);
