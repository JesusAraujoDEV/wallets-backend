const { Model, DataTypes, Sequelize } = require('sequelize');
const { USER_TABLE } = require('./user.model');

const SAVINGS_GOAL_TABLE = 'savings_goals';

const SavingsGoalSchema = {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER,
  },
  userId: {
    allowNull: false,
    type: DataTypes.INTEGER,
    field: 'user_id',
    references: { model: USER_TABLE, key: 'id' },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  },
  name: {
    allowNull: false,
    type: DataTypes.STRING(120),
  },
  targetAmount: {
    allowNull: false,
    type: DataTypes.DECIMAL(15, 2),
    field: 'target_amount',
    validate: { min: 0.01 },
  },
  currency: {
    allowNull: false,
    type: DataTypes.STRING(10),
  },
  targetDate: {
    allowNull: false,
    type: DataTypes.DATEONLY,
    field: 'target_date',
  },
  frequency: {
    allowNull: false,
    type: DataTypes.STRING(20),
    validate: { isIn: [['weekly', 'twice_monthly', 'monthly']] },
  },
  startDate: {
    allowNull: false,
    type: DataTypes.DATEONLY,
    field: 'start_date',
    defaultValue: DataTypes.NOW,
  },
  icon: {
    allowNull: true,
    type: DataTypes.STRING(50),
  },
  color: {
    allowNull: true,
    type: DataTypes.STRING(20),
  },
  archived: {
    allowNull: false,
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  createdAt: {
    allowNull: false,
    type: DataTypes.DATE,
    field: 'created_at',
    defaultValue: Sequelize.NOW,
  },
  updatedAt: {
    allowNull: false,
    type: DataTypes.DATE,
    field: 'updated_at',
    defaultValue: Sequelize.NOW,
  },
};

class SavingsGoal extends Model {
  static associate(models) {
    this.belongsTo(models.User, { foreignKey: 'userId' });
    this.hasMany(models.SavingsContribution, { as: 'contributions', foreignKey: 'goalId', onDelete: 'CASCADE' });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: SAVINGS_GOAL_TABLE,
      modelName: 'SavingsGoal',
      timestamps: true,
    };
  }
}

module.exports = { SAVINGS_GOAL_TABLE, SavingsGoalSchema, SavingsGoal };
