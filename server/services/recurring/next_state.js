'use strict';

const { calculateNextDate } = require('./calculate_next_date');

// State a recurring row moves to after one occurrence is paid/created.
// 'once' rows happen a single time: deactivate and keep nextDate as the paid date.
function nextStateAfterRun(recurring) {
  if (recurring.frequency === 'once') {
    return { isActive: false, nextDate: recurring.nextDate };
  }
  return { isActive: true, nextDate: calculateNextDate(recurring.nextDate, recurring.frequency, recurring.startDate) };
}

module.exports = { nextStateAfterRun };
