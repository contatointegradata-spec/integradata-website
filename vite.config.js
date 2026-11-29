import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

const DEFAULT_SITE_URL = 'https://gestao.integradata.app.br'

// Gera robots.txt e sitemap.xml no build a partir de VITE_SITE_URL.
function seoFiles(siteUrl) {
  return {
    name: 'integradata-seo-files',
    apply: 'build',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
  // Garante que %VITE_SITE_URL% no index.html sempre tenha valor (sem barra final).
  process.env.VITE_SITE_URL = siteUrl

  return {
    plugins: [vue(), seoFiles(siteUrl)],
    build: {
      outDir: 'dist',
      assetsInlineLimit: 4096,
    },
  }
})
