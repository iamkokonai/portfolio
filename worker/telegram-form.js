// Cloudflare Worker: принимает заявку с формы сайта и пересылает её вам в Telegram.
// Секреты задаются в настройках Worker (Settings → Variables), в коде их нет:
//   BOT_TOKEN      токен бота от @BotFather
//   CHAT_ID        ваш chat id (узнать: написать боту и открыть https://api.telegram.org/bot<TOKEN>/getUpdates)
//   ALLOWED_ORIGIN адрес сайта, например https://iamkokonai.github.io
export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });

    let d;
    try { d = await req.json(); } catch { return new Response('Bad JSON', { status: 400, headers: cors }); }
    const clip = (v, n) => String(v || '').trim().slice(0, n);
    const name = clip(d.name, 80), contact = clip(d.contact, 80), message = clip(d.message, 2000);
    if (!name || !contact || !message) return new Response('Missing fields', { status: 400, headers: cors });

    const text = `Заявка с сайта (${clip(d.lang, 5)})\n\nИмя: ${name}\nКонтакт: ${contact}\n\n${message}`;
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text }),
    });
    return new Response(JSON.stringify({ ok: r.ok }), {
      status: r.ok ? 200 : 502,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  },
};
