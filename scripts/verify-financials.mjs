import assert from 'node:assert/strict';
import { fixture } from '../src/fixtures.js';
import { amortizingLoanPayment, availableBalance, cashFlowTotals, goalProgress, loanInterest, sumValues } from '../src/financial.js';

assert.equal(availableBalance(fixture.balances.checking), 4286.42);
assert.deepEqual(cashFlowTotals(fixture.transactions), { income: 2840, spending: 623.26, net: 2216.74 });
assert.equal(goalProgress(fixture.goals[0]), 68);
assert.equal(amortizingLoanPayment({ principal: 12000, apr: 0.085, termMonths: 36 }), 378.81);
assert.equal(loanInterest({ principal: 12000, apr: 0.085, termMonths: 36 }), 1637.16);
assert.equal(sumValues(fixture.holdings, 'value'), 6920.40);

console.log('Financial helper checks passed.');
