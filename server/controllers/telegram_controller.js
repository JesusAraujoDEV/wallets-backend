const { BadRequestError, UnauthorizedError } = require('../utils/errors');
const telegramService = require('../services/telegram_service');
const { handleUpdate } = require('../services/telegram_bot/handle_update');

async function link(req, res, next) {
  try {
    const { chat_id: chatId, user_id: userId, username } = req.body || {};

    if (!userId) throw new BadRequestError('Usuario autenticado requerido.');
    if (!chatId) throw new BadRequestError('chatId es requerido.');

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    if (!token) throw new BadRequestError('Authorization token requerido.');

    const session = await telegramService.linkChat({
      chatId,
      userId,
      username,
      jwtToken: token,
    });

    return res.status(201).json({ ok: true, session });
  } catch (e) {
    return next(e);
  }
}

async function exists(req, res, next) {
  try {
    const { chatId, username } = req.query || {};
    if (!chatId || !username) throw new BadRequestError('chatId y username son requeridos.');

    const found = await telegramService.existsChat({
      chatId: Number(chatId),
      username,
    });

    return res.json({ ok: true, exists: found });
  } catch (e) {
    return next(e);
  }
}

// Telegram calls this for every bot message. Answer 200 at once so it doesn't retry;
// the reply goes back through the Bot API, not this response.
function webhook(req, res, next) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!secret || req.get('X-Telegram-Bot-Api-Secret-Token') !== secret) {
    return next(new UnauthorizedError('Webhook no autorizado.'));
  }
  res.sendStatus(200);
  handleUpdate(req.body).catch((err) => console.error('[telegram-bot] update failed:', err.message));
  return undefined;
}

module.exports = { link, exists, webhook };
