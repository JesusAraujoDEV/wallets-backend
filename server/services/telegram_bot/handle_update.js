'use strict';

const jwt = require('jsonwebtoken');
const { models } = require('../../libs/sequelize');
const { sendMessage } = require('./telegram_api');
const { runAgent } = require('./run_agent');
const { parseCommand, runCommand } = require('./commands');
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

// Commands and greetings are answered by plain functions; only free text reaches the model.
async function reply(session, chatId, text) {
  const command = parseCommand(text);
  if (command === 'logout' || (command && hasValidToken(session))) return runCommand(command, session.userId, chatId);
  if (!hasValidToken(session)) return null;
  if (isGreeting(text)) return welcomeMessage();
  return runAgent(session.userId, chatId, text);
}

async function handleUpdate(update) {
  const msg = update?.message;
  if (!msg?.text || msg.chat?.type !== 'private') return;
  const chatId = msg.chat.id;
  const session = await models.TelegramSession.findByPk(chatId);
  if (!session) return sendMessage(chatId, linkMessage(msg));
  try {
    const answer = await reply(session, chatId, msg.text);
    return await sendMessage(chatId, answer ?? expiredMessage(msg));
  } catch (err) {
    console.error('[telegram-bot] reply failed:', err.response?.data || err.message);
    return sendMessage(chatId, 'Tuve un problema procesando eso. Intenta de nuevo en un momento.');
  }
}

module.exports = { handleUpdate };
