'use strict';

const { BadRequestError } = require('../../utils/errors');

const DEFAULT_MESSAGE = 'Fondos insuficientes para completar la transacción.';

// Single funds rule for every expense path. Accounts flagged
// allowNegativeBalance (cashflow-only users) skip the check entirely.
function assertSufficientFunds(account, amount, message = DEFAULT_MESSAGE) {
  if (account.allowNegativeBalance) return;
  if (Number(account.balance) < Number(amount)) throw new BadRequestError(message);
}

module.exports = { assertSufficientFunds };
