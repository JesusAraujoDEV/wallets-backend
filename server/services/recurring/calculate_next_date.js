'use strict';

const dayjs = require('dayjs');

const STEP = { weekly: 'week', monthly: 'month', yearly: 'year' };

function calculateNextDate(currentDate, frequency) {
  const base = dayjs(currentDate);
  if (!base.isValid()) throw new Error('Fecha recurrente invalida.');
  if (!STEP[frequency]) throw new Error('Frecuencia recurrente invalida.');
  return base.add(1, STEP[frequency]).format('YYYY-MM-DD');
}

module.exports = { calculateNextDate };
