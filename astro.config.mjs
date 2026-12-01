import { defineConfig } from 'astro/config';

// Domínio próprio no GitHub Pages (o site fica na raiz, sem `base`).
// O domínio também está em public/CNAME e nas configurações do Pages no GitHub.
export default defineConfig({
  site: 'https://silviorealistictattoo.com.br',
  trailingSlash: 'always',
});
