# Silvio Realistic — Portfólio

> Guia de código e decisões do projeto. Lido automaticamente pelo Claude Code.
> Este repositório é **público** (GitHub Pages gratuito). Nunca colocar aqui segredos, dados pessoais ou fotos originais.

## O que é

Site de portfólio pessoal de **Silvio Muniz** (Instagram: `@silviorealistictattoo`), artista tatuador de arte realista, organizado em categorias de trabalhos (as categorias definitivas ainda serão definidas por ele). O site tem **três idiomas**: português brasileiro (principal), inglês (EUA) e espanhol (ver "Idiomas"). A documentação e o código são em **português brasileiro**.

## Comandos

Requer Node 20 (o da máquina de desenvolvimento). Sem Docker: o site é estático.

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Servidor local com recarga automática: http://localhost:4321/ |
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Serve o `dist/` (conferir o build antes de publicar) |
| `npm run imagens` | Processa `originals/` e grava em `src/assets/portfolio/` (marca d'água, sem EXIF) |
| `npm run logo` | Prepara a logo (fundo transparente e ícones do navegador) a partir de `originals/logo-insta.jpg` e refaz a imagem de compartilhamento; aceita outro arquivo: `npm run logo -- caminho.png` |
| `npm run compartilhar` | Gera `public/compartilhar.jpg` (prévia do link nas redes) a partir da logo já preparada |
| `npm run imagens:teste` | Gera imagens de teste. Com `-- --limpar` remove `teste-*.jpg` |

**Atenção:** rodar `npm run build` com o `npm run dev` ligado desatualiza o cache de dependências do servidor de desenvolvimento (no navegador, erro 504 "Outdated Optimize Dep" e o Ampliar das fotos para de abrir). Depois do build, reiniciar o `npm run dev` (apagar `node_modules/.vite` garante). Mudanças no `<style>` de um componente às vezes também só aparecem depois de reiniciar; antes disso, vale tocar no arquivo de novo (`touch src/components/X.astro`), que costuma bastar.

## Stack

- **Astro 5.x** (site estático, sem framework de UI), fixado na linha 5.18.x porque a máquina usa **Node 20** e o mantenedor não quer instalar nem trocar versões de Node. **Não atualizar para uma major nova do Astro** (a 7.x exige Node >= 22.23.4) sem decisão dele. No GitHub Actions usar também Node 20, igual ao local.
- **CSS puro** com variáveis (design tokens em `src/styles/global.css`), mais estilos escopados em cada componente `.astro`. **Sem React e sem Tailwind**, por decisão.
- JavaScript só onde é necessário: lightbox da galeria (**PhotoSwipe**, com zoom por pinça), as setas da faixa de fotos da home e o encaixe de textos (`src/lib/encaixar.ts`: nomes das categorias nos tiles e textos da faixa de patrocínio). O resto é HTML/CSS.
- Fontes **dentro do site** via Fontsource (Gloock nos títulos, Hanken Grotesk no texto, Cinzel no nome da marca), sem chamadas ao Google.
- O `npm install` mostra um aviso de engine do `undici@8` (dependência interna do Astro usada só pelo recurso experimental de fontes, que não usamos). É inofensivo no Node 20.
- Histórico e motivos das decisões: `memory/decisions.md`.

## Design

- **Mobile first**: o CSS base é o do celular e as telas maiores ampliam com `min-width` (48rem e 80rem). Alvos de toque com no mínimo 44 px. Respeitar `prefers-reduced-motion`.
- **Tema escuro** e neutro, porque o trabalho do Silvio é **realismo colorido, muito vivo, em fotos verticais** (braços e pernas): a moldura não pode competir com as fotos. O fundo é um preto **quente**, derivado dos tons da logo (a umbra escura do emblema `#342711` clareia até o ouro `#d8b442`): Tinta `#13110d` (fundo), Carvão `#1c1913`, Grafite `#352e20` (linhas), Osso `#ece7dd` (texto), Névoa `#aaa292` (texto secundário). O **Ouro `#dfc053`** marca as ações: botão principal (cheio em ouro), títulos de seção, foco, hover e seleção. O site continua predominantemente escuro.
- **Navegação**: cabeçalho fixo com a logo (grande no topo da página, encolhe ao rolar) e o **menu lateral** (`<dialog>` nativo, no componente `Cabecalho`) que lista todas as categorias de qualquer página. Não há botão de orçamento no cabeçalho: o pedido fica no corpo da página e no menu (só o botão "Pedir orçamento"; o item de link "Orçamento" saiu por repetir o botão). Os nomes das categorias no menu e em "Outras categorias" usam ~21 a 26 px (Gloock) e não mostram contador de fotos, então escala para muitas categorias sem exigir rolagem. A home mostra o trabalho logo na primeira tela: nome grande e fotos de destaque (faixa que se arrasta abaixo de 64rem, sem barra de rolagem e com setas para os lados que rolam uma foto por vez e se apagam nas pontas; mosaico no desktop), depois as categorias em tiles com foto. Os tiles mostram só o nome (sem contador de trabalhos, que seria impreciso), com respiro fixo dos dois lados (`--respiro`); se o nome não couber, um script reduz a fonte só daquele nome.
- **Abertura da home**: botões "Ver trabalhos", "Ver o Instagram" e "Pedir orçamento" (WhatsApp). No celular, empilhados na largura toda; a partir de 48rem, os dois primeiros lado a lado (colunas iguais) e "Pedir orçamento" embaixo, na largura dos dois. A seção "Peça o seu orçamento" tem só o botão de WhatsApp.
- **Carrossel da faixa do topo** (até 64rem; `src/lib/carrossel.ts`): a faixa anda sozinha para a esquerda e repete sem fim (as 6 fotos são copiadas uma vez no fim; uma volta leva ~35 s). Rola a própria faixa, então arrastar e as setas continuam valendo (as setas ficam sempre ativas). Para ao tocar em qualquer ponto da faixa (fotos, botões de canto, setas), com o "info" ou a foto ampliada abertos, com foco de teclado dentro dela, fora da tela e com a aba em segundo plano; volta 3 s depois da última interação e ao reaparecer na tela. As cópias são `aria-hidden` e fora do Tab, mas seus botões funcionam ao toque. Com "reduzir movimento", sem cópias nem movimento. No desktop, mosaico parado (cópias escondidas). **Na faixa a foto não é link**: tocar nela só pausa; o post abre pelo botão do Instagram (acessível ali, com `rotuloInstagram`).
- **Fotos com link** (galerias `trabalhos/[slug]`): clicar na foto abre o post no Instagram (nova aba). Cada foto tem botões de canto (componente `BotoesFoto`): Instagram (atalho visual para o mesmo link), Ampliar (abre o PhotoSwipe, com X para fechar; `src/lib/lightbox.ts`) e, só onde houver `info` no JSON da categoria, "i" (painel com título e resumo da obra na parte de baixo da foto; fecha pelo X ou Esc). O "i" foi aprovado e está **em todas as fotos das galerias e da faixa do topo da home** (título e resumo escritos a partir das legendas, só com fatos: sessões, horas, convenção, prêmio, cicatrizado, tema; sem nome de cliente nem @ de outras contas; resumo vazio mostra só o título). Foto sem link amplia ao clicar.
- **Galerias das categorias**: grade de células iguais no formato 9:16 (o dos reels; a foto inteira aparece no Ampliar): 2 fotos por linha no celular, 4 no tablet (a partir de 48rem) e 5 no desktop (a partir de 64rem). A última linha pode ficar incompleta e começa à esquerda (o mantenedor tirou a regra de "sem lacuna"). No desktop a grade tem a largura e o alinhamento do conteúdo (começa junto do título), com fotos de até ~227 x 404 px. Os tiles de "Trabalhos" na home continuam com colunas pelo número de categorias (`colunasPara`). A faixa do topo da home não muda (coluna do meio deslocada para baixo, de propósito).
- **Texto alternativo** das fotos: a descrição do que está na foto + categoria + autor (campo `descricoes`). Não aparece na tela nem ao passar o mouse (não usar `title` nas fotos); serve a leitores de tela e buscadores. Nunca usar nome de cliente.
- **Páginas de categoria**: sem o link de texto "Todos os trabalhos" acima do título; no lugar, um botão redondo com seta (←) na mesma linha do título, à direita, centralizado na altura da 1ª linha mesmo quando o título quebra; leva à seção "Trabalhos" da home no mesmo idioma (`#trabalhos`, `#work`, `#trabajos`). "Outras categorias": uma por linha, com o floreio ❧ em ouro como marcador e pouco espaço entre as linhas, no celular e no desktop.
- **Voltar ao topo**: botão redondo fixo no canto inferior direito (componente `VoltarAoTopo`, no layout `Base`), visível sempre que o topo da página não está todo à vista (qualquer rolagem), em todas as páginas e tamanhos. No fim da página ele sobe o quanto o rodapé aparece (variável `--subir`), para não cobrir a faixa de crédito.
- **Títulos de seção** ("Trabalhos", "Sobre", "Cursos e e-book", "Outras categorias") em ouro, no tamanho `--t-secao`.
- **Faixa "Patrocínio"** (componente `Patrocinio`, na home entre "Sobre" e "Cursos"): de propósito menor que uma seção (título em ouro no `--t-lg`, pouco respiro, fundo Carvão entre linhas). Mesma grade do "Sobre" a partir de 48rem (título à esquerda); logo ao lado do texto só a partir de 64rem (no tablet, empilhado). Faixa de patrocínio e não só da Intenze: o Silvio não é exclusivo, então cada marca é um arquivo e a faixa aceita várias. Logo oficial com as cores originais (não recolorir). Dois links: a prova do patrocínio e "Conheça a Intenze" (perfil da marca), lado a lado quando cabem e um embaixo do outro no celular. O papel ("Artista Pro Team") e cada link ficam numa linha só; se um texto (ou uma tradução) não couber, a fonte só dele diminui, como nos tiles (`src/lib/encaixar.ts`).
- Como as fotos são verticais, **não usar hero com foto horizontal em tela cheia** (corta a foto). Dois movimentos automáticos: a entrada do nome no hero e o carrossel da faixa de fotos no celular e no tablet (regra revista pelo mantenedor em 2026-11-29); nenhum com "reduzir movimento" ligado. Evitar rótulos em caixa-alta, numeração decorativa e setas nos botões.
- **Rodapé** em todas as páginas: só a faixa de crédito "Copyright © ano Silvio Muniz | Powered by Raccoon Digital", no formato usado nos outros projetos do mantenedor (uma linha, fonte fluida). A linha com o nome e o Instagram saiu por ser repetitiva (pedido do mantenedor).
- **Logo**: o arquivo recebido tem só 150 px, então não passa de ~80 px na tela (cabeçalho no topo da página; menu e ícones menores). **Não aparece no rodapé**. Pedir ao Silvio uma versão grande ou em vetor e rodar `npm run logo`.
- **Nome da marca** ("SILVIO MUNIZ" no cabeçalho e no menu) em Cinzel, letras romanas como a faixa da logo; títulos em Gloock; texto em Hanken Grotesk.
- Botões: cheio (Osso) com hover invertido, como o botão de WhatsApp de outros projetos do mantenedor. Classes globais `.botao` e `.botao--vazado`.

## Idiomas

- **Três idiomas, todas as páginas**: português na raiz (`/`), inglês em `/en/` e espanhol em `/es/`. As fotos são as mesmas (só o texto muda), então o site publicado quase não cresce. Espanhol neutro (latino-americano), tratando o visitante por "tú".
- **URLs traduzidas**: categorias em `/trabalhos/<slug>/`, `/en/work/<slug-en>/` e `/es/trabajos/<slug-es>/` (o slug traduzido vem do JSON); as âncoras da home também (`#trabalhos`/`#work`/`#trabajos`, `#sobre`/`#about`/`#acerca-de` etc., em `ancoras` no dicionário).
- **Onde ficam os textos**:
  - interface (botões, menu, rótulos acessíveis, foto ampliada, "Sobre", 404, mensagem do WhatsApp, descrição do site): `src/i18n/textos.ts`. O português define a forma; o TypeScript acusa se faltar um texto em inglês ou espanhol;
  - conteúdo: bloco `traducoes` (`en`, `es`) no próprio JSON de cada categoria, curso e patrocínio. Tradução que faltar usa o português, e o terminal do `npm run dev`/`npm run build` mostra um aviso `[tradução]`.
- **Ao adicionar uma foto**: escrever o texto alternativo (`descricoes`) e o "i" (`info`) também em `traducoes.en` e `traducoes.es` da categoria. Ao criar uma categoria: `slug`, `titulo` e `descricao` em cada idioma.
- **Código**: o idioma de cada página vem da URL (`idiomaDe(Astro.url)`, em `src/i18n/idiomas.ts`), sem passar por props. Links internos com `urlInicio(idioma, ancora)` e `urlDaCategoria(categoria, idioma)`, que usam o `url()`. Conteúdo traduzido pelos helpers de `src/i18n/conteudo.ts`. As rotas em `src/pages/` são arquivos curtos por idioma; o conteúdo das páginas fica em `src/components/paginas/` (`Inicio`, `Categoria`, `NaoEncontrada`).
- **Seletor de idioma** (componente `SeletorIdioma`, no cabeçalho, ao lado do menu): no celular (abaixo de 48rem), um botão com a sigla atual abre uma lista suspensa com PT EN ES (`<details>` nativo; fecha ao tocar fora ou com Esc); a partir de 48rem, as três siglas lado a lado. Leva à mesma página no outro idioma; o atual fica em ouro. Não se repete dentro do menu lateral. Cabe até em 320 px de largura. O `Base` gera `lang`, `canonical`, `hreflang` (com `x-default` no português) e `og:locale`.
- **Erro 404**: o GitHub Pages só serve o `404.html` da raiz (português). Um script nele leva endereços inexistentes em `/en/` e `/es/` para `/en/404/` e `/es/404/`.
- **WhatsApp**: a mensagem pronta sai no idioma do visitante. O atendimento oficial é em português; se for preciso avisar isso no site, decidir com o mantenedor.
- **Cursos**: os produtos e as páginas de venda na Hotmart são em português (o curso tem legendas em inglês e espanhol, o e-book não). Nas traduções, o campo `aviso` diz isso abaixo da descrição.

## Conteúdo

- **Categorias**: um arquivo `src/content/categorias/<slug>.json` com `titulo`, `descricao`, `ordem` e, opcionais:
  - `destaqueNaHome`: as fotos da categoria abastecem a faixa de abertura da home (hoje só Realismo colorido);
  - `capa`: arquivo da foto do tile da categoria, quando não deve ser a 1ª da galeria (ex.: Realismo colorido usa outra para não repetir o Coringa, que já está na faixa do topo);
  - `posts`: link do post no Instagram de cada foto (`"provisorio-01.jpg": "https://www.instagram.com/.../reel/CODIGO/"`);
  - `descricoes`: o que está em cada foto, para o texto alternativo;
  - `info`: título e resumo de uma foto para o botão "i" (em teste);
  - `instagramPadrao`: link para as fotos sem post próprio (hoje nenhuma usa);
  - `traducoes`: `en` e `es`, cada um com `slug`, `titulo`, `descricao`, `descricoes` e `info` (ver "Idiomas").
  O `<slug>` (nome do arquivo) vira a URL em português (`/trabalhos/<slug>/`) e o nome da pasta de fotos.
- **Catálogo local dos posts** (fora do git, porque as legendas citam clientes): `originals/instagram-posts.md`, uma linha por post com categoria, situação e se está no site; página de revisão com miniaturas em `originals/proposta-instagram.html`; dados brutos, capas e ferramentas em `originals/_posts-instagram/`. Numa nova coleta, comparar os códigos com o catálogo e ler só os posts novos.
- **Lista de links do perfil**: o comando de console que coleta os links de todos os posts (rodado pelo mantenedor no Chrome logado) está em `scripts/coletar-links-instagram.js`, com o passo a passo no cabeçalho. Duas etapas: colar o arquivo no console (rola o perfil e guarda a lista em `window.linksInstagram`) e depois digitar `copy(linksInstagram)`. Para outros projetos, há uma cópia comentada em `dev-ops/_shared/instagram-coletar-links-perfil.md` (fora deste repositório); se mudar o comando, atualizar as duas.
- **Adicionar foto a partir de um link de post** (fluxo combinado com o mantenedor). Tirar do link os parâmetros de rastreamento (tudo depois do `?`). Classificar pela legenda e pela capa (o mantenedor pode sugerir a categoria; a legenda manda: o primeiro "acho que realismo" era um fechamento de braço). a página do post abre sem login e traz a capa em alta (de 720 a ~2268 px) e a legenda. Baixar a capa para `originals/_posts-instagram/<codigo>.jpg`, copiar (recortada, se tiver faixa ou texto por cima) para `originals/<categoria>/provisorio-NN.jpg`, rodar `npm run imagens -- <categoria>` e registrar o link em `posts`.
- **Fotos**: `src/assets/portfolio/<slug>/*.jpg`. Basta colocar o arquivo na pasta que ele aparece na galeria (ordem alfabética). A capa do tile é a foto de `capa` ou, sem ela, a primeira; a home mostra até 6 fotos de destaque, das categorias com `destaqueNaHome` (uma de cada por rodada).
- **Dados gerais** (nome, Instagram, WhatsApp, `noindex`): `src/data/site.ts`. A descrição do site e a mensagem do WhatsApp mudam com o idioma e ficam em `src/i18n/textos.ts`.
- **Categorias atuais** (provisórias; o Silvio define as definitivas), na ordem: Realismo colorido, Realismo preto e branco, Fechamentos, Cover up, Pet e Outros trabalhos (anime, restaurações e outros estilos juntos, por terem poucas fotos). A divisão segue as palavras do próprio Silvio numa legenda ("Realismo preto e branco, Realismo colorido, Cobertura, Pet"). Telas pintadas ficaram de fora (não são tatuagem).
- As imagens de teste (`teste-*.jpg`, geradas por `npm run imagens:teste`) foram removidas do repositório; o script continua disponível. Elas somem sozinhas de uma categoria que tenha fotos reais.
- As fotos `provisorio-*.jpg` são **placeholders** tirados do perfil público do Instagram, até o Silvio mandar os originais. **Substituir pelas fotos reais** (e apagar estas, inclusive em `originals/`) assim que chegarem.
  - Todas vêm de posts do perfil, cada uma com o link do seu post (70 fotos em 2026-11-29). São montadas pelo `originals/_posts-instagram/ferramentas/montar-site.mjs` a partir do catálogo local (capa do post em alta; nos 3 cover ups com "COBERTURA" escrito na capa, um quadro do vídeo; nos 3 reels "PRO TEAM", recorte acima da faixa do patrocinador). Depois: `npm run imagens -- <categorias> --forcar`. A ferramenta reescreve o JSON da categoria, mas mantém o bloco `traducoes`, ligando os textos de cada foto ao link do post (a numeração pode mudar); post novo fica sem tradução até alguém escrever.
- **Patrocínios**: `src/content/patrocinios/*.json` (`nome`, que vira o texto alternativo do logo, `papel`, `descricao`, `logo`, `link`, `rotuloLink`, `linkMarca` e `rotuloLinkMarca` (opcionais: o "Conheça a ..."), `ordem` e `traducoes` com `papel`, `descricao`, `rotuloLink` e `rotuloLinkMarca`), com os logos em `src/assets/patrocinio/`. Hoje só a Intenze Tattoo Ink: o Silvio é artista Pro Team, confirmado pela própria marca num post da `@intenzebrazil` (07/07/2025, em coautoria com ele), que é o link da faixa; o "Conheça a Intenze" leva ao Instagram oficial da marca (`@intenzetattooink`, a conta dos EUA). O Silvio tem autorização para usar o logo; a versão branca veio do site oficial (intenzetattooink.com), com o original em `originals/patrocinio/`.
- **Cursos**: `src/content/cursos/*.json` (`tipo`, `titulo`, `descricao`, `link`, `capa`, `ordem` e `traducoes` com `tipo`, `titulo`, `descricao` e `aviso`), com as capas em `src/assets/cursos/`. Títulos e descrições foram extraídos das páginas dos produtos na Hotmart (pontuação dos títulos ajustada) e os links são os da bio do Instagram, que levam à Hotmart. Aparecem na seção "Cursos e e-book" da home e no menu.

## Regras de imagens (obrigatórias)

O repositório é público e o risco real é cópia indevida das fotos. Portanto:

1. **Originais em alta resolução ficam só em `originals/`**, ignorada pelo git. Nunca commitar. As fotos vêm do próprio Silvio. Não raspar o Instagram em massa; as únicas exceções são as imagens provisórias descritas em "Conteúdo" (capas de posts e stories do perfil do Silvio, uma a uma, sem login), autorizadas pelo mantenedor.
2. O fluxo é `originals/<categoria>/foto.jpg` → `npm run imagens` → `src/assets/portfolio/<categoria>/foto.jpg`. O script **remove todos os metadados** (inclusive GPS, validado em teste), aplica a rotação do EXIF, reduz para no máximo 1600 px e aplica **marca d'água** discreta (`@silviorealistictattoo`, mudável por `MARCA_DAGUA`). Aceita jpg, jpeg, png e webp.
3. Só `src/assets/` é versionado. O Astro ainda converte para WebP no build.
4. Sem licença open source no repositório (todos os direitos reservados por padrão).
5. Volume estimado: algumas centenas de fotos. Manter o site publicado abaixo do limite de ~1 GB do GitHub Pages.

## Contato

- Apenas **botões de WhatsApp** (link `wa.me`, não flutuante) e **link do Instagram**. Sem formulário e sem backend.
- O número de WhatsApp fica em `src/data/site.ts`: +55 21 98155-7164, informado pelo mantenedor em 2026-11-29 (é o mesmo das legendas dos posts do Silvio). Os botões abrem o WhatsApp com a mensagem pronta no idioma da página.

## Hospedagem e deploy

- **GitHub Pages**, com deploy por GitHub Actions (`.github/workflows/deploy.yml`) a cada push na `main`.
- **Publicar só com aprovação (regra obrigatória)**: como o push na `main` vai direto para produção, o Claude **não faz commit nem push sem o "pode publicar" explícito do mantenedor**, a cada rodada de alterações (uma aprovação não vale para a próxima). Fluxo: alterar os arquivos → deixar o `npm run dev` rodando e passar o link local (http://localhost:4321/) → o mantenedor confere → ajustes, se houver → após a aprovação, `npm run build` para garantir que o build passa, depois commit e push. Para conferir o resultado final igual ao de produção: `npm run build` + `npm run preview`.
- Domínio: **`silviorealistictattoo.com.br`** (decisão do mantenedor em 2026-12-01), registrado na Hostinger em nome do Silvio, com o DNS gerenciado no painel da Hostinger: 4 registros A no `@` para os IPs do GitHub Pages e `www` em CNAME para `ronsjr.github.io` (o GitHub redireciona o `www` para o domínio sem `www`). O domínio fica em `site` no `astro.config.mjs` (sem `base`), em `public/CNAME` e nas configurações do Pages no GitHub. O endereço antigo (`https://ronsjr.github.io/silviorealistic/`) redireciona para o domínio.
- Todos os links internos devem usar o helper `url()` de `src/lib/url.ts` (continua valendo se o site voltar a um subcaminho).
- O domínio vence em 2028-03-01 e a renovação automática da Hostinger estava desligada em 2026-12-01.
- **Lançado em 2026-12-01**, com aprovação do Silvio: `noindex` desligado (flag em `src/data/site.ts`; `true` volta a bloquear os buscadores em todas as páginas). As páginas de erro têm `noindex` sempre.
- **Buscadores**: `/sitemap.xml` (home e categorias nos três idiomas, cada uma com as versões nos outros idiomas) e `/robots.txt` (libera tudo e aponta o sitemap) são gerados no build por `src/pages/sitemap.xml.ts` e `src/pages/robots.txt.ts`; página ou categoria nova entra sozinha.
- **Prévia ao compartilhar o link** (WhatsApp, Instagram, Facebook): `public/compartilhar.jpg`, 1200 x 630, com a logo e o nome em Cinzel sobre o fundo Tinta, conteúdo centralizado para caber no recorte quadrado do WhatsApp. Gerada por `npm run compartilhar` (o `npm run logo` também gera); as tags `og:image` e `og:url` ficam no `Base`. As redes guardam a prévia em cache, então uma imagem nova pode demorar a aparecer.
- **Google Search Console**: o DNS do domínio tem um TXT `google-site-verification` de uma conta Google que não é a do mantenedor (anterior ao site). Não apagar (a conta dona perderia a verificação). Para usar o Search Console, verificar o domínio com a conta própria (outro TXT, que convive com esse) e enviar o `sitemap.xml`.
- Plano B se o GitHub Pages não servir: **Cloudflare Pages** (aceita repositório privado).

## CMS

**Não haverá CMS** (decisão do mantenedor, 2026-11-29). O conteúdo continua sendo atualizado por arquivos: categorias, cursos e patrocínios em JSON (com as traduções dentro) e fotos por pasta.

## Estrutura de pastas

```
silviorealistic/
├── CLAUDE.md
├── memory/                  decisões e contexto (versionado, só conteúdo técnico)
├── originals/               fotos originais, LOCAL, ignorada pelo git
├── scripts/                 processar-imagens.mjs, gerar-imagens-teste.mjs, preparar-logo.mjs, gerar-imagem-compartilhar.mjs, coletar-links-instagram.js (console do Chrome)
├── public/                  favicon.png, apple-touch-icon.png, compartilhar.jpg (prévia nas redes), CNAME (domínio)
└── src/
    ├── assets/marca/logo.png           logo do estúdio (fundo transparente)
    ├── assets/cursos/                  capas dos cursos (extraídas da Hotmart)
    ├── assets/patrocinio/              logos oficiais dos patrocinadores
    ├── assets/portfolio/<categoria>/   fotos publicáveis
    ├── components/          Cabecalho, SeletorIdioma, Rodape, Orcamento, Cursos, Patrocinio, BotaoWhatsapp, BotoesFoto, VoltarAoTopo, Icone
    ├── components/paginas/  Inicio, Categoria, NaoEncontrada (o conteúdo das páginas, nos três idiomas)
    ├── content/categorias/  uma categoria por JSON (com "traducoes")
    ├── content/cursos/      um curso ou e-book por JSON (com "traducoes")
    ├── content/patrocinios/ um patrocinador por JSON (com "traducoes")
    ├── data/site.ts         nome, Instagram, WhatsApp, noindex
    ├── i18n/                idiomas.ts (idiomas e URLs), textos.ts (textos da interface), conteudo.ts (conteúdo traduzido)
    ├── layouts/Base.astro
    ├── lib/                 url.ts, portfolio.ts, lightbox.ts, carrossel.ts, encaixar.ts
    ├── pages/               rotas curtas: index, trabalhos/[slug], 404; en/ (index, work/[slug], 404); es/ (index, trabajos/[slug], 404); sitemap.xml.ts, robots.txt.ts
    └── styles/global.css    tokens e estilos base
```

## Regras gerais

- Todo contexto persistente deste projeto vai em `memory/` dentro do repositório, não no sistema interno do Claude Code.
- Repositório público: não escrever nomes pessoais, e-mails, telefones nem detalhes de outros projetos do mantenedor em arquivos versionados.
- Commits usam o e-mail noreply do GitHub, já configurado no git.
- O Claude usa sempre a forma masculina ao se referir a si mesmo em português.
