'use strict';

// ponytail: in-memory per process, lost on restart; enough for "¿en qué cuenta?" follow-ups.
// Move to a table if the bot runs on several replicas.
const TTL_MS = 30 * 60 * 1000;
const MAX_TURNS = 4;
const store = new Map();

function recentHistory(chatId) {
  const entry = store.get(chatId);
  if (!entry || Date.now() - entry.at > TTL_MS) return [];
  return entry.messages;
}

function remember(chatId, userText, assistantText) {
  const messages = [...recentHistory(chatId), { role: 'user', content: userText }, { role: 'assistant', content: assistantText }];
  store.set(chatId, { at: Date.now(), messages: messages.slice(-MAX_TURNS * 2) });
}

module.exports = { recentHistory, remember };
