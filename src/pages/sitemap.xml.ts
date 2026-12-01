// Mapa do site para os buscadores (/sitemap.xml): a home e as categorias nos
// três idiomas, cada endereço com as versões nos outros idiomas (hreflang),
// igual ao <head> das páginas. As páginas de erro ficam de fora.
import type { APIRoute } from 'astro';
import { alternativasDaCategoria, categoriasOrdenadas } from '../i18n/conteudo';
import { alternativasDoInicio, configIdioma, idiomaPadrao, idiomas, type Alternativas } from '../i18n/idiomas';

export const GET: APIRoute = async ({ site }) => {
  const absoluto = (caminho: string) => new URL(caminho, site).href;
  const paginas: Alternativas[] = [
    alternativasDoInicio(),
    ...(await categoriasOrdenadas()).map(alternativasDaCategoria),
  ];

  const entradas = paginas.flatMap((alternativas) =>
    idiomas.map((idioma) => {
      const versoes = [
        ...idiomas.map((outro) => [configIdioma[outro].html, alternativas[outro]]),
        ['x-default', alternativas[idiomaPadrao]],
      ].map(
        ([hreflang, caminho]) =>
          `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${absoluto(caminho)}"/>`,
      );
      return ['  <url>', `    <loc>${absoluto(alternativas[idioma])}</loc>`, ...versoes, '  </url>'].join('\n');
    }),
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entradas,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
