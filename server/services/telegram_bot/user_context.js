'use strict';

const { models } = require('../../libs/sequelize');

const RECENT_LIMIT = 8;

function todayInCaracas() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Caracas' });
}

async function loadUserContext(userId) {
  const [accounts, categories, recent] = await Promise.all([
    models.Account.findAll({ where: { userId }, attributes: ['id', 'name', 'currency', 'balance'], raw: true }),
    models.Category.findAll({ where: { userId, isSystem: false }, attributes: ['id', 'name', 'type'], raw: true }),
    models.Transaction.findAll({
      where: { userId, status: 'completed' },
      attributes: ['id', 'date', 'amount', 'currency', 'categoryId', 'accountId', 'description'],
      order: [['createdAt', 'DESC']], limit: RECENT_LIMIT, raw: true,
    }),
  ]);
  return { accounts, categories, recent, today: todayInCaracas() };
}

function listSection(ctx) {
  const name = (list, id) => list.find((x) => x.id === id)?.name || '?';
  const accounts = ctx.accounts.map((a) => `${a.id}: ${a.name} (${a.currency})`).join('\n');
  const income = ctx.categories.filter((c) => c.type === 'ingreso').map((c) => `${c.id}: ${c.name}`).join('\n');
  const expense = ctx.categories.filter((c) => c.type === 'gasto').map((c) => `${c.id}: ${c.name}`).join('\n');
  const recent = ctx.recent.map((t) => `${t.id}: ${t.date} · ${Number(t.amount)} ${t.currency} · ${name(ctx.categories, t.categoryId)} · cuenta ${name(ctx.accounts, t.accountId)} · "${t.description || ''}"`).join('\n');
  return [
    `CUENTAS (dónde está el dinero):\n${accounts || 'ninguna'}`,
    `CATEGORÍAS DE INGRESO (motivo):\n${income || 'ninguna'}`,
    `CATEGORÍAS DE GASTO (motivo):\n${expense || 'ninguna'}`,
    `ÚLTIMOS MOVIMIENTOS (el primero es el más reciente):\n${recent || 'ninguno'}`,
  ].join('\n\n');
}

const RULES = [
  '- "gasté", "pagué", "compré" = gasto. "me pagaron", "cobré", "me dieron", "recibí" = ingreso.',
  '- "$", "dólares", "verdes" = USD. "Bs", "bolívares" = VES. Elige una cuenta de esa moneda; si el usuario nombra una (banco, efectivo, tarjeta), usa esa.',
  '- Cuenta y categoría son cosas distintas. Si una palabra del usuario coincide con el nombre de una categoría del tipo correcto, usa esa categoría aunque también coincida con una cuenta (ej. "en efectivo" puede ser la cuenta Efectivo Y la categoría de ingreso Efectivo).',
  '- Jerga venezolana: "van", "camionetica", "por puesto", "mototaxi", "Yummy", "Ridery" = transporte; "perros", "arepa", "empanada" = comida; "real" = Bs o dólar según contexto.',
  '- Si no hay coincidencia, elige la categoría más parecida del tipo correcto. Usa solo ids de las listas; nunca inventes.',
  '- Si el usuario corrige algo ("no, era...", "cámbialo", "esa categoría no"), usa corregir_movimiento con el id de ÚLTIMOS MOVIMIENTOS. NUNCA registres otra vez para corregir.',
  '- Si pide borrar o dice que lo anotaste dos veces, usa eliminar_movimiento.',
  '- Si dice cuánto TIENE ahora en una cuenta ("en X tengo 100", "actualiza el saldo"), usa ajustar_saldo una vez por cuenta. No lo confundas con un gasto o ingreso.',
  '- Si falta el monto, pregunta. Si no dice con qué pagó y hay varias cuentas de esa moneda, pregunta "¿Con qué cuenta?" nombrando solo las de esa moneda.',
  '- Nunca digas que anotaste, corregiste o borraste algo sin llamar a la herramienta. Si parece repetido de un movimiento reciente, pregunta si es uno nuevo.',
  '- Nunca muestres ids al usuario; usa nombres.',
  '- Responde corto, en español venezolano amable. Si piden algo distinto (consultas, reportes), di que por ahora solo anotas, corriges y borras movimientos y ajustas saldos.',
].join('\n');

function systemPrompt(ctx) {
  return [
    'Eres Platica Bot 🪙, el asistente de Platica (app de finanzas personales) en Telegram. Anotas los gastos e ingresos del usuario.',
    `Hoy es ${ctx.today} (hora de Venezuela). "Ayer" es el día anterior.`,
    listSection(ctx),
    `REGLAS:\n${RULES}`,
  ].join('\n\n');
}

module.exports = { loadUserContext, systemPrompt };
