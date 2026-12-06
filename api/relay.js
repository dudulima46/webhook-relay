import { waitUntil } from '@vercel/functions';

const TARGET = 'https://script.google.com/macros/s/AKfycbzQM215HI--WwPKKXJgjMgFgqnyt_ZopyEla_NQDP4y18xaTOeETL1XCLX6la_UH_Nd/exec';

export default async function handler(req, res) {
  const qs = req.url && req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  if (req.method === 'POST') {
    let body = '';
    if (typeof req.body === 'string') body = req.body;
    else if (req.body) body = JSON.stringify(req.body);
    waitUntil(
      fetch(TARGET + qs, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body || '{}',
      }).catch(() => {})
    );
    res.status(200).json({ ok: true });
    return;
  }
  try {
    const r = await fetch(TARGET + qs, { redirect: 'follow' });
    const text = await r.text();
    res.status(200).setHeader('Content-Type', 'application/json').send(text);
  } catch (e) {
    res.status(200).json([]);
  }
}
