import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { pdfExportPlugin } from './plugins/pdfExportPlugin';

export default defineConfig(({ command }) => {
  return {
    // GitHub Pages serves at https://aandpstartup.github.io/arvica-presentation/
    base: command === 'build' ? '/arvica-presentation/' : '/',
    plugins: [react(), tailwindcss(), pdfExportPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      // Deploy from branch → /docs (GitHub Pages)
      outDir: 'docs',
      emptyOutDir: true,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
