function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getBody(req) {
  if (typeof req.body === 'object' && req.body !== null) return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'Telegram is not configured' }));
    return;
  }

  const body = getBody(req);
  const name = escapeHtml(body.name);
  const phone = escapeHtml(body.phone);
  const contactMethod = escapeHtml(body.contactMethod);
  const contactInfo = escapeHtml(body.contactInfo || 'Не вказано');
  const page = escapeHtml(body.page);
  const createdAt = body.createdAt ? new Date(body.createdAt) : new Date();
  const createdAtText = Number.isNaN(createdAt.getTime())
    ? 'Не вказано'
    : createdAt.toLocaleString('uk-UA', {
        timeZone: 'Europe/Kyiv',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });

  if (!name || !phone) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'Name and phone are required' }));
    return;
  }

  const text = [
    '🍋 <b>Нова заявка з сайту Лимон</b>',
    '━━━━━━━━━━━━━━━━',
    '',
    `👤 <b>Ім'я:</b> ${name}`,
    `📞 <b>Телефон:</b> ${phone}`,
    `💬 <b>Зручний канал:</b> ${contactMethod}`,
    contactMethod === 'Дзвінок'
      ? '☎️ <b>Дія:</b> Перетелефонувати на вказаний номер'
      : `🔗 <b>Контакт:</b> ${contactInfo}`,
    `🕒 <b>Час:</b> ${escapeHtml(createdAtText)}`,
    page ? `🌐 <b>Сторінка:</b> ${page}` : '',
    '',
    '⚡ <i>Можна швидко брати в роботу.</i>'
  ].filter(Boolean).join('\n');

  const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true
    })
  });

  if (!telegramResponse.ok) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'Telegram request failed' }));
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ ok: true }));
};
