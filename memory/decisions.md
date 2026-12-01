# Decisões do projeto

Registro das decisões e do motivo. Conteúdo estritamente técnico (o repositório é público).

## 2026-11-24 — Início do projeto

| Tema | Decisão | Motivo |
|---|---|---|
| Framework | **Astro** | Muitas imagens (otimização automática), categorias ainda indefinidas (uma página de categoria gera todas), quase nenhum JS no cliente. |
| Node e versão do Astro | **Node 20.19.6 (o da máquina) e Astro 5.18.x** | O mantenedor não quer mexer em versões de Node nem ter várias no computador (risco de quebrar outros projetos). O Astro 7.x exige Node >= 22.23.4. Não subir de major sem nova decisão. |
| Estilo | **CSS puro** com variáveis | Visual autoral de portfólio de arte pede controle total. Sem React e sem Tailwind. |
| Hospedagem | **GitHub Pages** | Grátis, HTTPS e domínio próprio. Testar primeiro; se ruim, migrar para Cloudflare Pages. |
| Repositório | **Público**, conta `ronsjr` | GitHub Pages gratuito exige repositório público. |
| Proteção das fotos | Originais fora do git; versões reduzidas, com marca d'água e sem EXIF no repo | Mitigar cópia indevida e vazamento de GPS. Script validado com foto de teste contendo EXIF, GPS e orientação. |
| Origem das fotos | Originais enviados pelo próprio Silvio. **Não** raspar o Instagram | O perfil público só entrega capas de reels (360 px) e o restante exige login; automatizar a coleta viola os termos do Instagram e a qualidade (máx. ~1080 px, comprimida, sem EXIF) fica abaixo do necessário. |
| Docker | **Não usar** | Site estático sem serviços; Node direto é mais simples e mais rápido no Windows. |
| Layout | **Mobile first**, responsivo para telas maiores | Tráfego principal vem do Instagram, no celular. |
| Tema | **Escuro** | Identidade visual definida pelo mantenedor. |
| Contato | Botões de WhatsApp (não flutuantes, cheio com hover invertido) e link do Instagram | Sem formulário nem backend. |
| Volume | Algumas centenas de fotos, sem passar disso | Cabe no limite do GitHub Pages. |
| CMS | Adiar; avaliar Pages CMS ou Sveltia CMS | Conteúdo já fica em arquivos. Um CMS que envie fotos direto ao repo pularia marca d'água e remoção de EXIF. |
| Domínio | **Será registrado um domínio novo, depois.** O `silviorealistictattoo.com.br` (estacionado na Hostinger) **não será usado** (revisto em 2026-12-01: ver "Domínio" abaixo) | Usar `site` + `base` agora; ao registrar o novo, apontar o DNS para o GitHub Pages. |

## 2026-11-24 — Direção visual e implementação

