'use strict';

const dayjs = require('dayjs');

const DATE_FORMAT = 'YYYY-MM-DD';
const WEEK_DAYS = 7;
const MID_MONTH_DAY = 15;

function nthDate(frequency, start, n) {
  if (frequency === 'weekly') return start.add(n * WEEK_DAYS, 'day');
  if (frequency === 'monthly') return start.add(n, 'month'); // dayjs clamps 31st to month end
  const month = start.startOf('month').add(Math.floor(n / 2), 'month');
  return n % 2 === 0 ? month : month.date(MID_MONTH_DAY);
}

// Schedule dates (YYYY-MM-DD) that fall in [from, to], never before start.
function occurrences(frequency, startDate, from, to) {
  const start = dayjs(startDate);
  const lower = dayjs(from).isAfter(start) ? dayjs(from) : start;
  const upper = dayjs(to);
  const dates = [];
  if (!start.isValid() || !upper.isValid()) return dates;
  for (let n = 0; ; n += 1) {
    const date = nthDate(frequency, start, n);
    if (date.isAfter(upper)) return dates;
    if (!date.isBefore(lower)) dates.push(date.format(DATE_FORMAT));
  }
}

function roundCents(value) {
  return Math.round(value * 100) / 100;
}

function expectedAmount(goal, today, target) {
  const all = occurrences(goal.frequency, goal.startDate, goal.startDate, goal.targetDate);
  if (all.length === 0) return today > goal.targetDate ? target : 0;
  const elapsed = all.filter((date) => date < today).length;
  return roundCents(target * (elapsed / all.length));
}

function pickStatus({ saved, target, expected, isOverdue }) {
  if (saved >= target) return 'completed';
  if (isOverdue) return 'overdue';
  return saved >= expected ? 'on_track' : 'behind';
}

// goal: { targetAmount, startDate, targetDate, frequency }; today: 'YYYY-MM-DD'.
function deriveProgress(goal, savedAmount, today) {
  const target = Number(goal.targetAmount);
  const saved = roundCents(Number(savedAmount));
  const remaining = roundCents(Math.max(0, target - saved));
  const isOverdue = goal.targetDate < today;
  const isOpen = remaining > 0 && !isOverdue;
  const upcoming = isOpen ? occurrences(goal.frequency, goal.startDate, today, goal.targetDate) : [];
  const periods = isOpen ? Math.max(1, upcoming.length) : 0;
  const expected = expectedAmount(goal, today, target);
  return {
    saved_amount: saved,
    remaining_amount: remaining,
    progress: Math.min(1, Math.round((saved / target) * 10000) / 10000),
    periods_remaining: periods,
    installment_amount: periods ? Math.ceil(Math.round(remaining * 100) / periods) / 100 : null,
    next_contribution_date: isOpen ? (upcoming[0] || goal.targetDate) : null,
    expected_saved_amount: expected,
    status: pickStatus({ saved, target, expected, isOverdue }),
  };
}

module.exports = { occurrences, deriveProgress };
