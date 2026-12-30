import { falta, q, senhaCerta, cookie, cookieVazio } from './_comum.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', cookieVazio); return res.status(200).json({ ok: true }); }
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não aceito.' });
  const f = falta();
  if (f) return res.status(503).json({ erro: f });
  try {
    const { senha, nome } = req.body || {};
    const n = typeof nome === 'string' ? nome.trim().slice(0, 40) : '';
    if (!n || typeof senha !== 'string') return res.status(400).json({ erro: 'Preencha o nome e a senha.' });
    const ip = String(req.headers['x-real-ip'] || 'sem-ip');
    await q("DELETE FROM tentativas WHERE em < now() - interval '15 minutes'");
    const [{ n: erros }] = await q('SELECT count(*)::int AS n FROM tentativas WHERE ip = $1', [ip]);
    if (erros >= 10) return res.status(429).json({ erro: 'Muitas tentativas. Espere 15 minutos e tente de novo.' });
    if (!senhaCerta(senha)) {
      await q('INSERT INTO tentativas (ip) VALUES ($1)', [ip]);
      return res.status(401).json({ erro: 'Senha errada.' });
    }
    res.setHeader('Set-Cookie', cookie(n));
    return res.status(200).json({ ok: true, eu: n });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ erro: 'O banco de dados não respondeu.' });
  }
}
