import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';

/**
 * Lightbox (PhotoSwipe) das fotos de uma lista: um <li> por foto, cada um com
 * os botões de canto (BotoesFoto). Abre pelo botão "Ampliar" ou, se a foto não
 * tem link do Instagram, pelo clique nela ([data-ampliar]). O X do PhotoSwipe
 * fecha.
 *
 * Os rótulos (no idioma da página) vêm do atributo data-lightbox da lista,
 * gravado no servidor a partir de src/i18n/textos.ts.
 *
 * Devolve abrir(indice, origem?): abre a foto de número "indice"; "origem" é o
 * <li> de onde a animação parte (ex.: uma cópia no carrossel da home).
 */
export function iniciarLightbox(lista: HTMLElement) {
  const itens = [...lista.querySelectorAll<HTMLLIElement>(':scope > li')].filter((li) =>
    li.querySelector('.ampliar'),
  );
  if (itens.length === 0) return;

  const rotulos: Partial<Record<'fechar' | 'zoom' | 'anterior' | 'proxima' | 'erro', string>> =
    JSON.parse(lista.dataset.lightbox ?? '{}');
  // Só os rótulos presentes (um valor vazio apagaria o padrão do PhotoSwipe).
  const titulos = Object.fromEntries(
    Object.entries({
      closeTitle: rotulos.fechar,
      zoomTitle: rotulos.zoom,
      arrowPrevTitle: rotulos.anterior,
      arrowNextTitle: rotulos.proxima,
      errorMsg: rotulos.erro,
    }).filter(([, valor]) => valor),
  );

  const lightbox = new PhotoSwipeLightbox({
    dataSource: itens.map((li) => {
      const botao = li.querySelector<HTMLButtonElement>('.ampliar')!;
      return {
        src: botao.dataset.src,
        width: Number(botao.dataset.largura),
        height: Number(botao.dataset.altura),
        // O <li> contém a miniatura: o PhotoSwipe anima a partir dela. Ela é
        // recortada (object-fit: cover), então a animação parte do recorte.
        element: li,
        thumbCropped: true,
      };
    }),
    pswpModule: () => import('photoswipe'),
    bgOpacity: 0.96,
    wheelToZoom: true,
    padding: { top: 24, bottom: 24, left: 8, right: 8 },
    ...titulos,
  });

  // Miniatura já carregada como prévia e texto alternativo, lidos na hora de
  // abrir (as fotos usam carregamento preguiçoso).
  lightbox.addFilter('itemData', (dados) => {
    const img = (dados.element as HTMLElement | undefined)?.querySelector('img');
    return img ? { ...dados, msrc: img.currentSrc || img.src, alt: img.alt } : dados;
  });

  // Ao abrir a partir de outro elemento (ex.: cópia no carrossel), a animação
  // parte da miniatura dele, e não da original (que pode estar fora da tela).
  let origem: HTMLElement | null = null;
  lightbox.addFilter('thumbEl', (miniatura) => origem?.querySelector('img') ?? miniatura);
  lightbox.on('destroy', () => {
    origem = null;
  });

  lightbox.init();

  const abrir = (indice: number, elemento?: HTMLElement) => {
    origem = elemento ?? null;
    lightbox.loadAndOpen(indice);
  };

  itens.forEach((li, indice) => {
    li.querySelector('.ampliar')?.addEventListener('click', () => abrir(indice));
    li.querySelector('[data-ampliar]')?.addEventListener('click', (evento) => {
      evento.preventDefault();
      abrir(indice);
    });
  });

  return abrir;
}