| Tema | Decisão | Motivo |
|---|---|---|
| Paleta (revisada 2x) | Tinta `#13110d`, Carvão `#1c1913`, Grafite `#352e20`, Osso `#ece7dd`, Névoa `#aaa292`, **Ouro `#dfc053`** | 1ª revisão: saiu o azul-tinta (suposição de preto e cinza que as fotos desmentem). 2ª, pedida pelo mantenedor: aproveitar as cores da logo mantendo o site predominantemente escuro. O fundo ganhou calor (da umbra `#342711` do emblema) e o ouro passou a marcar as ações: botão principal, títulos de seção, foco e hover. |
| Tipografia | **Gloock** (títulos) + **Hanken Grotesk** (texto), hospedadas no próprio site (Fontsource) | Serifa de contraste forte lembra chiaroscuro; sem chamada ao Google (desempenho e privacidade). |
| Navegação (revisada) | Cabeçalho fixo + **menu lateral** (hambúrguer, `<dialog>` nativo) com todas as categorias | Feedback do mantenedor: a navegação era confusa e rolar para achar categorias não escala. O menu dá acesso a qualquer categoria de qualquer página. |
| Home (revisada) | Nome + fotos de destaque no topo (faixa arrastável no celular, mosaico no desktop) e categorias em **tiles com foto** | O índice em linhas de texto gigante ficava longo com muitas categorias e não mostrava imagens. Fotos verticais não cabem em hero horizontal de tela cheia. |
| Rodapé | Faixa "Copyright © ano Silvio Muniz \| Powered by Raccoon Digital" em todas as páginas | Pedido do mantenedor, no mesmo formato dos outros projetos. |
| Logo | Emblema dourado do estúdio, fundo preto removido por script (`npm run logo`). Grande no cabeçalho (80 px, encolhe para 44 px ao rolar), pequeno no menu e como ícone. **Sem logo no rodapé** (pedido do mantenedor) | Arquivo recebido tem só 150 px: não passa de ~80 px. Pedir versão grande ou vetor. |
| Cabeçalho | Sem botão "Orçamento" | Pedido do mantenedor: duplicava o botão do corpo da página e o item do menu. |
| Tipografia do nome | Cinzel (letras romanas, caixa-alta com espaçamento) só no nome "SILVIO MUNIZ" | Ecoa a faixa da logo; títulos continuam em Gloock e o texto em Hanken Grotesk. |
| Seção de cursos | "Cursos e e-book" na home (`src/content/cursos/`): curso "Tons de cinza" e e-book "Tattoo 5D", com capas, títulos e descrições extraídos da Hotmart e links mantidos | Pedido do mantenedor. Capas tratadas (1200 px, sem EXIF). Textos de marketing e depoimento da página original ficaram de fora. |
| Histórico do git | Reescrito em 2026-11-24 para remover nome pessoal e referências a outro projeto dos primeiros commits | Repositório público; autorizado pelo mantenedor. O nome do autor dos commits (da configuração do git) não foi alterado. |
| Capas provisórias | 9 capas de reels do perfil público do Instagram (`provisorio-*.jpg`), **publicadas** com a autorização do mantenedor em 2026-11-24 | Placeholders até o Silvio mandar os originais (360 px, distribuídas de forma arbitrária entre as categorias provisórias). Excluídas as 2 com a faixa "PRO TEAM". Substituir assim que chegarem as fotos reais. As imagens de teste geradas foram removidas. |
| Galeria | Mosaico em colunas (2, 3 e 4) + **PhotoSwipe** | Mantém a proporção original das fotos; zoom por pinça é importante para ver detalhe de realismo. |
| Conteúdo | Categorias em JSON (content collection) e fotos por pasta | Adicionar categoria ou foto não exige mexer em código; facilita um CMS depois. |
| Em construção | `noindex` ligado e WhatsApp sem número real | Evitar indexação do site provisório e mensagens para número errado. |
| Imagens de teste | Geradas localmente (`teste-*.jpg`) | Desenvolver o layout sem usar fotos de terceiros. Remover quando entrarem as reais. |
| Deploy | GitHub Actions com `withastro/action` em Node 20 | A ação usa Node 24 por padrão; fixado em 20 para igualar o ambiente local. |

## 2026-11-29 — Fluxo de publicação

| Tema | Decisão | Motivo |
|---|---|---|
| Aprovação antes de publicar | Alterações ficam locais (servidor `npm run dev`) até o mantenedor aprovar; só então commit e push na `main` | Pedido do mantenedor: o push na `main` publica direto no GitHub Pages, e ele quer ver o resultado antes. Mantido o deploy automático no push (sem mudar o workflow), porque o controle passa a ser o momento do push. |
| Fotos por categoria | Cover up e Fechamentos com as capas dos stories dos destaques "COBERTURA" (27 stories) e "Fechamentos" (10) do Instagram; 15 selecionadas e recortadas. As 9 capas de reels foram todas para Realismo | Pedido do mantenedor. Sem login o Instagram entrega os dados do destaque (capa e vídeo de cada story, até 720x1280; usadas só as capas) mas **não** o link do post original dos stories compartilhados, então a classificação veio do destaque em que cada story está. O segundo destaque já pediu login na tela, mas os dados vieram na carga da página. Continua provisório: substituir pelos originais do Silvio. |
| Botões no celular | Abaixo de 48rem, os botões da abertura, dos cursos e do orçamento ocupam a largura do conteúdo (`.acoes` vira grid); a partir de 48rem voltam ao tamanho natural | Pedido do mantenedor. Alvo de toque maior e alinhamento limpo no celular. |
| Frase do orçamento | A partir de 48rem o parágrafo não tem o limite global de 62ch | Pedido do mantenedor: a frase quebrava de linha mesmo com espaço sobrando no desktop. |
| Faixa de fotos da home | Só categorias com `destaqueNaHome` (hoje Realismo) e setas sobre a faixa abaixo de 64rem: botões redondos translúcidos (tinta 70%, contorno osso, hover ouro só com mouse), rolam uma foto por vez até a posição de encaixe, e a seta da ponta fica apagada (`aria-disabled`, para não perder o foco). Sem barra de rolagem | Pedido do mantenedor: as fotos de realismo colorido têm mais apelo, e o visitante não percebia que a faixa rola. Setas sobre as fotos (e não abaixo) porque abaixo da faixa ficariam fora da primeira tela do celular. |

