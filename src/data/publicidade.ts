// Que marca da publicidade própria aparece em cada página.
// As regras estão em src/config.ts (PUBLICIDADE_PROPRIA e MARCAS_A_RODAR);
// aqui só se decide a posição de cada página na rotação.
import { MARCAS_A_RODAR, PUBLICIDADE_PROPRIA, type AdSlotName, type MarcaId } from '../config';
import { categories } from './categories';

type Secao = keyof typeof PUBLICIDADE_PROPRIA;

// Ordem das ferramentas (a da página /ferramentas/) e das listagens.
// Uma página que não esteja nestas listas também recebe uma marca, fixa,
// calculada a partir do endereço.
const ORDEM_FERRAMENTAS = [
  '/misturador-de-cores/',
  '/conversor-de-papel/',
  '/resolucao-de-impressao/',
  '/calculadora-de-lombada/',
  '/saturacao-de-cor/',
  '/aproveitamento-de-folha/',
  '/inspetor-de-pdf/',
  '/sobreimpressao-vs-vazado/',
  '/verniz-localizado-spot-uv/'
];
const ORDEM_LISTAGENS = ['/artigos/', ...categories.map((c) => `/categorias/${c.slug}/`)];

function normalizar(caminho: string): string {
  const s = caminho.replace(/^\/+|\/+$/g, '');
  return s ? `/${s}/` : '/';
}

function posicao(lista: string[], caminho: string): number {
  const alvo = normalizar(caminho);
  const i = lista.findIndex((c) => normalizar(c) === alvo);
  if (i >= 0) return i;
  let h = 0;
  for (const ch of alvo) h = (h * 31 + (ch.codePointAt(0) ?? 0)) >>> 0;
  return h;
}

/** A marca de uma página, pela regra da secção e pelo lugar da página na rotação. */
export function marcaDaSecao(secao: Secao, pos: number): MarcaId | null {
  const regra = PUBLICIDADE_PROPRIA[secao];
  if (regra === null) return null;
  if (regra !== 'rodar') return regra;
  const n = MARCAS_A_RODAR.length;
  return n ? MARCAS_A_RODAR[((pos % n) + n) % n] : null;
}

/** Marca por omissão de uma posição de anúncio, a partir do endereço da página. */
export function marcaPorOmissao(slot: AdSlotName, caminho: string): MarcaId | null {
  if (slot === 'ferramenta') return marcaDaSecao('ferramentas', posicao(ORDEM_FERRAMENTAS, caminho));
  if (slot === 'listagem') return marcaDaSecao('listagens', posicao(ORDEM_LISTAGENS, caminho));
  return null; // nos artigos, a página indica a marca (ver marcaDoArtigo)
}

/**
 * Marca de um artigo. Os artigos rodam por data de publicação, dos mais antigos
 * para os mais recentes, por isso um artigo novo não muda a marca dos outros.
 */
export function marcaDoArtigo(id: string, todos: { id: string; data: { pubDate: Date | string } }[]): MarcaId | null {
  const ordem = [...todos].sort(
    (a, b) => new Date(a.data.pubDate).getTime() - new Date(b.data.pubDate).getTime() || a.id.localeCompare(b.id)
  );
  return marcaDaSecao('artigos', Math.max(0, ordem.findIndex((a) => a.id === id)));
}
