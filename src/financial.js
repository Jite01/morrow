export const roundCents = (value) => Math.round((Number(value) || 0) * 100) / 100;

export const availableBalance = ({ current = 0, pending = 0 } = {}) => roundCents(current - pending);

export const goalProgress = ({ currentAmount = 0, targetAmount = 0 } = {}) => {
  if (targetAmount <= 0) return 0;
  return Math.min(100, Math.round((currentAmount / targetAmount) * 100));
};

export const goalRemaining = ({ currentAmount = 0, targetAmount = 0 } = {}) => roundCents(Math.max(0, targetAmount - currentAmount));

export const cashFlowTotals = (transactions = []) => transactions.reduce((totals, transaction) => {
  const amount = Number(transaction.amount) || 0;
  if (amount >= 0) totals.income = roundCents(totals.income + amount);
  else totals.spending = roundCents(totals.spending + Math.abs(amount));
  totals.net = roundCents(totals.income - totals.spending);
  return totals;
}, { income: 0, spending: 0, net: 0 });

export const amortizingLoanPayment = ({ principal = 0, apr = 0, termMonths = 1 } = {}) => {
  const monthlyRate = apr / 12;
  if (termMonths <= 0) return 0;
  if (monthlyRate === 0) return roundCents(principal / termMonths);
  return roundCents((principal * monthlyRate) / (1 - ((1 + monthlyRate) ** -termMonths)));
};

export const loanInterest = (loan) => roundCents((amortizingLoanPayment(loan) * loan.termMonths) - loan.principal);

export const sumValues = (items = [], key) => roundCents(items.reduce((sum, item) => sum + (Number(item[key]) || 0), 0));
