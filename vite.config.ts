import { defineConfig, type Plugin, type ViteDevServer } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { publications } from './src/data';
import { realPublisherCatalog } from './src/realPublisherCatalog';

const publisherGroups = [
  { title: 'Real publishers', catalogue: realPublisherCatalog, entry: 'real-publishers/index.html' },
  { title: 'Fictional demo publishers', catalogue: publications, entry: 'index.html' },
];
const publisherEntries = new Map(publisherGroups.flatMap(({ catalogue, entry }) => catalogue.map(({ id }) => [id, entry] as const)));

function publisherRoutes(server: Pick<ViteDevServer, 'middlewares'>, useBuiltPages = false) {
  server.middlewares.use((request, response, next) => {
    if (!request.url) return next();
    const pathname = request.url.split('?', 1)[0];
    const search = request.url.slice(pathname.length);
    if (pathname === '/real-publishers' || pathname === '/publishers') {
      response.writeHead(308, { Location: `${pathname}/${search}` });
      response.end();
      return;
    }
    const id = pathname.match(/^\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/)?.[1];
    const entry = id && publisherEntries.get(id);
    if (entry) request.url = `/${useBuiltPages ? `${id}/index.html` : entry}${search}`;
    next();
  });
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function staticPublisherPages(): Plugin {
  return {
    name: 'static-publisher-pages',
    configureServer(server) { publisherRoutes(server); },
    configurePreviewServer(server) { publisherRoutes(server, true); },
    transformIndexHtml(html) {
      if (!html.includes('<!-- publisher-links -->')) return;
      const groups = publisherGroups.map(({ title, catalogue }) => {
        const links = catalogue.map(({ id, name }) => `<li><a href="/${id}">/${id}</a> · ${escapeHtml(name)}</li>`);
        return `<h2>${title}</h2>\n<ul>\n${links.join('\n')}\n</ul>`;
      });
      return html.replace('<!-- publisher-links -->', groups.join('\n'));
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        for (const [id, entry] of publisherEntries) {
          const page = bundle[entry];
          if (page?.type !== 'asset') this.error(`Unable to find publisher page ${entry}`);
          this.emitFile({ type: 'asset', fileName: `${id}/index.html`, source: page.source });
        }
      },
    },
  };
}

// The GitHub Pages custom domain serves this project from the domain root.
export default defineConfig({
  base: '/',
  plugins: [svelte(), staticPublisherPages()],
  build: {
    rollupOptions: { input: ['index.html', 'real-publishers/index.html', 'publishers/index.html'] },
  },
  server: {
    watch: { ignored: ['**/cms/**'] },
    proxy: {
      '/admin': { target: 'http://127.0.0.1:3000', changeOrigin: false },
      '/preview': { target: 'http://127.0.0.1:3000', changeOrigin: false },
      '/api': { target: 'http://127.0.0.1:3000', changeOrigin: false },
      '/_next': { target: 'http://127.0.0.1:3000', changeOrigin: false, ws: true },
      // Static demo slugs resolve above. Other public publication URLs go to Next.
      '^/[a-z0-9]+(?:-[a-z0-9]+)*(?:[?].*)?$': { target: 'http://127.0.0.1:3000', changeOrigin: false },
    },
  },
});
