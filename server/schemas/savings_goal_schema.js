'use strict';

const Joi = require('joi');

const dateOnly = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({
  'string.pattern.base': 'date must be in YYYY-MM-DD format',
});

const FREQUENCIES = ['weekly', 'twice_monthly', 'monthly'];
const amount = Joi.number().positive().precision(2);

const goalFields = {
  name: Joi.string().trim().min(1).max(120),
  target_amount: amount,
  currency: Joi.string().trim().uppercase().max(10),
  target_date: dateOnly,
  frequency: Joi.string().valid(...FREQUENCIES),
  start_date: dateOnly,
  icon: Joi.string().max(50).allow(null),
  color: Joi.string().max(20).allow(null),
};

const createSavingsGoalSchema = Joi.object({
  ...goalFields,
  name: goalFields.name.required(),
  target_amount: goalFields.target_amount.required(),
  currency: goalFields.currency.required(),
  target_date: goalFields.target_date.required(),
  frequency: goalFields.frequency.required(),
}).unknown(false);

const updateSavingsGoalSchema = Joi.object({
  ...goalFields,
  archived: Joi.boolean(),
}).unknown(false).min(1);

const savingsGoalIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

const contributionIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
  contributionId: Joi.number().integer().positive().required(),
});

const listSavingsGoalsQuerySchema = Joi.object({
  archived: Joi.boolean().default(false),
});

const createContributionSchema = Joi.object({
  amount: amount.required(),
  date: dateOnly.required(),
  note: Joi.string().max(255).allow('', null),
}).unknown(false);

module.exports = {
  createSavingsGoalSchema,
  updateSavingsGoalSchema,
  savingsGoalIdParamSchema,
  contributionIdParamSchema,
  listSavingsGoalsQuerySchema,
  createContributionSchema,
};
