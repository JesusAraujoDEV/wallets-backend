'use strict';

const axios = require('axios');

async function sendMessage(chatId, text) {
  const url = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
  await axios.post(url, { chat_id: chatId, text, disable_web_page_preview: true }, { timeout: 15000 });
}

module.exports = { sendMessage };
