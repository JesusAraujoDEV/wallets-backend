'use strict';

const { models } = require('../../libs/sequelize');
const { NotFoundError } = require('../../utils/errors');
const { findOwnedGoal, sumAmounts, serializeContribution, serializeGoal } = require('./shared');

async function refreshedGoal(goal) {
  const rows = await models.SavingsContribution.findAll({ where: { goalId: goal.id }, attributes: ['amount'], raw: true });
  return serializeGoal(goal, sumAmounts(rows));
}

async function addContribution(userId, goalId, body) {
  const goal = await findOwnedGoal(userId, goalId);
  const contribution = await models.SavingsContribution.create({
    goalId: goal.id,
    amount: body.amount,
    date: body.date,
    note: body.note || null,
  });
  return { contribution: serializeContribution(contribution), goal: await refreshedGoal(goal) };
}

async function deleteContribution(userId, goalId, contributionId) {
  const goal = await findOwnedGoal(userId, goalId);
  const contribution = await models.SavingsContribution.findOne({ where: { id: contributionId, goalId: goal.id } });
  if (!contribution) throw new NotFoundError('Aporte no encontrado o no pertenece a la meta.');
  await contribution.destroy();
  return { goal: await refreshedGoal(goal) };
}

module.exports = { addContribution, deleteContribution };
