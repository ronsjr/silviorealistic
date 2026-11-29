// Faixa de fotos do topo da home: carrossel contínuo no celular e no tablet
// (até 64rem; acima disso a faixa vira o mosaico e fica parada).
//
// - As fotos são copiadas uma vez no fim da faixa; ao chegar à cópia da 1ª, a
//   rolagem volta ao início sem salto visível (as duas metades são iguais).
// - O movimento rola a própria faixa, então arrastar com o dedo e as setas
//   continuam funcionando.
// - Para ao tocar em qualquer ponto da faixa (fotos, botões de canto ou setas),
//   enquanto o painel "info" ou a foto ampliada estão abertos, fora da tela e
//   com a aba em segundo plano; volta sozinho 3 s depois da última interação.
// - Com "reduzir movimento" ligado no aparelho, não há movimento nem cópias:
//   a faixa fica como antes (setas e arraste, com encaixe foto a foto).
// - As cópias ficam escondidas para leitores de tela e fora da navegação por
//   teclado, mas os botões de canto delas funcionam ao toque.

const VOLTA_SEGUNDOS = 35; // tempo para passar todas as fotos uma vez
const PAUSA_MS = 3000; // espera depois da última interação
const ESPERA_INICIAL_MS = 1500; // deixa a entrada da página terminar

type Abrir = ((indice: number, origem?: HTMLElement) => void) | undefined;

export function iniciarCarrossel(faixa: HTMLElement, setas: NodeListOf<HTMLButtonElement>, abrir: Abrir) {
  const originais = [...faixa.children] as HTMLElement[];
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const modoFaixa = matchMedia('(max-width: 63.99rem)');
  const suave = !semMovimento;

  // ---------- Cópias ----------
  if (!semMovimento && originais.length > 1) {
    originais.forEach((li, indice) => {
      const copia = li.cloneNode(true) as HTMLElement;
      copia.classList.add('copia');
      copia.setAttribute('aria-hidden', 'true');
      copia.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
      // Painel "info" da cópia com id próprio (o botão "i" aponta para ele).
      copia.querySelectorAll<HTMLElement>('.painel').forEach((painel) => {
        const novoId = `${painel.id}-copia`;
        copia.querySelector(`[aria-controls="${painel.id}"]`)?.setAttribute('aria-controls', novoId);
        painel.id = novoId;
      });
      copia.querySelector('.ampliar')?.addEventListener('click', () => abrir?.(indice, copia));
      faixa.append(copia);
    });
  }

  const ativo = () => !semMovimento && modoFaixa.matches && originais.length > 1;
  const larguraConjunto = () => {
    const primeiraCopia = faixa.querySelector<HTMLElement>('.copia');
    return primeiraCopia ? primeiraCopia.offsetLeft - originais[0].offsetLeft : 0;
  };

  // ---------- Pausas ----------
  let posicao = 0; // posição "real" (fracionária) da rolagem automática
  let retomarEm = performance.now() + ESPERA_INICIAL_MS;
  let tocando = false;
  let visivel = true;
  const pausar = () => {
    retomarEm = performance.now() + PAUSA_MS;
  };

  const area = faixa.parentElement ?? faixa; // inclui as setas
  area.addEventListener('pointerdown', () => {
    tocando = true;
    pausar();
  });
  addEventListener('pointerup', () => {
    if (tocando) pausar();
    tocando = false;
  });
  addEventListener('pointercancel', () => {
    tocando = false;
  });
  // No celular, quando o toque vira arraste o navegador cancela o ponteiro;
  // os eventos de toque continuam até o dedo sair da tela.
  area.addEventListener(
    'touchstart',
    () => {
      tocando = true;
      pausar();
    },
    { passive: true },
  );
  const soltou = () => {
    if (tocando) pausar();
    tocando = false;
  };
  area.addEventListener('touchend', soltou, { passive: true });
  area.addEventListener('touchcancel', soltou, { passive: true });
  faixa.addEventListener('wheel', pausar, { passive: true });

  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
  }).observe(faixa);

  // ---------- Volta ao início (sem salto visível) ----------
  const envolve = () => {
    const largura = larguraConjunto();
    if (!largura) return;
    if (faixa.scrollLeft >= largura) faixa.scrollLeft -= largura;
    else if (faixa.scrollLeft <= 0 && !tocando) faixa.scrollLeft += largura; // permite voltar para a esquerda sem fim
  };

  faixa.addEventListener(
    'scroll',
    () => {
      atualizaSetas();
      if (!ativo()) return;
      // Rolagem que não veio do carrossel (dedo, trackpad): pausa.
      if (Math.abs(faixa.scrollLeft - posicao) > 2) pausar();
    },
    { passive: true },
  );

  // ---------- Movimento ----------
  let ultimo = 0;
  const quadro = (agora: number) => {
    requestAnimationFrame(quadro);
    const dt = ultimo ? Math.min(agora - ultimo, 100) : 0;
    ultimo = agora;
    if (!ativo() || !visivel || document.hidden) return;
    const algoAberto = faixa.querySelector('.painel:not([hidden])') || document.querySelector('.pswp');
    // Foco de teclado dentro da faixa (o foco deixado por um toque não conta).
    const focoTeclado = faixa.parentElement?.querySelector(':focus-visible');
    if (tocando || algoAberto || focoTeclado) pausar();
    if (agora < retomarEm) {
      posicao = faixa.scrollLeft; // retoma de onde o visitante deixou
      return;
    }
    const largura = larguraConjunto();
    if (!largura) return;
    posicao += (largura / VOLTA_SEGUNDOS) * (dt / 1000);
    if (posicao >= largura) posicao -= largura;
    faixa.scrollLeft = posicao;
  };
  requestAnimationFrame(quadro);

  // ---------- Setas ----------
  // No carrossel as duas ficam sempre ativas (a faixa não tem fim); parada,
  // a da ponta alcançada fica apagada (aria-disabled, para não perder o foco).
  function atualizaSetas() {
    const fim = faixa.scrollWidth - faixa.clientWidth - 2;
    setas.forEach((seta) => {
      const naPonta = !ativo() && (Number(seta.dataset.direcao) < 0 ? faixa.scrollLeft <= 2 : faixa.scrollLeft >= fim);
      seta.setAttribute('aria-disabled', String(naPonta));
    });
  }

  setas.forEach((seta) =>
    seta.addEventListener('click', () => {
      if (seta.getAttribute('aria-disabled') === 'true') return;
      pausar();
      if (ativo()) envolve();
      // Posição de rolagem em que cada foto fica alinhada no início da faixa.
      const fotos = [...faixa.children].filter((li) => (li as HTMLElement).offsetParent !== null) as HTMLElement[];
      const posicoes = fotos.map((foto) => foto.offsetLeft - fotos[0].offsetLeft);
      const atual = faixa.scrollLeft;
      const destino =
        Number(seta.dataset.direcao) > 0
          ? (posicoes.find((p) => p > atual + 2) ?? faixa.scrollWidth)
          : (posicoes.filter((p) => p < atual - 2).pop() ?? 0);
      faixa.scrollTo({ left: destino, behavior: suave ? 'smooth' : 'auto' });
    }),
  );

  // ---------- Celular/tablet x desktop ----------
  const aplicaModo = () => {
    faixa.classList.toggle('continuo', ativo());
    if (!ativo()) faixa.scrollLeft = 0;
    posicao = faixa.scrollLeft;
    atualizaSetas();
  };
  modoFaixa.addEventListener('change', aplicaModo);
  addEventListener('resize', atualizaSetas);
  aplicaModo();
}
