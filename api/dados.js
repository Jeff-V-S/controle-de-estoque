import { falta, q, quem } from './_comum.js';

const SINAL = { entrada: 1, devolucao: 1, saida: -1 };
const txt = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const idOk = v => typeof v === 'string' && /^[\w-]{1,60}$/.test(v);
const num = v => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1e6;

// Só grava se o saldo não ficar negativo. O mesmo id nunca entra duas vezes.
async function lanca(m) {
  const r = await q(`INSERT INTO movs (id, item, tipo, delta, dia, obra, para, obs, quem)
    SELECT $1::text, $2::text, $3::text, $4::numeric, $5::date, $6::text, $7::text, $8::text, $9::text
    WHERE EXISTS (SELECT 1 FROM itens WHERE id = $2 AND ativo)
      AND ($4::numeric >= 0 OR (SELECT coalesce(sum(delta), 0) FROM movs WHERE item = $2) + $4::numeric >= 0)
    ON CONFLICT (id) DO NOTHING RETURNING id`, [m.id, m.item, m.tipo, m.delta, m.dia, m.obra, m.para, m.obs, m.quem]);
  return r.length > 0 || (await q('SELECT 1 FROM movs WHERE id = $1', [m.id])).length > 0;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const f = falta();
  if (f) return res.status(503).json({ erro: f });
  const eu = quem(req);
  if (!eu) return res.status(401).json({ erro: 'Entre com a senha.' });
  const ruim = (erro = 'Registro inválido.', s = 400) => res.status(s).json({ erro });
  try {
    if (req.method === 'GET') {
      const itens = await q('SELECT id, nome, cat, un, min::float8 AS min, ativo FROM itens');
      const movs = await q('SELECT id, item, tipo, delta::float8 AS delta, dia::text AS dia, obra, para, obs, quem FROM movs ORDER BY dia DESC, criado DESC');
      return res.status(200).json({ eu, itens, movs });
    }
    if (req.method !== 'POST') return ruim('Método não aceito.', 405);
    const b = req.body || {};
    if (!idOk(b.id)) return ruim();
    const dia = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(b.dia || '') ? b.dia : null;

    if (b.acao === 'item') {
      const nome = txt(b.nome, 100), cat = txt(b.cat, 40), un = txt(b.un, 10);
      if (!nome || !cat || !un || !num(b.min)) return ruim();
      await q(`INSERT INTO itens (id, nome, cat, un, min) VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (id) DO UPDATE SET nome = EXCLUDED.nome, cat = EXCLUDED.cat, un = EXCLUDED.un, min = EXCLUDED.min`, [b.id, nome, cat, un, b.min]);
      if (b.inicial > 0 && num(b.inicial) && dia)
        await lanca({ id: b.id + '-ini', item: b.id, tipo: 'ajuste', delta: b.inicial, dia, obra: '', para: '', obs: 'Estoque inicial', quem: eu });
      return res.status(200).json({ ok: true });
    }
    if (b.acao === 'tirarItem') {
      await q('UPDATE itens SET ativo = false WHERE id = $1', [b.id]);
      return res.status(200).json({ ok: true });
    }
    if (b.acao === 'mov') {
      const s = Object.hasOwn(SINAL, b.tipo) ? SINAL[b.tipo] : 0, obra = txt(b.obra, 80);
      if (!s || !idOk(b.item) || !num(b.q) || !b.q || !dia || (b.tipo !== 'entrada' && !obra)) return ruim();
      const ok = await lanca({ id: b.id, item: b.item, tipo: b.tipo, delta: s * b.q, dia, obra, para: txt(b.para, 60), obs: txt(b.obs, 200), quem: eu });
      return ok ? res.status(200).json({ ok: true }) : ruim('Não tem essa quantidade no estoque.', 409);
    }
    if (b.acao === 'contagem') {
      if (!idOk(b.item) || !num(b.q) || !dia) return ruim();
      await q(`INSERT INTO movs (id, item, tipo, delta, dia, obs, quem)
        SELECT $1::text, i.id, 'ajuste', $3::numeric - s.t, $4::date, 'Contagem', $5::text
        FROM itens i, (SELECT coalesce(sum(delta), 0) AS t FROM movs WHERE item = $2) s
        WHERE i.id = $2 AND i.ativo AND $3::numeric <> s.t ON CONFLICT (id) DO NOTHING`, [b.id, b.item, b.q, dia, eu]);
      return res.status(200).json({ ok: true });
    }
    if (b.acao === 'apagarMov') {
      const r = await q(`DELETE FROM movs m WHERE m.id = $1
        AND (m.delta <= 0 OR (SELECT sum(delta) FROM movs WHERE item = m.item) - m.delta >= 0) RETURNING id`, [b.id]);
      if (!r.length && (await q('SELECT 1 FROM movs WHERE id = $1', [b.id])).length)
        return ruim('Não dá para apagar: o estoque ficaria negativo.', 409);
      return res.status(200).json({ ok: true });
    }
    return ruim();
  } catch (e) {
    console.error(e);
    return ruim('O banco de dados não respondeu.', 500);
  }
}
