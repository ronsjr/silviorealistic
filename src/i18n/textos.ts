// Textos fixos da interface nos três idiomas. O português define a forma: o
// TypeScript acusa erro se faltar algum texto em inglês ou espanhol.
// O conteúdo (categorias, fotos, cursos, patrocínios) fica nos JSONs de
// src/content/, no bloco "traducoes" de cada arquivo.
import type { Idioma } from './idiomas';

const pt = {
  site: {
    descricao: 'Tatuador de realismo e cover up no Rio de Janeiro.',
    tituloInicio: 'Tatuagem realista no Rio de Janeiro',
    mensagemWhatsapp: 'Olá, Silvio! Vi o seu portfólio e gostaria de fazer um orçamento.',
  },
  // Âncoras das seções da home (aparecem na barra de endereço).
  ancoras: {
    trabalhos: 'trabalhos',
    sobre: 'sobre',
    patrocinio: 'patrocinio',
    cursos: 'cursos',
    orcamento: 'orcamento',
  },
  geral: {
    pular: 'Pular para o conteúdo',
    paginaInicial: (nome: string) => `${nome}, página inicial`,
    voltarAoTopo: 'Voltar ao topo da página',
    voltarAoTopoTitulo: 'Voltar ao topo',
    idioma: 'Idioma',
  },
  menu: {
    botao: 'Menu',
    rotulo: 'Menu principal',
    fechar: 'Fechar menu',
    navegacao: 'Principal',
    trabalhos: 'Trabalhos',
    emBreve: 'em breve',
    sobre: 'Sobre',
    cursos: 'Cursos',
  },
  whatsapp: {
    padrao: 'Chamar no WhatsApp',
    orcamento: 'Pedir orçamento',
  },
  inicio: {
    verTrabalhos: 'Ver trabalhos',
    verInstagram: 'Ver o Instagram',
    destaques: 'Alguns trabalhos',
    anteriores: 'Fotos anteriores',
    proximas: 'Próximas fotos',
    trabalhos: 'Trabalhos',
    emBreve: 'Em breve',
    sobre: 'Sobre',
    sobreTexto: [
      'Silvio Muniz é tatuador no Rio de Janeiro e trabalha com realismo e cover up. Também ensina realismo em cursos on-line.',
      'Mande uma mensagem com a sua ideia e o local do corpo para receber um orçamento.',
    ],
  },
  foto: {
    ampliar: 'Ampliar',
    ampliarTrabalho: (n: number, total: number) => `Ampliar trabalho ${n} de ${total}`,
    verNoInstagram: 'Ver no Instagram',
    verNoInstagramDe: (descricao: string) => `Ver no Instagram: ${descricao}`,
    trabalho: (n: number, total: number) => `trabalho ${n} de ${total}`,
    sobreObra: 'Sobre esta obra',
    fechar: 'Fechar',
    // Texto alternativo: o que está na foto, a categoria e o autor.
    alt: (descricao: string, categoria: string, autor: string) =>
      `${descricao} (${categoria}), tatuagem de ${autor}`,
    semDescricao: (n: number) => `Trabalho ${n}`,
  },
  // Rótulos do PhotoSwipe (foto ampliada).
  lightbox: {
    fechar: 'Fechar (Esc)',
    zoom: 'Ampliar',
    anterior: 'Anterior',
    proxima: 'Próxima',
    erro: 'Não foi possível carregar a imagem.',
  },
  categoria: {
    voltar: 'Voltar para todos os trabalhos',
    voltarTitulo: 'Todos os trabalhos',
    vazia: 'As fotos desta categoria entram em breve. Enquanto isso, peça um orçamento.',
    outras: 'Outras categorias',
  },
  patrocinio: {
    titulo: 'Patrocínio',
  },
  cursos: {
    titulo: 'Cursos e e-book',
    capa: (titulo: string) => `Capa: ${titulo}`,
    verNaHotmart: 'Ver na Hotmart',
  },
  orcamento: {
    titulo: 'Peça o seu orçamento',
    texto: 'Conte a ideia, o tamanho e o local do corpo. O Silvio responde pelo WhatsApp.',
  },
  erro: {
    titulo: 'Página não encontrada',
    texto: 'O endereço que você abriu não existe ou foi movido.',
    voltar: 'Voltar ao início',
  },
};

export type Textos = typeof pt;

