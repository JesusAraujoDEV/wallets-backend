'use strict';

const dayjs = require('dayjs');
const { models } = require('../../libs/sequelize');
const { NotFoundError, BadRequestError } = require('../../utils/errors');
const { deriveProgress } = require('./schedule');

const NOT_FOUND = 'Meta de ahorro no encontrada o no pertenece al usuario.';

function today() {
  return dayjs().format('YYYY-MM-DD');
}

async function findOwnedGoal(userId, goalId, options = {}) {
  const goal = await models.SavingsGoal.findOne({ where: { id: goalId, userId }, ...options });
  if (!goal) throw new NotFoundError(NOT_FOUND);
  return goal;
}

function assertDates(startDate, targetDate) {
  if (targetDate < startDate) throw new BadRequestError('target_date debe ser igual o posterior a start_date.');
}

function sumAmounts(contributions = []) {
  return contributions.reduce((total, c) => total + Number(c.amount), 0);
}

function serializeContribution(c) {
  return {
    id: c.id,
    goal_id: c.goalId,
    amount: Number(c.amount),
    date: c.date,
    note: c.note ?? null,
    created_at: c.createdAt,
    updated_at: c.updatedAt,
  };
}

function serializeGoal(goal, savedAmount) {
  return {
    id: goal.id,
    name: goal.name,
    target_amount: Number(goal.targetAmount),
    currency: goal.currency,
    target_date: goal.targetDate,
    frequency: goal.frequency,
    start_date: goal.startDate,
    icon: goal.icon ?? null,
    color: goal.color ?? null,
    archived: goal.archived,
    created_at: goal.createdAt,
    updated_at: goal.updatedAt,
    ...deriveProgress(goal, savedAmount, today()),
  };
}

module.exports = {
  today,
  findOwnedGoal,
  assertDates,
  sumAmounts,
  serializeContribution,
  serializeGoal,
};
