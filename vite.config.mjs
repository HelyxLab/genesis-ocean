import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, normalizePath } from 'vite';
import { renderApps } from './scripts/render-apps.mjs';

const indexPath = normalizePath(fileURLToPath(new URL('./index.html', import.meta.url)));
const registryPath = new URL('./public/ecosystem-registry.json', import.meta.url);

export default defineConfig({
  plugins: [{
    name: 'ecosystem-directory',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { filename }) {
        if (normalizePath(filename) !== indexPath) return html;
        const registry = JSON.parse(readFileSync(registryPath, 'utf8'));
        return renderApps(html, registry);
      },
    },
  }],
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        legal: 'legal.html',
      },
    },
  },
});
