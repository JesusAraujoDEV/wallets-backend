'use strict';

const { createTransaction } = require('../transactions/create');

const TOOLS = [{
  type: 'function',
  function: {
    name: 'registrar_movimiento',
    description: 'Registra un gasto o ingreso del usuario en Platica.',
    parameters: {
      type: 'object',
      properties: {
        monto: { type: 'number', description: 'Monto positivo, en la moneda de la cuenta.' },
        cuenta_id: { type: 'integer' },
        categoria_id: { type: 'integer' },
        descripcion: { type: 'string', description: 'Descripción corta, ej. "Perros calientes".' },
        fecha: { type: 'string', description: 'YYYY-MM-DD; omitir si es hoy.' },
      },
      required: ['monto', 'cuenta_id', 'categoria_id', 'descripcion'],
    },
  },
}];

function validateArgs(ctx, args) {
  const account = ctx.accounts.find((a) => a.id === Number(args.cuenta_id));
  const category = ctx.categories.find((c) => c.id === Number(args.categoria_id));
  const amount = Number(args.monto);
  if (!account) return { error: 'cuenta_id no existe' };
  if (!category) return { error: 'categoria_id no existe' };
  if (!(amount > 0)) return { error: 'monto debe ser mayor que 0' };
  const date = /^\d{4}-\d{2}-\d{2}$/.test(args.fecha || '') ? args.fecha : ctx.today;
  return { account, category, amount, date };
}

// Returns a string for the model: the created row or the reason it failed.
async function runTool(userId, ctx, call) {
  if (call.function?.name !== 'registrar_movimiento') return JSON.stringify({ error: 'herramienta desconocida' });
  let args;
  try { args = JSON.parse(call.function.arguments || '{}'); } catch { return JSON.stringify({ error: 'argumentos inválidos' }); }
  const v = validateArgs(ctx, args);
  if (v.error) return JSON.stringify(v);
  try {
    const { tx } = await createTransaction(userId, {
      description: String(args.descripcion || v.category.name).slice(0, 255),
      amount: v.amount, currency: v.account.currency, date: v.date, categoryId: v.category.id, accountId: v.account.id,
    });
    return JSON.stringify({ ok: true, id: tx.id, monto: v.amount, moneda: v.account.currency, cuenta: v.account.name, categoria: v.category.name, fecha: v.date });
  } catch (err) {
    return JSON.stringify({ error: err.message });
  }
}

module.exports = { TOOLS, runTool };
