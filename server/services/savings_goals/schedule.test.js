'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { occurrences, deriveProgress } = require('./schedule');

const car = { targetAmount: '5000.00', startDate: '2026-12-01', targetDate: '2027-06-30', frequency: 'monthly' };

test('occurrences: weekly, twice_monthly, monthly clamped to month end', () => {
  assert.deepEqual(occurrences('weekly', '2026-12-01', '2026-12-03', '2026-12-20'), ['2026-12-08', '2026-12-15']);
  assert.deepEqual(occurrences('twice_monthly', '2026-12-10', '2026-12-01', '2027-01-15'), ['2026-12-15', '2027-01-01', '2027-01-15']);
  assert.deepEqual(occurrences('monthly', '2027-01-31', '2027-01-01', '2027-04-30'), ['2027-01-31', '2027-02-28', '2027-03-31', '2027-04-30']);
});

test('deriveProgress: monthly car goal on creation day with one contribution', () => {
  const out = deriveProgress(car, 500, '2026-12-01');
  assert.equal(out.periods_remaining, 7);
  assert.equal(out.installment_amount, 642.86);
  assert.equal(out.next_contribution_date, '2026-12-01');
  assert.equal(out.remaining_amount, 4500);
  assert.equal(out.progress, 0.1);
  assert.equal(out.status, 'on_track');
});

test('deriveProgress: behind, completed, overdue, last-stretch', () => {
  assert.equal(deriveProgress(car, 0, '2027-03-02').status, 'behind');
  const done = deriveProgress(car, 5000, '2027-01-01');
  assert.deepEqual([done.status, done.periods_remaining, done.installment_amount], ['completed', 0, null]);
  const late = deriveProgress(car, 100, '2027-07-01');
  assert.deepEqual([late.status, late.periods_remaining, late.next_contribution_date], ['overdue', 0, null]);
  const last = deriveProgress(car, 100, '2027-06-15');
  assert.deepEqual([last.periods_remaining, last.next_contribution_date], [1, '2027-06-30']);
});
