'use strict';

const { createTransaction } = require('../transactions/create');
const { updateTransaction } = require('../transactions/update');
const { deleteTransaction } = require('../transactions/delete');
const accountService = require('../account_service');
const { TOOLS } = require('./tool_definitions');

const byId = (list, id) => list.find((x) => x.id === Number(id));
const validDate = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d || '') ? d : null);

// Users repeat names across currencies ("Efectivo" in VES and in USD): the stated currency picks the twin.
function pickAccount(ctx, id, currency) {
  const account = byId(ctx.accounts, id);
  if (!account || !currency || account.currency === currency) return account;
  return ctx.accounts.find((x) => x.name.trim().toLowerCase() === account.name.trim().toLowerCase() && x.currency === currency) || account;
}

// One line the user reads; built here so a confirmation never needs a second model call.
function describe(ctx, tx) {
  const cat = byId(ctx.categories, tx.categoryId);
  const acc = byId(ctx.accounts, tx.accountId);
  const kind = cat?.type === 'ingreso' ? 'Ingreso' : 'Gasto';
  return `${kind} de ${Number(tx.amount)} ${tx.currency} · ${cat?.name || '?'} · cuenta ${acc?.name || '?'} · ${tx.date}`;
}

async function registrar(userId, ctx, a) {
  const account = pickAccount(ctx, a.cuenta_id, a.moneda);
  const category = byId(ctx.categories, a.categoria_id);
  if (!account || !category) return { error: 'cuenta_id o categoria_id no existe' };
  if (!(Number(a.monto) > 0)) return { error: 'monto debe ser mayor que 0' };
  if (a.moneda !== account.currency) return { error: `la cuenta ${account.name} es en ${account.currency}, no en ${a.moneda}; elige una cuenta en ${a.moneda}` };
  const tx = {
    description: String(a.descripcion || category.name).slice(0, 255), amount: Number(a.monto), currency: account.currency,
    date: validDate(a.fecha) || ctx.today, categoryId: category.id, accountId: account.id,
  };
  await createTransaction(userId, tx);
  return { ok: true, text: `✅ Anotado: ${describe(ctx, tx)}` };
}

async function corregir(userId, ctx, a) {
  if (!byId(ctx.recent, a.id)) return { error: 'id no está en los últimos movimientos' };
  if (a.cuenta_id != null && !byId(ctx.accounts, a.cuenta_id)) return { error: 'cuenta_id no existe' };
  if (a.categoria_id != null && !byId(ctx.categories, a.categoria_id)) return { error: 'categoria_id no existe' };
  const account = pickAccount(ctx, a.cuenta_id, a.moneda);
  if (account && a.moneda && a.moneda !== account.currency) return { error: `la cuenta ${account.name} es en ${account.currency}, no en ${a.moneda}` };
  const { tx } = await updateTransaction(Number(a.id), userId, {
    amount: Number(a.monto) > 0 ? Number(a.monto) : undefined, accountId: account?.id, categoryId: a.categoria_id,
    currency: account?.currency, date: validDate(a.fecha) || undefined, description: a.descripcion,
  });
  return { ok: true, text: `✏️ Corregido: ${describe(ctx, tx)}` };
}

async function eliminar(userId, ctx, a) {
  const old = byId(ctx.recent, a.id);
  if (!old) return { error: 'id no está en los últimos movimientos' };
  await deleteTransaction(old.id, userId);
  return { ok: true, text: `🗑️ Eliminado: ${describe(ctx, old)}` };
}

async function ajustarSaldo(userId, ctx, a) {
  const account = pickAccount(ctx, a.cuenta_id, a.moneda);
  if (!account) return { error: 'cuenta_id no existe' };
  if (a.moneda !== account.currency) return { error: `la cuenta ${account.name} es en ${account.currency}, no en ${a.moneda}` };
  const target = Number(a.saldo);
  if (!Number.isFinite(target)) return { error: 'saldo inválido' };
  await accountService.update(account.id, userId, { balance: target });
  const before = Number(account.balance);
  return { ok: true, text: `⚖️ ${account.name}: ${before} → ${target} ${account.currency}` };
}

const HANDLERS = { registrar_movimiento: registrar, corregir_movimiento: corregir, eliminar_movimiento: eliminar, ajustar_saldo: ajustarSaldo };

async function runTool(userId, ctx, call) {
  const handler = HANDLERS[call.function?.name];
  if (!handler) return { error: 'herramienta desconocida' };
  try {
    return await handler(userId, ctx, JSON.parse(call.function.arguments || '{}'));
  } catch (err) {
    return { error: err.message };
  }
}

module.exports = { TOOLS, runTool };
