const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth_handler');
const { validator } = require('../middlewares/validator');
const savingsGoalController = require('../controllers/savings_goal_controller');
const {
  createSavingsGoalSchema,
  updateSavingsGoalSchema,
  savingsGoalIdParamSchema,
  contributionIdParamSchema,
  listSavingsGoalsQuerySchema,
  createContributionSchema,
} = require('../schemas/savings_goal_schema');

const goalId = validator(savingsGoalIdParamSchema, 'params');

router.use(protect);

router.get('/', validator(listSavingsGoalsQuerySchema, 'query'), savingsGoalController.list);
router.post('/', validator(createSavingsGoalSchema), savingsGoalController.create);
router.get('/:id', goalId, savingsGoalController.getById);
router.put('/:id', goalId, validator(updateSavingsGoalSchema), savingsGoalController.update);
router.delete('/:id', goalId, savingsGoalController.remove);
router.post('/:id/contributions', goalId, validator(createContributionSchema), savingsGoalController.addContribution);
router.delete('/:id/contributions/:contributionId', validator(contributionIdParamSchema, 'params'), savingsGoalController.removeContribution);

module.exports = router;
