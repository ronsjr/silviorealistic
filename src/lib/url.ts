// Monta URLs internas respeitando o `base` do astro.config (hoje vazio, com o
// domínio próprio; continua valendo se o site voltar a um subcaminho).
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function url(caminho = ''): string {
  return `${base}/${caminho.replace(/^\/+/, '')}`;
}
