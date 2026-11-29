// Coleta os links de todos os posts e reels de um perfil do Instagram.
//
// NÃO é um script do Node: é para colar no CONSOLE do Chrome, com o Instagram
// logado (sem login o perfil mostra só os 12 posts mais recentes). Só lê os
// links da página; não curte, não posta e não altera nada.
//
// ETAPA 1 (coletar)
//   1. Abra o perfil (ex.: https://www.instagram.com/silviorealistictattoo/)
//      e recarregue a página (F5) para começar do topo.
//   2. F12 > aba Console. O aviso grande "Pare!" do Instagram é padrão.
//      Na primeira vez, digite: allow pasting   (e Enter)
//   3. Cole este arquivo inteiro e Enter. A página rola sozinha até o fim.
//      Não mexa na aba até aparecer "... links coletados".
//
// ETAPA 2 (copiar)
//   4. Digite:  copy(linksInstagram)   (e Enter). A lista vai para a área de
//      transferência; cole onde precisar.
//   O copy() só funciona digitado direto no console (dentro deste comando dá
//   "copy is not defined"), por isso é uma etapa separada. A lista fica na aba
//   enquanto ela estiver aberta: se a área de transferência for sobrescrita,
//   basta repetir a etapa 2.
//
// Notas: rola até o último post visível (funciona também no modo celular do
// DevTools) e para depois de ~12 s sem post novo. Erros 500 de cdninstagram.com
// no console são imagens que não carregaram e não atrapalham. A lista pode
// trazer posts de outras contas (colaborações): filtrar pelo perfil na URL.

(async () => {
  const links = new Set();
  let semNovos = 0;
  while (semNovos < 6) {
    const antes = links.size;
    const posts = [...document.querySelectorAll('a[href*="/p/"], a[href*="/reel/"]')];
    posts.forEach((a) => links.add(a.href.split('?')[0]));
    posts.at(-1)?.scrollIntoView({ block: 'end' });
    window.scrollBy(0, 2000);
    await new Promise((r) => setTimeout(r, 2000));
    semNovos = links.size === antes ? semNovos + 1 : 0;
  }
  window.linksInstagram = [...links].join('\n');
  console.log(links.size + ' links coletados. Agora digite: copy(linksInstagram)');
})();