const en: Textos = {
  site: {
    descricao: 'Realism and cover-up tattoo artist in Rio de Janeiro.',
    tituloInicio: 'Realistic tattoos in Rio de Janeiro',
    mensagemWhatsapp: "Hi, Silvio! I saw your portfolio and I'd like to get a quote.",
  },
  ancoras: {
    trabalhos: 'work',
    sobre: 'about',
    patrocinio: 'sponsorship',
    cursos: 'courses',
    orcamento: 'quote',
  },
  geral: {
    pular: 'Skip to content',
    paginaInicial: (nome) => `${nome}, home page`,
    voltarAoTopo: 'Back to the top of the page',
    voltarAoTopoTitulo: 'Back to top',
    idioma: 'Language',
  },
  menu: {
    botao: 'Menu',
    rotulo: 'Main menu',
    fechar: 'Close menu',
    navegacao: 'Main',
    trabalhos: 'Work',
    emBreve: 'coming soon',
    sobre: 'About',
    cursos: 'Courses',
  },
  whatsapp: {
    padrao: 'Message on WhatsApp',
    orcamento: 'Get a quote',
  },
  inicio: {
    verTrabalhos: 'See the work',
    verInstagram: 'Visit Instagram',
    destaques: 'Selected work',
    anteriores: 'Previous photos',
    proximas: 'Next photos',
    trabalhos: 'Work',
    emBreve: 'Coming soon',
    sobre: 'About',
    sobreTexto: [
      'Silvio Muniz is a tattoo artist in Rio de Janeiro who works with realism and cover-ups. He also teaches realism in online courses.',
      'Send a message with your idea and the placement on the body to get a quote.',
    ],
  },
  foto: {
    ampliar: 'Enlarge',
    ampliarTrabalho: (n, total) => `Enlarge tattoo ${n} of ${total}`,
    verNoInstagram: 'View on Instagram',
    verNoInstagramDe: (descricao) => `View on Instagram: ${descricao}`,
    trabalho: (n, total) => `tattoo ${n} of ${total}`,
    sobreObra: 'About this piece',
    fechar: 'Close',
    alt: (descricao, categoria, autor) => `${descricao} (${categoria}), tattoo by ${autor}`,
    semDescricao: (n) => `Tattoo ${n}`,
  },
  lightbox: {
    fechar: 'Close (Esc)',
    zoom: 'Zoom',
    anterior: 'Previous',
    proxima: 'Next',
    erro: 'The image could not be loaded.',
  },
  categoria: {
    voltar: 'Back to all work',
    voltarTitulo: 'All work',
    vazia: 'Photos for this category are coming soon. In the meantime, ask for a quote.',
    outras: 'Other categories',
  },
  patrocinio: {
    titulo: 'Sponsorship',
  },
  cursos: {
    titulo: 'Courses and e-book',
    capa: (titulo) => `Cover: ${titulo}`,
    verNaHotmart: 'View on Hotmart',
  },
  orcamento: {
    titulo: 'Get your quote',
    texto: 'Share your idea, the size and the placement on the body. Silvio replies on WhatsApp.',
  },
  erro: {
    titulo: 'Page not found',
    texto: "The address you opened doesn't exist or has been moved.",
    voltar: 'Back to home',
  },
};

const es: Textos = {
  site: {
    descricao: 'Tatuador de realismo y cover up en Río de Janeiro.',
    tituloInicio: 'Tatuajes realistas en Río de Janeiro',
    mensagemWhatsapp: '¡Hola, Silvio! Vi tu portafolio y me gustaría pedir un presupuesto.',
  },
  ancoras: {
    trabalhos: 'trabajos',
    sobre: 'acerca-de',
    patrocinio: 'patrocinio',
    cursos: 'cursos',
    orcamento: 'presupuesto',
  },
  geral: {
    pular: 'Saltar al contenido',
    paginaInicial: (nome) => `${nome}, página de inicio`,
    voltarAoTopo: 'Volver al inicio de la página',
    voltarAoTopoTitulo: 'Volver arriba',
    idioma: 'Idioma',
  },
  menu: {
    botao: 'Menú',
    rotulo: 'Menú principal',
    fechar: 'Cerrar menú',
    navegacao: 'Principal',
    trabalhos: 'Trabajos',
    emBreve: 'próximamente',
    sobre: 'Acerca de',
    cursos: 'Cursos',
  },
  whatsapp: {
    padrao: 'Escribir por WhatsApp',
    orcamento: 'Pedir presupuesto',
  },
  inicio: {
    verTrabalhos: 'Ver trabajos',
    verInstagram: 'Ver Instagram',
    destaques: 'Algunos trabajos',
    anteriores: 'Fotos anteriores',
    proximas: 'Fotos siguientes',
    trabalhos: 'Trabajos',
    emBreve: 'Próximamente',
    sobre: 'Acerca de',
    sobreTexto: [
      'Silvio Muniz es tatuador en Río de Janeiro y trabaja con realismo y cover up. También enseña realismo en cursos en línea.',
      'Envía un mensaje con tu idea y la zona del cuerpo para recibir un presupuesto.',
    ],
  },
  foto: {
    ampliar: 'Ampliar',
    ampliarTrabalho: (n, total) => `Ampliar trabajo ${n} de ${total}`,
    verNoInstagram: 'Ver en Instagram',
    verNoInstagramDe: (descricao) => `Ver en Instagram: ${descricao}`,
    trabalho: (n, total) => `trabajo ${n} de ${total}`,
    sobreObra: 'Sobre esta obra',
    fechar: 'Cerrar',
    alt: (descricao, categoria, autor) => `${descricao} (${categoria}), tatuaje de ${autor}`,
    semDescricao: (n) => `Trabajo ${n}`,
  },
  lightbox: {
    fechar: 'Cerrar (Esc)',
    zoom: 'Ampliar',
    anterior: 'Anterior',
    proxima: 'Siguiente',
    erro: 'No se pudo cargar la imagen.',
  },
  categoria: {
    voltar: 'Volver a todos los trabajos',
    voltarTitulo: 'Todos los trabajos',
    vazia: 'Las fotos de esta categoría llegarán pronto. Mientras tanto, pide un presupuesto.',
    outras: 'Otras categorías',
  },
  patrocinio: {
    titulo: 'Patrocinio',
  },
  cursos: {
    titulo: 'Cursos y e-book',
    capa: (titulo) => `Portada: ${titulo}`,
    verNaHotmart: 'Ver en Hotmart',
  },
  orcamento: {
    titulo: 'Pide tu presupuesto',
    texto: 'Cuenta la idea, el tamaño y la zona del cuerpo. Silvio responde por WhatsApp.',
  },
  erro: {
    titulo: 'Página no encontrada',
    texto: 'La dirección que abriste no existe o fue movida.',
    voltar: 'Volver al inicio',
  },
};

const textos: Record<Idioma, Textos> = { pt, en, es };

export function textosDe(idioma: Idioma): Textos {
  return textos[idioma];
}
