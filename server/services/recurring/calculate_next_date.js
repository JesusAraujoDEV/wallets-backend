'use strict';

const dayjs = require('dayjs');

const STEP = { weekly: 'week', monthly: 'month', yearly: 'year' };

// anchorDate (usually startDate) fixes the day of month for monthly/yearly rows,
// so the 30th doesn't drift to the 28th forever after February.
function calculateNextDate(currentDate, frequency, anchorDate) {
  const base = dayjs(currentDate);
  if (!base.isValid()) throw new Error('Fecha recurrente invalida.');
  if (!STEP[frequency]) throw new Error('Frecuencia recurrente invalida.');
  const next = base.add(1, STEP[frequency]);
  const anchor = anchorDate ? dayjs(anchorDate) : null; // dayjs(undefined) would be "today"
  if (frequency === 'weekly' || !anchor || !anchor.isValid()) return next.format('YYYY-MM-DD');
  return next.date(Math.min(anchor.date(), next.daysInMonth())).format('YYYY-MM-DD');
}

module.exports = { calculateNextDate };
