'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { assertSufficientFunds } = require('./assert_funds');

test('assertSufficientFunds: blocks overdraft unless the account allows negative balance', () => {
  assert.doesNotThrow(() => assertSufficientFunds({ balance: '10.00' }, 10));
  assert.throws(() => assertSufficientFunds({ balance: '0.00' }, 5), /Fondos insuficientes para completar la transacción\./);
  assert.throws(() => assertSufficientFunds({ balance: '1.00' }, 5, 'abono'), /abono/);
  assert.doesNotThrow(() => assertSufficientFunds({ balance: '0.00', allowNegativeBalance: true }, 5));
});
