'use strict';

const { chatCompletion } = require('./llm_client');
const { loadUserContext, systemPrompt } = require('./user_context');
const { TOOLS, runTool } = require('./tools');
const { recentHistory, remember } = require('./chat_history');

const MAX_STEPS = 4;

async function runAgent(userId, chatId, text) {
  const ctx = await loadUserContext(userId);
  const messages = [{ role: 'system', content: systemPrompt(ctx) }, ...recentHistory(chatId), { role: 'user', content: text }];
  for (let step = 0; step < MAX_STEPS; step += 1) {
    const reply = await chatCompletion(messages, TOOLS);
    messages.push(reply);
    if (!reply.tool_calls?.length) {
      const answer = reply.content || 'Listo.';
      remember(chatId, text, answer);
      return answer;
    }
    for (const call of reply.tool_calls) {
      messages.push({ role: 'tool', tool_call_id: call.id, content: await runTool(userId, ctx, call) });
    }
  }
  return 'No pude completar eso. ¿Me lo dices de otra forma?';
}

module.exports = { runAgent };