| Link de cada foto para o Instagram | Links por foto em `posts` (JSON da categoria) e `instagramPadrao` como reserva. Clicar na foto abre o post; botões de canto Instagram e Ampliar (PhotoSwipe aberto por `dataSource` + `loadAndOpen`, animando a partir da miniatura do `<li>`) | Pedido do mantenedor. Dados no JSON da categoria (e não no nome do arquivo) porque o script de imagens converte o nome para minúsculas e o código do post diferencia maiúsculas. Na faixa da home as fotos continuam levando à página da categoria. |
| Realismo com links | As 9 fotos de Realismo trocadas pelas capas em alta das páginas dos posts (720 a 2268 px, antes 360 px), todas com link. Saiu a do carro (post fora dos 12 visíveis sem login) e a da luva azul (mesma tatuagem de um reel "PRO TEAM", que tem foto mais limpa). Entraram os dois "PRO TEAM", recortados acima da faixa do patrocinador | Pedido do mantenedor: trocar fotos sem link por outras com link, sem depender dele. |
| Cover up e Fechamentos | Mantidas as fotos dos destaques, linkando para o próprio destaque (`instagramPadrao`) | Sem login o perfil mostra só os 12 posts mais recentes (a API pública responde 404, "mostrar mais" e a aba de reels não carregam além disso, e a busca na web não indexa os posts). Nenhum dos 12 é cover up ou fechamento (conferido pelas legendas). Substituir quando o mantenedor mandar a lista completa de links (extraída no Chrome logado dele). |
| Tiles das categorias | Sem contador de trabalhos; respiro fixo (`--respiro`, 0,9rem e 1,25rem) e o nome reduz a fonte só quando não cabe (script com `ResizeObserver`; coluna `minmax(0, 1fr)` para o excesso ser medido no próprio nome) | Pedido do mantenedor: o contador ficava impreciso (há muito mais trabalhos) e "Fechamentos" cortava o "s" em alguns celulares. Conferido de 320 a 1440 px. |
| Títulos de seção | Token `--t-secao` (26 px no celular a 36 px no desktop; antes 20 a 24 px) | Pedido do mantenedor: mais destaque. |
| Rodapé | Só a faixa de crédito | Pedido do mantenedor: a linha com nome e Instagram ficava repetitiva. |
| Botões da abertura | "Ver o Instagram" saiu da seção de orçamento e foi para a abertura da home, abaixo de "Ver trabalhos" (celular) ou ao lado dele (a partir de 48rem), com "Pedir orçamento" embaixo, na largura dos dois | Pedido do mantenedor ("passe o botão"). A seção de orçamento, que aparece também nas páginas de categoria, ficou só com o WhatsApp; lá as fotos já levam ao Instagram. |
| Faixa da home com botões de canto | As fotos da faixa ganharam os mesmos botões da galeria e o clique leva ao post (antes levava à página da categoria). Botões em componente (`BotoesFoto`) e lightbox em função compartilhada (`src/lib/lightbox.ts`) | Pedido do mantenedor. Um único código para galeria e home. |
| Número de WhatsApp | `5521981557164`, informado pelo mantenedor em 2026-11-29 | Era a pendência que impedia número real no código. O número já é público nas legendas dos posts do Silvio. |
| Fotos a partir de links | Link recebido: tirar os parâmetros de rastreamento (`utm_source`, `evlk`), abrir a página do post sem login, conferir o dono e a legenda, ver a capa para escolher a categoria e seguir o fluxo do CLAUDE.md. Primeiro caso: `DXrPOX8tg4i` (retrato de pet, Realismo) | Pedido do mantenedor. O `evlk` identifica quem compartilhou o link; não vai para o site. |
| Comando de coleta de links | Guardado em `dev-ops/_shared/instagram-coletar-links-perfil.md` (pasta do ecossistema, fora do repositório) e referenciado no CLAUDE.md. A 1ª versão falhou com "copy is not defined" (o `copy()` do console não existe dentro de função assíncrona); a atual guarda a lista em `window.linksInstagram` e a cópia é um 2º comando. Rolagem por `scrollIntoView` no último post (funciona também no modo celular do DevTools) | Pedido do mantenedor: será usado de novo e em outros projetos. |
| Segundo link recebido | `DEkRPVtxX5g` foi enviado como "acho que realismo", mas a legenda diz "FECHAMENTO DE BRAÇO": entrou em Fechamentos, como 1ª foto (capa). É o braço com o carro em chamas que tinha saído de Realismo por falta de link | A legenda do post define a categoria. |

