'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('savings_goals', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      user_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      name: { allowNull: false, type: Sequelize.STRING(120) },
      target_amount: { allowNull: false, type: Sequelize.DECIMAL(15, 2) },
      currency: { allowNull: false, type: Sequelize.STRING(10) },
      target_date: { allowNull: false, type: Sequelize.DATEONLY },
      frequency: { allowNull: false, type: Sequelize.STRING(20) },
      start_date: { allowNull: false, type: Sequelize.DATEONLY, defaultValue: Sequelize.literal('CURRENT_DATE') },
      icon: { allowNull: true, type: Sequelize.STRING(50) },
      color: { allowNull: true, type: Sequelize.STRING(20) },
      archived: { allowNull: false, type: Sequelize.BOOLEAN, defaultValue: false },
      created_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
    });

    await queryInterface.addConstraint('savings_goals', {
      fields: ['target_amount'],
      type: 'check',
      where: { target_amount: { [Sequelize.Op.gt]: 0 } },
      name: 'savings_goals_target_amount_positive',
    });
    await queryInterface.addConstraint('savings_goals', {
      fields: ['frequency'],
      type: 'check',
      where: { frequency: ['weekly', 'twice_monthly', 'monthly'] },
      name: 'savings_goals_frequency_valid',
    });
    await queryInterface.addIndex('savings_goals', ['user_id'], { name: 'savings_goals_user_id_idx' });

    await queryInterface.createTable('savings_contributions', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      goal_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: { model: 'savings_goals', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      amount: { allowNull: false, type: Sequelize.DECIMAL(15, 2) },
      date: { allowNull: false, type: Sequelize.DATEONLY },
      note: { allowNull: true, type: Sequelize.STRING(255) },
      created_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
    });

    await queryInterface.addConstraint('savings_contributions', {
      fields: ['amount'],
      type: 'check',
      where: { amount: { [Sequelize.Op.gt]: 0 } },
      name: 'savings_contributions_amount_positive',
    });
    await queryInterface.addIndex('savings_contributions', ['goal_id'], { name: 'savings_contributions_goal_id_idx' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('savings_contributions');
    await queryInterface.dropTable('savings_goals');
  },
};
