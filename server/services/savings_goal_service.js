'use strict';

const { listGoals, getGoal, createGoal, updateGoal, deleteGoal } = require('./savings_goals/goals');
const { addContribution, deleteContribution } = require('./savings_goals/contributions');

module.exports = {
  listGoals,
  getGoal,
  createGoal,
  updateGoal,
  deleteGoal,
  addContribution,
  deleteContribution,
};
