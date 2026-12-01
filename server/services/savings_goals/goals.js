'use strict';

const { models } = require('../../libs/sequelize');
const { today, findOwnedGoal, assertDates, sumAmounts, serializeContribution, serializeGoal } = require('./shared');

const FIELD_MAP = {
  name: 'name',
  target_amount: 'targetAmount',
  currency: 'currency',
  target_date: 'targetDate',
  frequency: 'frequency',
  start_date: 'startDate',
  icon: 'icon',
  color: 'color',
  archived: 'archived',
};

function toModelFields(body) {
  return Object.entries(FIELD_MAP).reduce((fields, [key, attr]) => (
    body[key] === undefined ? fields : { ...fields, [attr]: body[key] }
  ), {});
}

// Fresh object per query: Sequelize mutates include options in place.
function amountsInclude() {
  return { model: models.SavingsContribution, as: 'contributions', attributes: ['amount'] };
}

async function listGoals(userId, filters = {}) {
  const where = filters.archived ? { userId } : { userId, archived: false };
  const goals = await models.SavingsGoal.findAll({
    where,
    include: [amountsInclude()],
    order: [['created_at', 'DESC']],
  });
  return goals.map((g) => serializeGoal(g, sumAmounts(g.contributions)));
}

async function getGoal(userId, goalId) {
  const ref = () => ({ model: models.SavingsContribution, as: 'contributions' });
  const goal = await findOwnedGoal(userId, goalId, {
    include: [ref()],
    order: [[ref(), 'date', 'DESC'], [ref(), 'id', 'DESC']],
  });
  return {
    ...serializeGoal(goal, sumAmounts(goal.contributions)),
    contributions: goal.contributions.map(serializeContribution),
  };
}

async function createGoal(userId, body) {
  const fields = { startDate: today(), ...toModelFields(body) };
  assertDates(fields.startDate, fields.targetDate);
  const goal = await models.SavingsGoal.create({ ...fields, userId, archived: false });
  return serializeGoal(goal, 0);
}

async function updateGoal(userId, goalId, body) {
  const goal = await findOwnedGoal(userId, goalId, { include: [amountsInclude()] });
  goal.set(toModelFields(body));
  assertDates(goal.startDate, goal.targetDate);
  await goal.save();
  return serializeGoal(goal, sumAmounts(goal.contributions));
}

async function deleteGoal(userId, goalId) {
  const goal = await findOwnedGoal(userId, goalId);
  await goal.destroy();
  return { rowCount: 1 };
}

module.exports = { listGoals, getGoal, createGoal, updateGoal, deleteGoal };
