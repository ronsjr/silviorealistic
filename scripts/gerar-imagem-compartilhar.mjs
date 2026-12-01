// Gera a imagem de prévia que aparece quando alguém compartilha o link do site
// (WhatsApp, Instagram, Facebook): a logo com o nome embaixo, como no
// cabeçalho, sobre o fundo do site.
//
// Uso:   npm run compartilhar   (o `npm run logo` também roda este script)
//
// Entrada: src/assets/marca/logo.png (gerada pelo `npm run logo`).
// Saída:   public/compartilhar.jpg (1200 x 630, o tamanho pedido pelas redes).
//
// O conteúdo fica no centro, para caber também no recorte quadrado que o
// WhatsApp usa nas prévias pequenas.

import { readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';
import sharp from 'sharp';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LARGURA = 1200;
const ALTURA = 630;
const FUNDO = '#13110d'; // Tinta
const COR_NOME = '#ece7dd'; // Osso
const LADO_LOGO = 300;
const TAMANHO_NOME = 52; // px
const ESPACO = 28; // entre a logo e o nome
const ENTRELETRAS = 0.14; // em, igual ao cabeçalho

// O texto é desenhado pelo Pango (dentro do sharp), que não lê WOFF/WOFF2.
// A Cinzel do Fontsource só vem em WOFF, então o arquivo é convertido para
// TTF na pasta temporária do sistema: o WOFF 1 é o mesmo TTF com as tabelas
// comprimidas em zlib. O arquivo tem nome fixo (é sobrescrito a cada execução)
// porque no Windows ele fica preso pelo sharp até o fim do processo e não dá
// para apagá-lo antes.
function woffParaTtf(woff) {
  const total = woff.readUInt16BE(12);
  const tabelas = [];
  for (let i = 0; i < total; i++) {
    const p = 44 + i * 20;
    tabelas.push({
      tag: woff.readUInt32BE(p),
      inicio: woff.readUInt32BE(p + 4),
      comprimido: woff.readUInt32BE(p + 8),
      tamanho: woff.readUInt32BE(p + 12),
      soma: woff.readUInt32BE(p + 16),
    });
  }
  let expoente = 0;
  while (1 << (expoente + 1) <= total) expoente++;
  const busca = (1 << expoente) * 16;

  const cabecalho = Buffer.alloc(12 + 16 * total);
  cabecalho.writeUInt32BE(woff.readUInt32BE(4), 0);
  cabecalho.writeUInt16BE(total, 4);
  cabecalho.writeUInt16BE(busca, 6);
  cabecalho.writeUInt16BE(expoente, 8);
  cabecalho.writeUInt16BE(total * 16 - busca, 10);

  const partes = [cabecalho];
  let posicao = cabecalho.length;
  tabelas.forEach((tabela, i) => {
    let dados = woff.subarray(tabela.inicio, tabela.inicio + tabela.comprimido);
    if (tabela.comprimido < tabela.tamanho) dados = inflateSync(dados);
    const r = 12 + i * 16;
    cabecalho.writeUInt32BE(tabela.tag, r);
    cabecalho.writeUInt32BE(tabela.soma, r + 4);
    cabecalho.writeUInt32BE(posicao, r + 8);
    cabecalho.writeUInt32BE(tabela.tamanho, r + 12);
    const enchimento = (4 - (dados.length % 4)) % 4;
    partes.push(dados, Buffer.alloc(enchimento));
    posicao += dados.length + enchimento;
  });
  return Buffer.concat(partes);
}

const fonte = path.join(tmpdir(), 'silviorealistic-cinzel-600.ttf');
const woff = await readFile(path.join(RAIZ, 'node_modules/@fontsource/cinzel/files/cinzel-latin-600-normal.woff'));
await writeFile(fonte, woffParaTtf(woff));

const logo = await sharp(path.join(RAIZ, 'src/assets/marca/logo.png'))
  .resize(LADO_LOGO, LADO_LOGO, { kernel: 'lanczos3' })
  .png()
  .toBuffer();

// Pango mede o espaçamento em 1/1024 de ponto (com dpi 72, ponto = pixel).
const entreletras = Math.round(TAMANHO_NOME * ENTRELETRAS * 1024);
const nome = await sharp({
  text: {
    text: `<span foreground="${COR_NOME}" letter_spacing="${entreletras}">SILVIO MUNIZ</span>`,
    font: `Cinzel SemiBold ${TAMANHO_NOME}`,
    fontfile: fonte,
    rgba: true,
    dpi: 72,
  },
})
  .png()
  .toBuffer({ resolveWithObject: true });

// O Pango põe o espaçamento também depois da última letra: descontar ao centralizar.
const larguraNome = nome.info.width - TAMANHO_NOME * ENTRELETRAS;
const alturaBloco = LADO_LOGO + ESPACO + nome.info.height;
const topo = Math.round((ALTURA - alturaBloco) / 2);

const saida = path.join(RAIZ, 'public', 'compartilhar.jpg');
await sharp({ create: { width: LARGURA, height: ALTURA, channels: 3, background: FUNDO } })
  .composite([
    { input: logo, left: Math.round((LARGURA - LADO_LOGO) / 2), top: topo },
    { input: nome.data, left: Math.round((LARGURA - larguraNome) / 2), top: topo + LADO_LOGO + ESPACO },
  ])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(saida);

console.log(`Imagem de compartilhamento gravada em ${path.relative(RAIZ, saida)} (${LARGURA}x${ALTURA}).`);
