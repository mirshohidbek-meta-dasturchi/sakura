// Vercel Serverless Function. Configure TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in project environment variables.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const { firstName, lastName, phone, course, level, price, time, age } = req.body || {};
  if (!firstName || !phone || !course) return res.status(400).json({ ok: false, error: 'Required fields are missing' });
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(503).json({ ok: false, error: 'Telegram is not configured' });
  const text = [
    '🌸 SAKURA — yangi ariza',
    `Ism: ${firstName} ${lastName || ''}`,
    `Telefon: ${phone}`,
    `Yosh: ${age || 'Ko‘rsatilmagan'}`,
    `Kurs: ${course}`,
    `Level: ${level || 1}`,
    `Narx: ${Number(price || 470000).toLocaleString('uz-UZ')} so‘m / oy`,
    `Dars vaqti: ${time || 'Ko‘rsatilmagan'}`,
    `Sana: ${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`
  ].join('\n');
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) return res.status(502).json({ ok: false, error: 'Telegram delivery failed' });
    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
}
