'use strict';

const jwt = require('jsonwebtoken');
const { models } = require('../../libs/sequelize');
const { sendMessage } = require('./telegram_api');
const { runAgent } = require('./run_agent');
const { isGreeting, welcomeMessage, linkMessage, expiredMessage } = require('./bot_messages');

// The JWT saved at link time is the bot's proof of login: expired or foreign token = relink, no model call.
function hasValidToken(session) {
  try {
    const decoded = jwt.verify(session.jwtToken, process.env.JWT_SECRET);
    return Number(decoded.id) === Number(session.userId);
  } catch {
    return false;
  }
}

async function handleUpdate(update) {
  const msg = update?.message;
  if (!msg?.text || msg.chat?.type !== 'private') return;
  const chatId = msg.chat.id;
  const session = await models.TelegramSession.findByPk(chatId);
  if (!session) return sendMessage(chatId, linkMessage(msg));
  if (!hasValidToken(session)) return sendMessage(chatId, expiredMessage(msg));
  if (isGreeting(msg.text)) return sendMessage(chatId, welcomeMessage());
  try {
    return await sendMessage(chatId, await runAgent(session.userId, chatId, msg.text));
  } catch (err) {
    console.error('[telegram-bot] agent failed:', err.response?.data || err.message);
    return sendMessage(chatId, 'Tuve un problema procesando eso. Intenta de nuevo en un momento.');
  }
}

module.exports = { handleUpdate };
