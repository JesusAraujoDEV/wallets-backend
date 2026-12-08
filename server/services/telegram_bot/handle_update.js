'use strict';

const { models } = require('../../libs/sequelize');
const { sendMessage } = require('./telegram_api');
const { runAgent } = require('./run_agent');

const WEB_URL = process.env.TELEGRAM_LINK_BASE_URL || 'https://platica.lat';

function linkMessage(msg) {
  const params = new URLSearchParams({ chat_id: String(msg.chat.id), username: msg.from?.username || '' });
  return `Hola, soy el asistente de Platica. Para registrar tus gastos aquí, conecta tu cuenta:\n${WEB_URL}/telegram-login?${params}`;
}

async function handleUpdate(update) {
  const msg = update?.message;
  if (!msg?.text || msg.chat?.type !== 'private') return;
  const chatId = msg.chat.id;
  const session = await models.TelegramSession.findByPk(chatId);
  if (!session) return sendMessage(chatId, linkMessage(msg));
  try {
    return await sendMessage(chatId, await runAgent(session.userId, chatId, msg.text));
  } catch (err) {
    console.error('[telegram-bot] agent failed:', err.response?.data || err.message);
    return sendMessage(chatId, 'Tuve un problema procesando eso. Intenta de nuevo en un momento.');
  }
}

module.exports = { handleUpdate };
