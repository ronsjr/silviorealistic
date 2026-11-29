// Dados gerais do site. Fonte única para nome, contatos e flags de lançamento.
// Textos que mudam com o idioma (descrição, mensagem do WhatsApp) ficam em
// src/i18n/textos.ts.

export const site = {
  nome: 'Silvio Muniz',
  instagram: {
    usuario: 'silviorealistictattoo',
    url: 'https://www.instagram.com/silviorealistictattoo/',
  },
  // Número de WhatsApp no formato internacional, só dígitos: 55 + DDD + número.
  // Informado pelo mantenedor em 2026-11-29 (+55 21 98155-7164). Se ficar
  // vazio, o botão abre o WhatsApp com a mensagem pronta, sem destinatário.
  whatsapp: '5521981557164',
  // Site em construção: bloqueia a indexação em buscadores.
  // Mudar para false SÓ no lançamento.
  noindex: true,
};

/** Link do WhatsApp com a mensagem pronta (no idioma da página). */
export function linkWhatsapp(mensagem: string): string {
  const texto = encodeURIComponent(mensagem);
  const destino = site.whatsapp ? site.whatsapp : '';
  return `https://wa.me/${destino}?text=${texto}`;
}