### Links dos posts (Realismo)

Fotos casadas com os posts por imagem (dHash, distância 0) e pela capa em alta da página de cada post, em 2026-11-29. Os links ficam em `src/content/categorias/realismo.json`. O reel `DEtW32WRvNr` (mesma tatuagem da `provisorio-03`) e o `DgNcatxtDYi` (mesma tatuagem da `provisorio-04`) ficaram de fora por repetirem trabalhos.

## 2026-11-29 — Categorias a partir do Instagram

| Tema | Decisão | Motivo |
|---|---|---|
| Coleta | 99 posts do Silvio lidos sem login a partir da lista de links coletada pelo mantenedor (comando em `scripts/coletar-links-instagram.js`). Catálogo local em `originals/instagram-posts.md` (fora do git: as legendas citam clientes) | Ter todas as fotos com link para o post e material (legendas, títulos) para outros usos. |
| Categorias | Realismo colorido (32), Realismo preto e branco (18), Fechamentos (6), Cover up (6), Pet (4) e Outros trabalhos (4: anime, restauração e outros estilos). Sem "reserva": todo trabalho terminado e sem repetição entra. Telas pintadas fora | Decisão do mantenedor, seguindo a divisão que o próprio Silvio usa numa legenda. Categorias pequenas juntas para não ter tiles com 1 foto. |
| Capas dos tiles | Campo `capa` no JSON: Realismo colorido usa a 14ª foto (a 1ª, o Coringa, já está na faixa do topo), Pet a 5ª, Outros trabalhos o Naruto | Pedido do mantenedor: não repetir a foto da faixa no tile. |
| Grade das galerias | Células iguais 9:16 e colunas pelo número de fotos (`colunasPara`), também nos tiles da home | Pedido do mantenedor: a última linha de cada grade sempre completa. Antes era um mosaico em colunas (alturas diferentes). A faixa do topo da home não mudou. |
| Cover up com texto na capa | Quadro do próprio vídeo (1080x1920), capturado no navegador com canvas (o vídeo do reel é servido por MSE/blob e não bloqueia o canvas) | A capa tinha "COBERTURA" escrito no meio, incompatível com o design. |
| Texto alternativo | Descrição da foto + categoria + autor | Confirmado que não aparece na tela nem ao passar o mouse (só o `title` aparece); ajuda buscadores e leitores de tela. |
| Botão "info" | Em teste numa única foto (1ª de Fechamentos): painel com título e resumo na parte de baixo da foto, aberto pelo "i" | O mantenedor quer ver antes de decidir. Sem rótulo permanente sobre as fotos. |
| Menu lateral | Saiu o item "Orçamento" | Repetia o botão "Pedir orçamento" do próprio menu. |
| Grades ímpares | Saíram a "Reprodução de obra na mão" (preto e branco, 640 px) e o "Blake" (Pet, tatuagem pequena) | Aprovado pelo mantenedor, para a última linha fechar (18 e 4 fotos). |
| Botão "info" aprovado | Visual aprovado (painel com título e resumo, aberto pelo "i"). Por enquanto só na 1ª foto de Fechamentos | Estender às demais exige título e resumo de cada foto. |
| Nomes no menu e em "Outras categorias" | De `--t-xl` (até 44 px) para ~21 a 26 px; menu sem contador de fotos | Pedido do mantenedor: com nomes longos ("Realismo preto e branco") ficou grande demais. O contador saiu pelo mesmo motivo dos tiles (impreciso). |
| Altura das fotos no desktop | A partir de 64rem, cada célula tem no máximo 15rem de largura (9:16 mantido, ~427 px de altura) e a grade fica centralizada | Pedido do mantenedor: com a largura livre as fotos chegavam a 600 a 800 px de altura. |
| Ícone do botão "info" | "i" maior (19 px) e mais grosso (traço 3), no mesmo círculo de 32 px | Pedido do mantenedor: estava pouco visível. |
| "Info" em todas as fotos | Título e resumo das 70 fotos das galerias (campo `info`, gerado pelo montador a partir de `INFO` em `classificacao.mjs`, local). Só fatos da legenda; sem nome de cliente nem @ de terceiros | Aprovado pelo mantenedor depois do teste numa foto. |
| Topo das páginas de categoria | Saiu o link "Todos os trabalhos"; entrou um botão redondo com seta (←) à direita do título, alinhado à 1ª linha | Pedido do mantenedor: ganhar a linha inteira. Alinhamento pela 1ª linha calculado com `1.05em` (line-height do h1) no próprio contêiner, que tem o tamanho de fonte do título. |
| Voltar ao topo | Botão fixo no canto inferior direito, visível depois de ~1 tela de rolagem | Pedido do mantenedor (padrão de sites no celular). Mantido também no desktop, onde as galerias são longas. |
| "Outras categorias" no celular | Uma por linha, marcador ❧ (floreio tipográfico, remete a arabesco) em ouro, linhas de ~43 px | Pedido do mantenedor. O ❧ vem de fonte de símbolos do sistema; se o visual variar entre aparelhos, trocar por SVG. |
| Fotos por linha (revisão) | Sem a regra de "última linha completa": 2 por linha no celular, 4 no tablet e 5 no desktop, alinhadas à esquerda com o conteúdo. Substitui as colunas por quantidade (`colunasPara` ficou só para os tiles da home) e o limite de 15rem centralizado | Pedido do mantenedor, depois de ver as fotos menores no desktop: cabem mais por linha. Tablet com 4 foi sugestão aceita. |
| Voltar ao topo (revisão) | Visível a qualquer rolagem (antes, depois de ~1 tela) | Pedido do mantenedor: disponível sempre que o topo não está todo à vista. |
| "Outras categorias" no desktop | Igual ao celular: uma por linha, com o floreio ❧ | Pedido do mantenedor. |
| Ordem do Pet | "Flor e Zezinho" em 1º na galeria (e capa) | Pedido do mantenedor. |
| "Info" na faixa do topo da home | As 6 fotos da faixa também têm o "i" (mesmos textos da galeria de Realismo colorido) | Pedido do mantenedor. |
| Lista de cursos | Sem a linha depois do último curso | Pedido do mantenedor: sobrava, não há item depois. O divisor de seção antes de "Peça o seu orçamento" continua. |
| Voltar ao topo no fim da página | Sobe a altura do rodapé visível, ficando logo acima da faixa de crédito | Pedido do mantenedor: o rodapé precisa ficar visível. |
| Carrossel na faixa do topo | Celular e tablet (até 64rem): a faixa anda sozinha (~35 s por volta) e repete sem fim, rolando a própria faixa (arrastar e setas continuam). Pausa ao tocar, com "info"/foto ampliada abertos, fora da tela e em segundo plano; volta 3 s depois. Setas mantidas e sempre ativas. "Reduzir movimento": parada. Desktop: mosaico parado | Pedido do mantenedor. Mudou a regra de design de "um único movimento automático" (aprovado). Rolagem da própria faixa (e não animação CSS) para manter arraste e setas; posição fracionária guardada em variável porque o navegador arredonda o scrollLeft. Eventos de toque além dos de ponteiro, porque o navegador cancela o ponteiro quando o toque vira arraste. |
| Foto da faixa sem link | Na faixa do topo, tocar na foto só pausa; o Instagram abre pelo botão de canto (acessível, com rótulo). Nas galerias, a foto continua levando ao post | Pedido do mantenedor: com a faixa em movimento, tocar na foto por acidente não pode tirar o visitante do site. |
| Menu lateral sem o título "Trabalhos" | A lista de categorias aparece direto, sem o título dourado acima (o rótulo "Trabalhos" fica só para leitores de tela). Demais itens e botões mantidos | Pedido do mantenedor. |
| Barra do Astro | Mantida no dev (só aparece no `npm run dev`, não vai para produção) | O mantenedor quer aprender a usar. |

