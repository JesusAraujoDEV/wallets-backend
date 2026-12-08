'use strict';

const WEB_URL = process.env.TELEGRAM_LINK_BASE_URL || 'https://platica.lat';
const INTRO = '¡Hola! Soy Platica Bot 🪙 Anoto tus gastos e ingresos en Platica.';
const EXAMPLES = 'Escríbeme como hablas, por ejemplo:\n• gasté 12$ en comida\n• me pagaron 80.000 Bs de una consulta\n• ayer pagué 35$ de internet';
const GREETING = /^[¡!\s]*\/?(start|hola|holi|buenas|buenos d[ií]as|buenas (tardes|noches)|hey|hi)\b[\s!.¡?¿]*$/i;

function linkUrl(msg) {
  const params = new URLSearchParams({ chat_id: String(msg.chat.id), username: msg.from?.username || '' });
  return `${WEB_URL}/telegram-login?${params}`;
}

const isGreeting = (text) => GREETING.test(text);
const welcomeMessage = () => `${INTRO}\n\n${EXAMPLES}`;
const linkMessage = (msg) => `${INTRO}\n\nPara empezar, conecta tu cuenta (solo una vez):\n${linkUrl(msg)}`;
const expiredMessage = (msg) => `Tu sesión de Platica venció 🔒 Vuelve a conectarte aquí:\n${linkUrl(msg)}`;

module.exports = { isGreeting, welcomeMessage, linkMessage, expiredMessage };
