/**
 * Encaixa textos na largura disponível: se um texto não couber no próprio
 * elemento, reduz a fonte só dele (até 4 ajustes), sem cortar nem quebrar a
 * palavra. Usado nos nomes dos tiles de categoria e na faixa de patrocínio,
 * onde as traduções podem ficar mais longas que o português.
 *
 * O elemento precisa ter a largura limitada pelo contêiner (ex.: max-width:
 * 100%, ou coluna minmax(0, 1fr)); o excesso fica nele, onde é medido.
 * Recalcula quando as fontes carregam e quando "observado" muda de tamanho.
 */
export function encaixarTextos(elementos: Iterable<HTMLElement>, observado: HTMLElement) {
  const lista = [...elementos];
  if (lista.length === 0) return;

  const encaixa = () =>
    lista.forEach((elemento) => {
      elemento.style.fontSize = '';
      for (let i = 0; i < 4 && elemento.scrollWidth > elemento.clientWidth; i++) {
        const atual = parseFloat(getComputedStyle(elemento).fontSize);
        const proporcao = elemento.clientWidth / elemento.scrollWidth;
        elemento.style.fontSize = `${Math.floor(atual * proporcao * 10) / 10 - 0.2}px`;
      }
    });

  document.fonts.ready.then(encaixa);
  new ResizeObserver(encaixa).observe(observado);
}
