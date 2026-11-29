import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

// Todas as fotos publicáveis ficam em src/assets/portfolio/<categoria>/.
// Para ganhar uma foto nova basta colocá-la na pasta (via scripts/processar-imagens.mjs).
const modulos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/portfolio/*/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

export interface Foto {
  nome: string;
  imagem: ImageMetadata;
}

export interface Destaque extends Foto {
  categoriaId: string;
  categoria: string;
}

/**
 * Fotos de uma categoria, em ordem alfabética do nome do arquivo.
 * As imagens de teste (teste-*.jpg) só aparecem enquanto a categoria não tem
 * nenhuma foto real; assim que entra uma foto real, as de teste somem sozinhas.
 */
export function fotosDaCategoria(slug: string): Foto[] {
  const prefixo = `/src/assets/portfolio/${slug}/`;
  const todas = Object.entries(modulos)
    .filter(([caminho]) => caminho.startsWith(prefixo))
    .sort(([a], [b]) => a.localeCompare(b, 'pt-BR', { numeric: true }))
    .map(([caminho, modulo]) => ({
      nome: caminho.slice(prefixo.length),
      imagem: modulo.default,
    }));

  const reais = todas.filter((foto) => !foto.nome.startsWith('teste-'));
  return reais.length > 0 ? reais : todas;
}

/**
 * Link do post no Instagram de uma foto: o dela (campo "posts" da categoria)
 * ou o padrão da categoria ("instagramPadrao").
 */
export function linkDoPost(
  dados: { posts: Record<string, string>; instagramPadrao?: string },
  nome: string,
): string | undefined {
  return dados.posts[nome] ?? dados.instagramPadrao;
}

/**
 * Texto alternativo de uma foto: o que ela mostra (campo "descricoes" da
 * categoria), a categoria e o autor. Não aparece na tela, nem ao passar o
 * mouse; serve a leitores de tela e buscadores.
 */
export function textoAlternativo(
  dados: { titulo: string; descricoes: Record<string, string> },
  nome: string,
  autor: string,
  posicao: number,
): string {
  const descricao = dados.descricoes[nome] ?? `Trabalho ${posicao}`;
  return `${descricao} (${dados.titulo}), tatuagem de ${autor}`;
}

/**
 * Colunas de uma grade (celular, tablet e desktop) escolhidas para que a última
 * linha feche sem lacuna: o número de fotos precisa ser divisível por elas.
 * Poucas fotos (até 8) usam no máximo 4 colunas; mais fotos, até 6.
 */
export function colunasPara(total: number) {
  if (total < 2) return { celular: 1, tablet: 1, desktop: 1 };
  const divisor = (opcoes: number[]) => opcoes.find((c) => total % c === 0);
  const desktop = (total <= 8 ? divisor([4, 3, 2]) : divisor([5, 4, 6, 3])) ?? 4;
  const tablet = divisor([4, 3, 2].filter((c) => c <= desktop)) ?? Math.min(3, desktop);
  return { celular: 2, tablet, desktop };
}

/** Versão ampliada da foto (até 1600 px, WebP), usada pelo lightbox. */
export async function versaoAmpliada(imagem: ImageMetadata) {
  const ampliada = await getImage({
    src: imagem,
    width: Math.min(1600, imagem.width),
    format: 'webp',
    quality: 82,
  });
  return {
    src: ampliada.src,
    largura: Number(ampliada.attributes.width),
    altura: Number(ampliada.attributes.height),
  };
}

/**
 * Fotos para a abertura da home: uma de cada categoria por rodada, até `max`,
 * para mostrar a variedade do trabalho.
 */
export function destaquesDaHome(
  categorias: { id: string; titulo: string }[],
  max = 6,
): Destaque[] {
  const porCategoria = categorias.map((categoria) => ({
    ...categoria,
    fotos: fotosDaCategoria(categoria.id),
  }));

  const escolhidas: Destaque[] = [];
  for (let rodada = 0; escolhidas.length < max; rodada++) {
    let achouAlguma = false;
    for (const categoria of porCategoria) {
      const foto = categoria.fotos[rodada];
      if (!foto) continue;
      achouAlguma = true;
      escolhidas.push({ ...foto, categoriaId: categoria.id, categoria: categoria.titulo });
      if (escolhidas.length >= max) break;
    }
    if (!achouAlguma) break;
  }
  return escolhidas;
}
