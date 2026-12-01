const savingsGoalService = require('../services/savings_goal_service');

const toId = (value) => parseInt(value, 10);

async function list(req, res, next) {
  try {
    const goals = await savingsGoalService.listGoals(req.user.id, req.query || {});
    return res.json({ success: true, message: 'Metas de ahorro obtenidas correctamente.', data: goals });
  } catch (e) { return next(e); }
}

async function getById(req, res, next) {
  try {
    const goal = await savingsGoalService.getGoal(req.user.id, toId(req.params.id));
    return res.json({ success: true, message: 'Meta de ahorro obtenida correctamente.', data: goal });
  } catch (e) { return next(e); }
}

async function create(req, res, next) {
  try {
    const goal = await savingsGoalService.createGoal(req.user.id, req.body);
    return res.status(201).json({ success: true, message: 'Meta de ahorro creada correctamente.', data: goal });
  } catch (e) { return next(e); }
}

async function update(req, res, next) {
  try {
    const goal = await savingsGoalService.updateGoal(req.user.id, toId(req.params.id), req.body);
    return res.json({ success: true, message: 'Meta de ahorro actualizada correctamente.', data: goal });
  } catch (e) { return next(e); }
}

async function remove(req, res, next) {
  try {
    await savingsGoalService.deleteGoal(req.user.id, toId(req.params.id));
    return res.json({ success: true, message: 'Meta de ahorro eliminada correctamente.', data: {} });
  } catch (e) { return next(e); }
}

async function addContribution(req, res, next) {
  try {
    const result = await savingsGoalService.addContribution(req.user.id, toId(req.params.id), req.body);
    return res.status(201).json({ success: true, message: 'Aporte registrado correctamente.', data: result });
  } catch (e) { return next(e); }
}

async function removeContribution(req, res, next) {
  try {
    const { id, contributionId } = req.params;
    const result = await savingsGoalService.deleteContribution(req.user.id, toId(id), toId(contributionId));
    return res.json({ success: true, message: 'Aporte eliminado correctamente.', data: result });
  } catch (e) { return next(e); }
}

module.exports = { list, getById, create, update, remove, addContribution, removeContribution };
