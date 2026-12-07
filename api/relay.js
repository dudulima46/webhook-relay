import { waitUntil } from '@vercel/functions';

const TARGET = 'https://script.google.com/macros/s/AKfycbzQM215HI--WwPKKXJgjMgFgqnyt_ZopyEla_NQDP4y18xaTOeETL1XCLX6la_UH_Nd/exec';

export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (req.method === 'POST') {
      const body = await req.text();
      waitUntil(
        fetch(TARGET + url.search, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: body || '{}',
        }).catch(() => {})
      );
      return new Response('{"ok":true}', {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    try {
      const r = await fetch(TARGET + url.search, { redirect: 'follow' });
      const text = await r.text();
      return new Response(text, {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch (e) {
      return new Response('[]', {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  },
};
