// Netlify Function equivalent. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Netlify environment variables.
exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: JSON.stringify({ ok: false }) };
  const data = JSON.parse(event.body || '{}');
  if (!data.firstName || !data.phone || !data.course) return { statusCode: 400, body: JSON.stringify({ ok: false, error: 'Required fields missing' }) };
  const token = process.env.TELEGRAM_BOT_TOKEN, chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { statusCode: 503, body: JSON.stringify({ ok: false, error: 'Telegram not configured' }) };
  const message = `🌸 SAKURA — yangi ariza\nIsm: ${data.firstName} ${data.lastName || ''}\nTelefon: ${data.phone}\nKurs: ${data.course}\nLevel: ${data.level || 1}\nNarx: ${Number(data.price || 470000).toLocaleString('uz-UZ')} so‘m / oy\nDars vaqti: ${data.time || '—'}`;
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, text: message }) });
  const result = await r.json();
  return { statusCode: r.ok && result.ok ? 200 : 502, body: JSON.stringify({ ok: !!(r.ok && result.ok) }) };
};
