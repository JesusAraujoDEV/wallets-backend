'use strict';

const axios = require('axios');

const DEFAULT_MODEL = 'google/gemini-2.5-flash-lite';

// OpenRouter speaks the OpenAI chat-completions format; the model is swappable via env.
async function chatCompletion(messages, tools) {
  const { data } = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    { model: process.env.OPENROUTER_MODEL || DEFAULT_MODEL, messages, tools, max_tokens: 500 },
    { headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}` }, timeout: 30000 },
  );
  const message = data?.choices?.[0]?.message;
  if (!message) throw new Error('Respuesta vacia del modelo.');
  return message;
}

module.exports = { chatCompletion };
