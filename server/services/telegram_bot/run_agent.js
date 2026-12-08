'use strict';

const { chatCompletion } = require('./llm_client');
const { loadUserContext, systemPrompt } = require('./user_context');
const { TOOLS, runTool } = require('./tools');
const { recentHistory, remember } = require('./chat_history');

const MAX_STEPS = 3;

// Successful tool calls are confirmed with the backend's own text (no second model call:
// Gemini answers empty after a tool result). Only failures go back to the model to fix or ask.
async function runAgent(userId, chatId, text) {
  const ctx = await loadUserContext(userId);
  const messages = [{ role: 'system', content: systemPrompt(ctx) }, ...recentHistory(chatId), { role: 'user', content: text }];
  let lastError = null;
  for (let step = 0; step < MAX_STEPS; step += 1) {
    const reply = await chatCompletion(messages, TOOLS).catch((err) => { if (lastError) return null; throw err; });
    if (!reply) break;
    if (!reply.tool_calls?.length) return finish(chatId, text, reply.content || 'Listo.');
    const results = [];
    for (const call of reply.tool_calls) results.push(await runTool(userId, ctx, call));
    if (results.every((r) => r.ok)) return finish(chatId, text, results.map((r) => r.text).join('\n'));
    lastError = results.find((r) => r.error).error;
    messages.push({ role: 'assistant', content: reply.content || '', tool_calls: reply.tool_calls });
    reply.tool_calls.forEach((call, i) => messages.push({ role: 'tool', tool_call_id: call.id, content: JSON.stringify(results[i]) }));
  }
  return `No pude hacerlo${lastError ? `: ${lastError}` : ''}. ¿Me lo dices de otra forma?`;
}

function finish(chatId, userText, answer) {
  remember(chatId, userText, answer);
  return answer;
}

module.exports = { runAgent };
