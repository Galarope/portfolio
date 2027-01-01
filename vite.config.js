import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Au build, écrit le contenu de la page et son style directement dans index.html : le visiteur lit la page
 * sans attendre le JavaScript, qui la rend ensuite interactive.
 */
function prerender() {
  return {
    name: 'prerender',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      async handler(html, { bundle }) {
        const vite = await createServer({
          server: { middlewareMode: true, hmr: false, ws: false },
          appType: 'custom',
          logLevel: 'error',
        })
        try {
          const { render } = await vite.ssrLoadModule('/src/prerender.jsx')
          const css = Object.values(bundle).find((f) => f.fileName.endsWith('.css'))
          const page = html
            .replace(/<link rel="stylesheet"[^>]*href="\/assets\/[^>]*>/, () => `<style>${css.source}</style>`)
            .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
          if (page.includes('<div id="root"></div>') || !page.includes('<style>')) throw new Error('prerender : index.html a changé')
          return page
        } finally {
          await vite.close()
        }
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), prerender()],
  // L'année du build, que la page corrige si elle a changé depuis.
  define: { __BUILD_YEAR__: new Date().getFullYear() },
})
