// Idiomas do site. O português é o principal e fica na raiz da URL; inglês e
// espanhol ganham um prefixo (/en/, /es/). Cada página existe nos três idiomas
// e as fotos são as mesmas (só o texto muda).
import { url } from '../lib/url';

export const idiomas = ['pt', 'en', 'es'] as const;
export type Idioma = (typeof idiomas)[number];
/** Idiomas que têm tradução nos JSONs de conteúdo (bloco "traducoes"). */
export type IdiomaTraduzido = Exclude<Idioma, 'pt'>;

export const idiomaPadrao: Idioma = 'pt';

interface ConfigIdioma {
  /** Prefixo da URL ('' para o português, que fica na raiz). */
  prefixo: string;
  /** Valor do atributo lang e do hreflang. */
  html: string;
  /** Valor do og:locale. */
  og: string;
  /** Nome do idioma escrito nele mesmo (seletor do menu). */
  nome: string;
  /** Sigla do seletor do cabeçalho. */
  sigla: string;
  /** Segmento da URL das páginas de categoria. */
  trabalhos: string;
}

export const configIdioma: Record<Idioma, ConfigIdioma> = {
  pt: { prefixo: '', html: 'pt-BR', og: 'pt_BR', nome: 'Português', sigla: 'PT', trabalhos: 'trabalhos' },
  en: { prefixo: 'en/', html: 'en-US', og: 'en_US', nome: 'English', sigla: 'EN', trabalhos: 'work' },
  es: { prefixo: 'es/', html: 'es', og: 'es_LA', nome: 'Español', sigla: 'ES', trabalhos: 'trabajos' },
};

const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Idioma da página pela URL: /en/... é inglês, /es/... espanhol, o resto português. */
export function idiomaDe(endereco: URL): Idioma {
  const primeiro = endereco.pathname.slice(base.length).split('/').filter(Boolean)[0];
  return idiomas.find((idioma) => idioma !== idiomaPadrao && idioma === primeiro) ?? idiomaPadrao;
}

/** Página inicial de um idioma, opcionalmente numa âncora (ex.: "sobre"). */
export function urlInicio(idioma: Idioma, ancora = ''): string {
  return url(`${configIdioma[idioma].prefixo}${ancora ? `#${ancora}` : ''}`);
}

/** Página de uma categoria, pelo slug já traduzido. */
export function urlCategoria(idioma: Idioma, slug: string): string {
  const { prefixo, trabalhos } = configIdioma[idioma];
  return url(`${prefixo}${trabalhos}/${slug}/`);
}

/** Endereço da mesma página em cada idioma (seletor de idioma e hreflang). */
export type Alternativas = Record<Idioma, string>;

export function alternativasDoInicio(): Alternativas {
  return Object.fromEntries(idiomas.map((idioma) => [idioma, urlInicio(idioma)])) as Alternativas;
}
