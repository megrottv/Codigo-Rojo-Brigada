// Ranking en línea de Código Rojo (Vercel Function + Vercel Blob).
// Cada jugador es un archivo cuyo nombre guarda su puntaje: s/<id>/<xp>_<stars>_<done>_<nombre>.json
// Así el ranking se arma con un solo list(), sin descargar archivos.
import { put, list, del } from '@vercel/blob';

const ALLOWED = ['https://megrottv.github.io'];
const MAX_XP = 15000;

function cors(req, res) {
  const o = req.headers.origin || '';
  res.setHeader('Access-Control-Allow-Origin', ALLOWED.includes(o) || o.startsWith('http://localhost') ? o : ALLOWED[0]);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
}
const clean = s => String(s || '').normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 28);
const int = (v, max) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)));

async function allPlayers() {
  const out = []; let cursor;
  do {
    const r = await list({ prefix: 's/', cursor, limit: 1000 });
    for (const b of r.blobs) {
      const [, id, file] = b.pathname.split('/');
      const m = /^(\d+)_(\d+)_(\d+)_(.+)\.json$/.exec(file || '');
      if (m) out.push({ id, xp: +m[1], stars: +m[2], done: +m[3], name: decodeURIComponent(m[4]), at: b.uploadedAt, url: b.url });
    }
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out;
}

export default async function handler(req, res) {
  cors(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  try {
    if (req.method === 'GET') {
      const players = (await allPlayers()).sort((a, b) => b.xp - a.xp || b.stars - a.stars || new Date(a.at) - new Date(b.at));
      return res.status(200).json({ total: players.length, top: players.slice(0, 50).map(({ name, xp, stars, done }) => ({ name, xp, stars, done })) });
    }
    if (req.method === 'POST') {
      const b = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const id = String(b.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 40);
      const name = clean(b.name);
      if (id.length < 8 || !name) return res.status(400).json({ error: 'datos inválidos' });
      const xp = int(b.xp, MAX_XP), stars = int(b.stars, 18), done = int(b.done, 6);
      const old = await list({ prefix: `s/${id}/` });
      const best = old.blobs.reduce((m, x) => Math.max(m, +(/^(\d+)_/.exec(x.pathname.split('/')[2]) || [0, 0])[1]), 0);
      if (xp < best) return res.status(200).json({ ok: true, kept: best });
      await put(`s/${id}/${xp}_${stars}_${done}_${encodeURIComponent(name)}.json`, '{}', { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
      const stale = old.blobs.map(x => x.url).filter(u => !u.includes(`/${xp}_${stars}_${done}_`));
      if (stale.length) await del(stale);
      return res.status(200).json({ ok: true });
    }
    res.status(405).json({ error: 'método no permitido' });
  } catch (e) {
    res.status(500).json({ error: 'error del servidor' });
  }
}
