import { neon } from '@neondatabase/serverless';
import { createHmac, createHash, timingSafeEqual } from 'node:crypto';

const URL_BANCO = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const SENHA = process.env.SENHA || '';
const sql = URL_BANCO ? neon(URL_BANCO) : null;
const DIAS = 30;
let tabelas;

export const falta = () => !sql ? 'O banco de dados ainda não foi ligado ao site.'
  : SENHA.length < 8 ? 'A senha do site ainda não foi definida no Vercel (8 caracteres ou mais).' : '';

async function cria() {
  await sql.query(`CREATE TABLE IF NOT EXISTS itens (id text PRIMARY KEY, nome text NOT NULL, cat text NOT NULL, un text NOT NULL,
    min numeric NOT NULL DEFAULT 0, ativo boolean NOT NULL DEFAULT true)`);
  await sql.query(`CREATE TABLE IF NOT EXISTS movs (id text PRIMARY KEY, item text NOT NULL REFERENCES itens(id), tipo text NOT NULL,
    delta numeric NOT NULL, dia date NOT NULL, obra text NOT NULL DEFAULT '', para text NOT NULL DEFAULT '', obs text NOT NULL DEFAULT '',
    quem text NOT NULL, criado timestamptz NOT NULL DEFAULT now())`);
  await sql.query('CREATE INDEX IF NOT EXISTS movs_item ON movs (item)');
  await sql.query('CREATE TABLE IF NOT EXISTS tentativas (ip text NOT NULL, em timestamptz NOT NULL DEFAULT now())');
}
// Cria as tabelas no primeiro uso.
export async function q(texto, valores = []) {
  await (tabelas ||= cria().catch(e => { tabelas = null; throw e; }));
  return sql.query(texto, valores);
}

const hash = t => createHash('sha256').update(String(t)).digest();
export const senhaCerta = s => timingSafeEqual(hash(s), hash(SENHA));
const assina = t => createHmac('sha256', hash(SENHA + '|' + URL_BANCO)).update(t).digest('base64url');

export function cookie(nome) {
  const corpo = Buffer.from(JSON.stringify({ nome, ate: Date.now() + DIAS * 864e5 })).toString('base64url');
  return `estoque=${corpo}.${assina(corpo)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${DIAS * 86400}`;
}
export const cookieVazio = 'estoque=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0';

// Devolve o nome de quem entrou, ou null.
export function quem(req) {
  const m = /(?:^|;\s*)estoque=([\w-]+)\.([\w-]+)/.exec(req.headers.cookie || '');
  if (!m || !timingSafeEqual(hash(m[2]), hash(assina(m[1])))) return null;
  try {
    const { nome, ate } = JSON.parse(Buffer.from(m[1], 'base64url'));
    return ate > Date.now() ? nome : null;
  } catch { return null; }
}
