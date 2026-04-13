import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { site, siteDocumentTitle, siteMetaDescription } from './src/config/site.js'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-site-meta',
      transformIndexHtml(html) {
        return html
          .replaceAll('%SITE_THEME_KEY%', site.themeStorageKey)
          .replaceAll('%SITE_TITLE%', siteDocumentTitle())
          .replaceAll('%SITE_META%', siteMetaDescription())
      },
    },
  ],
})
