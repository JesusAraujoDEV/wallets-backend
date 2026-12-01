/**
 * @swagger
 * /savings-goals:
 *   get:
 *     summary: Listar metas de ahorro del usuario (no archivadas por defecto)
 *     tags: [SavingsGoals]
 *     parameters:
 *       - in: query
 *         name: archived
 *         schema: { type: boolean, default: false }
 *         description: true incluye tambien las archivadas
 *     responses:
 *       200:
 *         description: Metas de ahorro obtenidas correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 message: { type: string }
 *                 data: { type: array, items: { $ref: '#/components/schemas/SavingsGoal' } }
 *   post:
 *     summary: Crear meta de ahorro
 *     tags: [SavingsGoals]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             allOf:
 *               - $ref: '#/components/schemas/SavingsGoalRequest'
 *               - required: [name, target_amount, currency, target_date, frequency]
 *     responses:
 *       201:
 *         description: Meta creada (data = SavingsGoal)
 *       400:
 *         description: Validacion fallida o target_date anterior a start_date
 *
 * /savings-goals/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       schema: { type: integer }
 *   get:
 *     summary: Obtener meta con sus aportes
 *     tags: [SavingsGoals]
 *     responses:
 *       200:
 *         description: Meta obtenida
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 message: { type: string }
 *                 data: { $ref: '#/components/schemas/SavingsGoalDetail' }
 *       404:
 *         description: No existe o no pertenece al usuario
 *   put:
 *     summary: Actualizar parcialmente una meta (incluye archived)
 *     tags: [SavingsGoals]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/SavingsGoalUpdateRequest' }
 *     responses:
 *       200:
 *         description: Meta actualizada (data = SavingsGoal)
 *       404:
 *         description: No existe o no pertenece al usuario
 *   delete:
 *     summary: Eliminar meta y sus aportes
 *     tags: [SavingsGoals]
 *     responses:
 *       200:
 *         description: Meta eliminada (data = {})
 *       404:
 *         description: No existe o no pertenece al usuario
 *
 * /savings-goals/{id}/contributions:
 *   post:
 *     summary: Registrar aporte a una meta
 *     tags: [SavingsGoals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/SavingsContributionRequest' }
 *     responses:
 *       201:
 *         description: Aporte registrado; goal trae los campos derivados recalculados
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 message: { type: string }
 *                 data:
 *                   type: object
 *                   properties:
 *                     contribution: { $ref: '#/components/schemas/SavingsContribution' }
 *                     goal: { $ref: '#/components/schemas/SavingsGoal' }
 *       404:
 *         description: No existe o no pertenece al usuario
 *
 * /savings-goals/{id}/contributions/{contributionId}:
 *   delete:
 *     summary: Eliminar un aporte
 *     tags: [SavingsGoals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *       - in: path
 *         name: contributionId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Aporte eliminado; data = { goal } con campos derivados recalculados
 *       404:
 *         description: Meta o aporte no existe o no pertenece al usuario
 */
