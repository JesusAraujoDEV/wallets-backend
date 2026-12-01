/**
 * @swagger
 * tags:
 *   - name: SavingsGoals
 *     description: Metas de ahorro con cuota por periodo calculada y registro de aportes
 *
 * components:
 *   schemas:
 *     SavingsGoalRequest:
 *       type: object
 *       properties:
 *         name: { type: string, maxLength: 120, example: Carro }
 *         target_amount: { type: number, minimum: 0.01, example: 5000 }
 *         currency: { type: string, maxLength: 10, example: USD }
 *         target_date: { type: string, format: date, example: '2027-06-30' }
 *         frequency: { type: string, enum: [weekly, twice_monthly, monthly] }
 *         start_date: { type: string, format: date, description: 'Por defecto hoy' }
 *         icon: { type: string, maxLength: 50, nullable: true }
 *         color: { type: string, maxLength: 20, nullable: true }
 *
 *     SavingsGoalUpdateRequest:
 *       allOf:
 *         - $ref: '#/components/schemas/SavingsGoalRequest'
 *         - type: object
 *           properties:
 *             archived: { type: boolean }
 *
 *     SavingsContributionRequest:
 *       type: object
 *       required: [amount, date]
 *       properties:
 *         amount: { type: number, minimum: 0.01, example: 500 }
 *         date: { type: string, format: date, example: '2026-12-01' }
 *         note: { type: string, maxLength: 255, nullable: true }
 *
 *     SavingsContribution:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         goal_id: { type: integer }
 *         amount: { type: number }
 *         date: { type: string, format: date }
 *         note: { type: string, nullable: true }
 *         created_at: { type: string, format: date-time }
 *         updated_at: { type: string, format: date-time }
 *
 *     SavingsGoal:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         name: { type: string }
 *         target_amount: { type: number }
 *         currency: { type: string }
 *         target_date: { type: string, format: date }
 *         frequency: { type: string, enum: [weekly, twice_monthly, monthly] }
 *         start_date: { type: string, format: date }
 *         icon: { type: string, nullable: true }
 *         color: { type: string, nullable: true }
 *         archived: { type: boolean }
 *         created_at: { type: string, format: date-time }
 *         updated_at: { type: string, format: date-time }
 *         saved_amount: { type: number, description: 'Suma de aportes' }
 *         remaining_amount: { type: number, description: 'max(0, target_amount - saved_amount)' }
 *         progress: { type: number, minimum: 0, maximum: 1 }
 *         periods_remaining: { type: integer, description: 'Fechas de aporte desde hoy (inclusive) hasta target_date; minimo 1 si queda saldo y no vencio; 0 si vencio o esta completada' }
 *         installment_amount: { type: number, nullable: true, description: 'remaining_amount / periods_remaining redondeado hacia arriba a 2 decimales; null si periods_remaining = 0' }
 *         next_contribution_date: { type: string, format: date, nullable: true }
 *         expected_saved_amount: { type: number, description: 'target_amount x fraccion de periodos transcurridos (fechas anteriores a hoy) entre start_date y target_date' }
 *         status: { type: string, enum: [completed, on_track, behind, overdue] }
 *
 *     SavingsGoalDetail:
 *       allOf:
 *         - $ref: '#/components/schemas/SavingsGoal'
 *         - type: object
 *           properties:
 *             contributions:
 *               type: array
 *               description: Ordenados por fecha descendente
 *               items: { $ref: '#/components/schemas/SavingsContribution' }
 */
