import { defineConfig } from 'astro/config';

// 部署到 GitHub Pages 時：
// 1. 若使用 <username>.github.io 個人主站倉庫，只需修改 site 為您的網址，不需設定 base。
// 2. 若部署到子倉庫（例如 https://<username>.github.io/my-site/），請取消註解 base 並填入 '/my-site'。
export default defineConfig({
  site: 'https://leonieguo.github.io',
  output: 'static',
  redirects: {
    '/research': '/studies',
    '/scholarship': '/studies',
    '/writing': '/marginalia',
    '/writing/candi-practice-tangut-state': '/marginalia/candi-practice-tangut-state',
    '/about': '/vita',
  },
  build: {
    assets: '_astro',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true,
    },
  },
});
