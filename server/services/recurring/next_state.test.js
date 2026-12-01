'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { nextStateAfterRun } = require('./next_state');

test("nextStateAfterRun: 'once' deactivates and keeps the date", () => {
  assert.deepEqual(nextStateAfterRun({ frequency: 'once', nextDate: '2026-12-07' }), { isActive: false, nextDate: '2026-12-07' });
});

test('nextStateAfterRun: periodic rows advance and stay active', () => {
  assert.deepEqual(nextStateAfterRun({ frequency: 'weekly', nextDate: '2026-12-07' }), { isActive: true, nextDate: '2026-12-14' });
  assert.deepEqual(nextStateAfterRun({ frequency: 'monthly', nextDate: '2027-01-31' }), { isActive: true, nextDate: '2027-02-28' });
  assert.deepEqual(nextStateAfterRun({ frequency: 'yearly', nextDate: '2026-12-07' }), { isActive: true, nextDate: '2027-12-07' });
});
