const { Model, DataTypes, Sequelize } = require('sequelize');
const { SAVINGS_GOAL_TABLE } = require('./savings_goal.model');

const SAVINGS_CONTRIBUTION_TABLE = 'savings_contributions';

const SavingsContributionSchema = {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER,
  },
  goalId: {
    allowNull: false,
    type: DataTypes.INTEGER,
    field: 'goal_id',
    references: { model: SAVINGS_GOAL_TABLE, key: 'id' },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  },
  amount: {
    allowNull: false,
    type: DataTypes.DECIMAL(15, 2),
    validate: { min: 0.01 },
  },
  date: {
    allowNull: false,
    type: DataTypes.DATEONLY,
  },
  note: {
    allowNull: true,
    type: DataTypes.STRING(255),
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

class SavingsContribution extends Model {
  static associate(models) {
    this.belongsTo(models.SavingsGoal, { foreignKey: 'goalId' });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: SAVINGS_CONTRIBUTION_TABLE,
      modelName: 'SavingsContribution',
      timestamps: true,
    };
  }
}

module.exports = { SAVINGS_CONTRIBUTION_TABLE, SavingsContributionSchema, SavingsContribution };
