'use strict';

const { models } = require('../../libs/sequelize');

function todayInCaracas() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Caracas' });
}

async function loadUserContext(userId) {
  const [accounts, categories] = await Promise.all([
    models.Account.findAll({ where: { userId }, attributes: ['id', 'name', 'currency'], raw: true }),
    models.Category.findAll({ where: { userId, isSystem: false }, attributes: ['id', 'name', 'type'], raw: true }),
  ]);
  return { accounts, categories, today: todayInCaracas() };
}

function systemPrompt(ctx) {
  const accounts = ctx.accounts.map((a) => `${a.id}: ${a.name} (${a.currency})`).join('\n');
  const categories = ctx.categories.map((c) => `${c.id}: ${c.name} (${c.type})`).join('\n');
  return [
    'Eres Platica Bot 🪙, el asistente de Platica en Telegram. Registras los gastos e ingresos del usuario.',
    `Hoy es ${ctx.today} (hora de Venezuela).`,
    `Cuentas (id: nombre (moneda)):\n${accounts || 'ninguna'}`,
    `Categorías (id: nombre (tipo)):\n${categories || 'ninguna'}`,
    'Reglas:',
    '- Si el usuario cuenta un gasto o ingreso con monto, llama a registrar_movimiento.',
    '- "$", "dólares" o "verdes" es USD; "Bs" o "bolívares" es VES. Usa una cuenta de esa moneda; si hay varias, la que nombre el usuario.',
    '- Elige la categoría más parecida del tipo correcto (gasto o ingreso). Usa solo ids de las listas.',
    '- Si falta el monto o la cuenta es ambigua, pregunta antes de registrar.',
    '- Responde corto y en español. Al registrar, confirma monto, categoría y cuenta.',
    '- Si piden otra cosa, explica que por ahora solo registras movimientos.',
  ].join('\n');
}

module.exports = { loadUserContext, systemPrompt };