## 2026-11-29 — Faixa de patrocínio

| Tema | Decisão | Motivo |
|---|---|---|
| Formato | Faixa pequena na home, entre "Sobre" e "Cursos" (não uma seção inteira): título "Patrocínio" em `--t-lg`, logo, papel ("Artista Pro Team"), uma frase e um link | Pedido do mantenedor: seção menor. Depois do "Sobre" porque completa a apresentação sem atrasar as fotos. |
| Patrocínio, não "Intenze" | Coleção `patrocinios` (um JSON por marca); a faixa aceita várias e some sem nenhuma | O Silvio está aberto a outros patrocínios (não é exclusivo). Hoje só a Intenze. |
| Prova do Pro Team | Link para o post da `@intenzebrazil` de 07/07/2025 ("Tattoos feitas pelos nossos artistas Pro Team"), em coautoria com o Silvio | Confirmação vinda da própria marca. Nos posts do Silvio, 76 de 99 legendas citam a Intenze (2021 a 2026), com "patrocínio" e #intenzeproteam. Na internet não há página pública do programa nem lista de artistas. |
| Logo | Versão branca oficial do rodapé de intenzetattooink.com (403 x 92 px depois de cortar a margem transparente), cores originais mantidas | O Silvio tem autorização da marca. O site oficial foi achado pelo Linktree da conta `@intenzetattooink` (o domínio intenzeink.com está à venda). Não recolorir: marcas costumam vetar logo alterado. |
| Outras marcas das legendas | Cheyenne (máquina), Kwadron (agulhas), Tropical Derme e Rattori ficam de fora | Só a Intenze aparece como patrocínio nas legendas; outras só com confirmação do Silvio. |
| "Conheça a Intenze" (2026-12-01) | Segundo link na faixa, para o Instagram oficial da marca (`@intenzetattooink`, Intenze USA), sem os parâmetros de rastreamento do link recebido. Campos opcionais `linkMarca` e `rotuloLinkMarca` (traduzido: "Discover Intenze", "Conoce Intenze"). Fica depois do link da prova; os dois lado a lado quando cabem | Pedido do mantenedor, que indicou a conta. O link da `@intenzebrazil` continua como prova do Pro Team. |

