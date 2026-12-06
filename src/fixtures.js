export const fixture = {
  customer: {
    name: 'Jamie Morgan',
    firstName: 'Jamie',
    initials: 'JM',
  },
  period: {
    label: 'September 2026',
    startLabel: 'Sep 1',
    midpointLabel: 'Sep 15',
    endLabel: 'Sep 30',
    asOfLabel: 'Thursday, September 24, 2026',
    nextDirectDepositLabel: 'Sep 30',
  },
  trends: {
    cashFlowChangePercent: 12,
    spendingChangePercent: 6.2,
  },
  balances: {
    checking: { current: 4412.16, pending: 125.74 },
    savings: { current: 4355.76, pending: 0 },
    investing: { marketValue: 6920.40, changeAmount: 532.60, changePercent: 8.4, recurringAmount: 100, nextInvestmentLabel: 'Oct 5, 2026' },
    primaryCard: { availableToSpend: 2140.66 },
  },
  accounts: [
    { id: 'checking', name: 'Morrow Checking', type: 'Checking', masked: '•••• 9427' },
    { id: 'savings', name: 'Morrow Savings', type: 'Savings', masked: '•••• 1836', apy: 2.5 },
    { id: 'investing', name: 'Investing', type: 'Individual brokerage' },
  ],
  transactions: [
    { id: 1, merchant: 'North & Pine Market', category: 'Groceries', date: 'Today, 10:42 AM', amount: -86.42, status: 'Completed', initials: 'NP', color: 'green', card: 'Morrow Debit •• 4821' },
    { id: 2, merchant: 'Brightwell Utilities', category: 'Bills & utilities', date: 'Yesterday', amount: -128.00, status: 'Scheduled', initials: 'BU', color: 'blue', card: 'Morrow Checking' },
    { id: 3, merchant: 'Acme Payroll', category: 'Income', date: 'Sep 23', amount: 2840.00, status: 'Completed', initials: 'AP', color: 'amber', card: 'Direct deposit' },
    { id: 4, merchant: 'Juniper Coffee', category: 'Dining', date: 'Sep 22', amount: -6.80, status: 'Completed', initials: 'JC', color: 'coral', card: 'Morrow Debit •• 4821' },
    { id: 5, merchant: 'Oakline Internet', category: 'Bills & utilities', date: 'Sep 21', amount: -74.99, status: 'Pending', initials: 'OI', color: 'purple', card: 'Morrow Debit •• 4821' },
    { id: 6, merchant: 'Morrow Savings', category: 'Transfer', date: 'Sep 20', amount: -250.00, status: 'Completed', initials: 'MS', color: 'teal', card: 'Morrow Checking' },
    { id: 7, merchant: 'Harbor Pharmacy', category: 'Health', date: 'Sep 19', amount: -34.65, status: 'Completed', initials: 'HP', color: 'pink', card: 'Morrow Debit •• 4821' },
    { id: 8, merchant: 'Metro Transit', category: 'Transport', date: 'Sep 18', amount: -42.40, status: 'Completed', initials: 'MT', color: 'navy', card: 'Morrow Debit •• 4821' },
  ],
  goals: [
    { id: 'emergency-fund', name: 'Emergency fund', currentAmount: 3420, targetAmount: 5000, targetDate: 'Dec 31, 2026', targetDateISO: '2026-12-31', monthlyContribution: 250, icon: 'shield', tone: 'sage' },
    { id: 'home-repairs', name: 'Home repairs', currentAmount: 685, targetAmount: 2000, targetDate: 'Mar 15, 2027', monthlyContribution: 125, icon: 'home', tone: 'blue' },
  ],
  cards: [
    { id: 'primary-debit', name: 'Morrow Debit', lastFour: '4821', status: 'Active' },
  ],
  holdings: [
    { id: 'morrow-500', name: 'Morrow U.S. 500 ETF', ticker: 'MOUS', shares: '18.42', value: 3860.24, today: '+0.64%', logo: 'M', tone: 'blue' },
    { id: 'broad-market', name: 'Broad market ETF', ticker: 'BRDM', shares: '12.10', value: 2140.16, today: '+0.28%', logo: 'B', tone: 'green' },
    { id: 'investment-cash', name: 'Cash', ticker: 'Available to invest', shares: '—', value: 920, today: '—', logo: 'C', tone: 'amber' },
  ],
  credit: {
    score: 742,
    previousScore: 730,
    scoreRange: { min: 300, max: 850 },
    utilizationPercent: 24,
    updatedLabel: 'Sep 18, 2026',
    factors: [
      { name: 'Payment history', rating: 'Excellent', weight: 40, icon: 'check', tone: 'green' },
      { name: 'Credit utilization', rating: 'Good', weight: 30, icon: 'chart', tone: 'blue' },
      { name: 'Age of credit', rating: 'Fair', weight: 15, icon: 'calendar', tone: 'amber' },
    ],
  },
  loans: {
    personal: { amount: 12000, apr: 0.085, termMonths: 36, minAmount: 1000, maxAmount: 30000, step: 500, terms: [36, 48, 60] },
  },
  scheduled: {
    goalContribution: { day: '01', month: 'OCT', arrivalLabel: 'Oct 1, 2026', amount: 250, label: 'Emergency fund contribution', destination: 'Morrow Savings', status: 'Scheduled' },
    rent: { day: '15', month: 'OCT', amount: 1600, label: 'Rent payment', destination: 'Rent', status: 'Recurring' },
  },
  transfer: {
    defaultAmount: 250,
    prepaidSuccessLimit: 500,
    reversalThreshold: 500,
    processingDelayMs: 700,
    reversalDelayMs: 900,
    referencePrefix: 'MRW',
  },
  recurringExpenses: [
    { merchant: 'Brightwell Utilities', initials: 'BU', color: 'blue', amount: 128, dueLabel: 'Due in 4 days' },
    { merchant: 'Oakline Internet', initials: 'OI', color: 'purple', amount: 74.99, dueLabel: 'Due Oct 1' },
    { merchant: 'Harborstream', initials: 'HS', color: 'coral', amount: 12.99, dueLabel: 'Due Oct 3' },
    { merchant: 'Rent payment', initials: 'RP', color: 'navy', amount: 1600, dueLabel: 'Due Oct 15' },
  ],
};
