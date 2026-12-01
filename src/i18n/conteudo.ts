// Conteúdo dos JSONs (categorias, cursos, patrocínios) no idioma da página.
// O português fica nos campos principais; inglês e espanhol, no bloco
// "traducoes". Se faltar uma tradução, vale o texto em português e o build
// avisa no terminal (uma vez por item).
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../data/site';
import {
  idiomaPadrao,
  idiomas,
  urlCategoria,
  type Alternativas,
  type Idioma,
  type IdiomaTraduzido,
} from './idiomas';
import { textosDe } from './textos';

type Categoria = CollectionEntry<'categorias'>;

const avisados = new Set<string>();
function avisar(mensagem: string) {
  if (avisados.has(mensagem)) return;
  avisados.add(mensagem);
  console.warn(`[tradução] ${mensagem}`);
}

/** Tradução do item no idioma pedido (nada no português). */
function traducao<T>(
  traducoes: Partial<Record<IdiomaTraduzido, T>> | undefined,
  idioma: Idioma,
  onde: string,
): T | undefined {
  if (idioma === idiomaPadrao) return undefined;
  const escolhida = traducoes?.[idioma as IdiomaTraduzido];
  if (!escolhida) avisar(`${onde}: sem tradução para "${idioma}"; usando o português.`);
  return escolhida;
}

/** Categorias na ordem do campo "ordem". */
export async function categoriasOrdenadas(): Promise<Categoria[]> {
  return (await getCollection('categorias')).sort((a, b) => a.data.ordem - b.data.ordem);
}

/** Textos de uma categoria (e das fotos dela) no idioma da página. */
export function textosDaCategoria(categoria: Categoria, idioma: Idioma) {
  const dados = categoria.data;
  const onde = `categoria "${categoria.id}"`;
  const traduzida = traducao(dados.traducoes, idioma, onde);
  const t = textosDe(idioma);
  const titulo = traduzida?.titulo ?? dados.titulo;

  const descricaoDa = (foto: string): string | undefined => {
    const original = dados.descricoes[foto];
    const versao = traduzida?.descricoes[foto];
    if (traduzida && original && !versao) avisar(`${onde}, ${foto}: texto alternativo sem tradução para "${idioma}".`);
    return versao ?? original;
  };

  const infoDa = (foto: string) => {
    const original = dados.info[foto];
    const versao = traduzida?.info[foto];
    if (traduzida && original && !versao) avisar(`${onde}, ${foto}: "info" sem tradução para "${idioma}".`);
    return versao ?? original;
  };

  return {
    slug: traduzida?.slug ?? categoria.id,
    titulo,
    descricao: traduzida?.descricao ?? dados.descricao,
    descricaoDa,
    infoDa,
    /** Texto alternativo: o que está na foto, a categoria e o autor. */
    altDa: (foto: string, posicao: number) =>
      t.foto.alt(descricaoDa(foto) ?? t.foto.semDescricao(posicao), titulo, site.nome),
  };
}

/** Endereço da página da categoria. */
export function urlDaCategoria(categoria: Categoria, idioma: Idioma): string {
  return urlCategoria(idioma, textosDaCategoria(categoria, idioma).slug);
}

/** Endereço da mesma categoria em cada idioma. */
export function alternativasDaCategoria(categoria: Categoria): Alternativas {
  return Object.fromEntries(
    idiomas.map((idioma) => [idioma, urlDaCategoria(categoria, idioma)]),
  ) as Alternativas;
}

/** getStaticPaths das páginas de categoria de um idioma. */
export async function caminhosDasCategorias(idioma: Idioma) {
  const categorias = await categoriasOrdenadas();
  return categorias.map((categoria) => ({
    params: { slug: textosDaCategoria(categoria, idioma).slug },
    props: { categoria, outras: categorias.filter((outra) => outra.id !== categoria.id) },
  }));
}

/** Curso ou e-book no idioma da página. */
export function textosDoCurso(curso: CollectionEntry<'cursos'>, idioma: Idioma) {
  const { tipo, titulo, descricao, traducoes } = curso.data;
  const traduzido = traducao(traducoes, idioma, `curso "${curso.id}"`);
  return traduzido ?? { tipo, titulo, descricao, aviso: undefined };
}

/** Patrocínio no idioma da página. */
export function textosDoPatrocinio(patrocinio: CollectionEntry<'patrocinios'>, idioma: Idioma) {
  const { papel, descricao, rotuloLink, rotuloLinkMarca, traducoes } = patrocinio.data;
  const onde = `patrocínio "${patrocinio.id}"`;
  const traduzido = traducao(traducoes, idioma, onde);
  if (!traduzido) return { papel, descricao, rotuloLink, rotuloLinkMarca };
  if (rotuloLinkMarca && !traduzido.rotuloLinkMarca) {
    avisar(`${onde}: sem "rotuloLinkMarca" em "${idioma}"; usando o português.`);
  }
  return { ...traduzido, rotuloLinkMarca: traduzido.rotuloLinkMarca ?? rotuloLinkMarca };
}