## 2026-11-29 — Site em três idiomas

| Tema | Decisão | Motivo |
|---|---|---|
| Idiomas | Português (principal, na raiz), inglês (EUA, `/en/`) e espanhol (`/es/`), em todas as páginas | Pedido do mantenedor. Feito com o `noindex` ainda ligado, antes que os buscadores indexem só o português. |
| Implementação | Roteamento próprio (sem o `i18n` do Astro): o idioma vem do prefixo da URL; rotas curtas por idioma em `src/pages/` e o conteúdo das páginas em `src/components/paginas/` | Menos comportamento implícito no build estático; a árvore de `src/pages/` mostra as URLs de cada idioma. Os componentes leem o idioma da URL, sem passar props por toda a árvore. |
| URLs | Slugs e segmento traduzidos (`/en/work/color-realism/`, `/es/trabajos/realismo-a-color/`); âncoras da home também | Recomendação aceita: ajudam nas buscas em cada idioma e ficam naturais para o visitante. |
| Onde ficam as traduções | Interface em `src/i18n/textos.ts` (tipado: falta de texto vira erro); conteúdo no bloco `traducoes` de cada JSON | O texto de cada foto fica junto, nos três idiomas, no mesmo arquivo. Falta de tradução cai no português e gera aviso no terminal, para nunca quebrar o site. |
| Ferramenta local `montar-site.mjs` | Passa a manter o bloco `traducoes` ao reescrever os JSONs, ligando cada texto ao link do post | Ela recria os JSONs do zero e renumera as fotos; sem isso, uma nova rodada apagaria as traduções. |
| Seletor de idioma | No cabeçalho, ao lado do menu: no celular, lista suspensa a partir da sigla atual; a partir de 48rem, as três siglas lado a lado. Leva à mesma página no outro idioma. Saiu do menu lateral | Pedido do mantenedor: idioma sempre à vista também no celular. Três alvos de toque de 44 px não cabem ao lado da logo e do nome, mas um botão com a sigla cabe (até em 320 px). No menu ficaria repetido. |
| Espanhol | Neutro (latino-americano), tratando por "tú"; termos de tatuagem usados na região (cover up, manga, realismo a color, en blanco y negro) | Público provável: turistas da América Latina no Rio. |
| WhatsApp | Mensagem pronta no idioma do visitante | O atendimento oficial é em português; o mantenedor pode rever (ex.: avisar isso no site). |
| Cursos nas traduções | Mostrados, com aviso de idioma: o curso tem legendas em inglês e espanhol; o e-book e as duas páginas de venda são só em português (conferido na Hotmart em 2026-11-29) | Evita frustrar quem não lê português, sem esconder os produtos. |
| Erro 404 | O 404.html da raiz (português) leva `/en/...` e `/es/...` para `/en/404/` e `/es/404/` | O GitHub Pages só serve um 404 por site. |
| Encaixe de textos | O ajuste de fonte dos tiles virou `src/lib/encaixar.ts`, usado também na faixa de patrocínio (papel e link numa linha) | Pedido do mantenedor: as traduções podem ser mais longas e precisam caber sozinhas. |
| CMS | Não haverá | Decisão do mantenedor. |

