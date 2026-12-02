import { defineConfig, type ViteDevServer } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

function servePublisherDirectory(server: Pick<ViteDevServer, 'middlewares'>) {
  server.middlewares.use((request, response, next) => {
    if (!request.url || !/^\/real-publishers(?:\?|$)/.test(request.url)) return next();
    response.writeHead(308, { Location: request.url.replace('/real-publishers', '/real-publishers/') });
    response.end();
  });
}

// The GitHub Pages custom domain serves this project from the domain root.
export default defineConfig({
  base: '/',
  plugins: [svelte(), {
    name: 'real-publishers-directory',
    configureServer: servePublisherDirectory,
    configurePreviewServer: servePublisherDirectory,
  }],
  build: {
    rollupOptions: { input: ['index.html', 'real-publishers/index.html'] },
  },
  server: {
    watch: { ignored: ['**/cms/**'] },
    proxy: {
      '/admin': { target: 'http://127.0.0.1:3000', changeOrigin: false },
      '/preview': { target: 'http://127.0.0.1:3000', changeOrigin: false },
      '/api': { target: 'http://127.0.0.1:3000', changeOrigin: false },
      '/_next': { target: 'http://127.0.0.1:3000', changeOrigin: false, ws: true },
      // Public publication URLs are handled by Next; `/` remains the static demo.
      '^/[a-z0-9]+(?:-[a-z0-9]+)*(?:[?].*)?$': { target: 'http://127.0.0.1:3000', changeOrigin: false },
    },
  },
});
