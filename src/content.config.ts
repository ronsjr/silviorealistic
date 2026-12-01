import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Textos em inglês e espanhol de cada item: bloco "traducoes" no próprio JSON,
// com uma chave por idioma ("en", "es"). O português fica nos campos de cima.
// Tradução que faltar usa o texto em português (e o build avisa no terminal).
const traducoes = <T extends z.ZodTypeAny>(campos: T) =>
  z.object({ en: campos.optional(), es: campos.optional() }).optional();

const infoFoto = z.object({ titulo: z.string(), resumo: z.string().optional() });

// Uma categoria = um arquivo JSON em src/content/categorias/.
// O nome do arquivo (sem .json) é o slug da URL em português e o nome da pasta
// de fotos. Em inglês e espanhol o slug vem de "traducoes".
// "destaqueNaHome": as fotos da categoria entram na faixa de abertura da home.
// "posts": link do post no Instagram de cada foto (nome do arquivo → URL).
// "instagramPadrao": link usado pelas fotos sem post próprio (ex.: o destaque
// de stories da categoria).
// "capa": arquivo da foto do tile da categoria (sem ela, vale a 1ª da galeria).
// "info": título e resumo de uma foto, mostrados pelo botão "i".
const categorias = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/categorias' }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    ordem: z.number(),
    destaqueNaHome: z.boolean().default(false),
    capa: z.string().optional(),
    posts: z.record(z.string(), z.string().url()).default({}),
    // "descricoes": o que está em cada foto (nome do arquivo → texto), usado no
    // texto alternativo (leitores de tela e buscadores; não aparece na tela).
    descricoes: z.record(z.string(), z.string()).default({}),
    instagramPadrao: z.string().url().optional(),
    info: z.record(z.string(), infoFoto).default({}),
    traducoes: traducoes(
      z.object({
        slug: z.string().regex(/^[a-z0-9-]+$/, 'slug só com letras minúsculas, números e hífen'),
        titulo: z.string(),
        descricao: z.string(),
        descricoes: z.record(z.string(), z.string()).default({}),
        info: z.record(z.string(), infoFoto).default({}),
      }),
    ),
  }),
});

// Um curso (ou e-book) = um arquivo JSON em src/content/cursos/.
// Título e descrição são extraídos da página do produto na Hotmart;
// a capa fica em src/assets/cursos/ e o link leva à Hotmart.
// "aviso" (só nas traduções): idioma do produto e da página de venda.
const cursos = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/cursos' }),
  schema: ({ image }) =>
    z.object({
      tipo: z.string(),
      titulo: z.string(),
      descricao: z.string(),
      link: z.string().url(),
      capa: image(),
      ordem: z.number(),
      traducoes: traducoes(
        z.object({
          tipo: z.string(),
          titulo: z.string(),
          descricao: z.string(),
          aviso: z.string().optional(),
        }),
      ),
    }),
});

// Um patrocinador = um arquivo JSON em src/content/patrocinios/ (faixa
// "Patrocínio" da home, depois do "Sobre"). O logo é o oficial da marca, sem
// alterar cores, em src/assets/patrocinio/. Sem nenhum arquivo, a faixa some.
const patrocinios = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/patrocinios' }),
  schema: ({ image }) =>
    z.object({
      nome: z.string(), // texto alternativo do logo (nome da marca, não se traduz)
      papel: z.string(), // ex.: "Artista Pro Team"
      descricao: z.string(),
      logo: image(),
      link: z.string().url(), // prova do patrocínio (ex.: post da marca)
      rotuloLink: z.string(),
      linkMarca: z.string().url().optional(), // perfil ou site da marca ("Conheça a ...")
      rotuloLinkMarca: z.string().optional(),
      ordem: z.number(),
      traducoes: traducoes(
        z.object({
          papel: z.string(),
          descricao: z.string(),
          rotuloLink: z.string(),
          rotuloLinkMarca: z.string().optional(),
        }),
      ),
    }),
});

export const collections = { categorias, cursos, patrocinios };
