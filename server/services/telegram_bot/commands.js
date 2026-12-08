'use strict';

const { models } = require('../../libs/sequelize');
const accountService = require('../account_service');
const { welcomeMessage } = require('./bot_messages');

const HISTORY_LIMIT = 10;
const money = (n) => Number(n).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const CURRENCIES = [['USD', '💵 Dólares'], ['VES', '🇻🇪 Bolívares']];

async function balance(userId) {
  const accounts = await accountService.list(userId);
  if (!accounts.length) return 'No tienes cuentas todavía. Créalas en https://platica.lat';
  const blocks = CURRENCIES.map(([cur, label]) => {
    const rows = accounts.filter((a) => a.currency === cur);
    if (!rows.length) return null;
    const total = rows.reduce((sum, a) => sum + Number(a.balance), 0);
    return `${label}\n${rows.map((a) => `• ${a.name}: ${money(a.balance)}`).join('\n')}\nTotal: ${money(total)} ${cur}`;
  }).filter(Boolean);
  return `💰 Tus saldos\n\n${blocks.join('\n\n')}`;
}

async function historial(userId) {
  const txs = await models.Transaction.findAll({
    where: { userId, status: 'completed' },
    include: [{ model: models.Category, attributes: ['name', 'type'] }, { model: models.Account, attributes: ['name'] }],
    order: [['date', 'DESC'], ['id', 'DESC']], limit: HISTORY_LIMIT,
  });
  if (!txs.length) return 'Todavía no tienes movimientos.';
  const lines = txs.map((t) => {
    const sign = t.Category?.type === 'ingreso' ? '➕' : '➖';
    const [, m, d] = String(t.date).split('-');
    return `${sign} ${d}/${m} · ${money(t.amount)} ${t.currency} · ${t.Category?.name || '?'} · ${t.Account?.name || '?'}${t.description ? `\n   ${t.description}` : ''}`;
  });
  return `📜 Tus últimos ${txs.length} movimientos\n\n${lines.join('\n')}`;
}

const nuevo = async () => '⚡ Cuéntame el movimiento como hablas, por ejemplo:\n• gasté 12$ en comida con Binance\n• me pagaron 80.000 Bs de una consulta\n• ayer pagué 35$ de internet';

async function logout(userId, chatId) {
  await models.TelegramSession.destroy({ where: { chatId } });
  return '🚪 Sesión cerrada. Cuando quieras volver, escríbeme y te mando el enlace para conectarte.';
}

const COMMANDS = { start: async () => welcomeMessage(), nuevo, balance, historial, logout };

// "/balance@WalletsAuraBot extra" -> "balance"
function parseCommand(text) {
  const match = /^\/([a-z]+)(@\w+)?\b/i.exec(text.trim());
  return match && COMMANDS[match[1].toLowerCase()] ? match[1].toLowerCase() : null;
}

const runCommand = (name, userId, chatId) => COMMANDS[name](userId, chatId);

module.exports = { parseCommand, runCommand };