## 2026-12-01 — Domínio

| Tema | Decisão | Motivo |
|---|---|---|
| Domínio | **`silviorealistictattoo.com.br`**, o que já estava registrado na Hostinger em nome do Silvio (revê a decisão de 2026-11-24) | O registro de um domínio novo direto no Registro.br foi recusado: o CPF do titular está sob a administração da Hostinger como provedor de serviços, e o Registro.br exige o mesmo provedor para todos os domínios de um titular. Usar o domínio existente evita trocar o provedor. |
| DNS | No painel da Hostinger: 4 registros A no `@` (`185.199.108.153` a `185.199.111.153`), AAAA opcionais e `www` em CNAME para `ronsjr.github.io` | Configuração recomendada pelo GitHub Pages para domínio raiz com `www`. O GitHub redireciona o `www` para o domínio raiz. |
| Configuração do site | `site` com o domínio, **sem `base`**, e `public/CNAME` | Com domínio próprio o site fica na raiz. No deploy por GitHub Actions o domínio vale pelas configurações do Pages; o `CNAME` fica como registro. |
| GitHub | Domínio verificado na conta `ronsjr` e "Enforce HTTPS" ligado | A verificação impede que outra conta do GitHub use o domínio. |
| Lançamento | `noindex` desligado, com aprovação do Silvio (site, textos e categorias) | As categorias viram endereços (`/trabalhos/<slug>/`); mudar depois quebra links já indexados, já que o GitHub Pages não faz redirecionamento. |
| Prévia nas redes | `public/compartilhar.jpg` (1200 x 630): logo com o nome em Cinzel, como no cabeçalho, gerada por script (`npm run compartilhar`) | Pedido do mantenedor. Quase todo o público chega por links no WhatsApp e no Instagram, que mostravam a prévia sem imagem. O texto é desenhado pelo sharp (Pango), que não lê WOFF: o script converte a Cinzel do Fontsource para TTF. |
| Sitemap e robots | Gerados por rotas próprias (`src/pages/sitemap.xml.ts`, `robots.txt.ts`), sem o `@astrojs/sitemap` | Reaproveitam os helpers de idioma (as mesmas URLs e hreflang das páginas) e não adicionam dependência que possa exigir Node mais novo. |
| TXT do Google no DNS | Manter o `google-site-verification` existente | É de uma conta Google desconhecida (o código não revela o dono). Apagar tiraria a verificação dessa conta. O Search Console do site será verificado com outro TXT. |

## Pendências

- Texto da marca d'água definitivo.
- Categorias, textos e fotos originais do Silvio. Marca d'água atual: `@silviorealistictattoo`.
- Logo em alta resolução ou vetor (a atual tem 150 px).
- Patrocínio confirmado (faixa "Patrocínio", 2026-11-29). Falta só a data de início, se o Silvio quiser mostrar ("desde ..."). O link da bio para o Monster Crawling estava morto em 2026-11-24.
- Retrato para a seção Sobre.
- Revisão das traduções (inglês e espanhol) por alguém fluente, se o mantenedor quiser; hoje são do Claude.
- Atendimento em outros idiomas: decidir se o site avisa que o atendimento é em português.
- Domínio: ativar a renovação automática na Hostinger (vence em 2028-03-01).
- Search Console: verificar o domínio com a conta do mantenedor e enviar o `sitemap.xml`. Perguntar ao Silvio se ele sabe de que conta é o TXT do Google que já existe.
- Node 20 saiu de suporte em abril de 2026. Quando o mantenedor decidir atualizar o Node da máquina, reavaliar a migração para o Astro mais recente.
