import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';

export default defineConfig({
  // GitHub Pages supplies a repository sub-path; Hostinger builds use the domain root.
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [
    react(),
    {
      name: 'copy-hostinger-deployment-files',
      closeBundle() {
        if (existsSync('.htaccess')) copyFileSync('.htaccess', 'dist/.htaccess');
        if (existsSync('api/careers.php')) {
          mkdirSync('dist/api', { recursive: true });
          copyFileSync('api/careers.php', 'dist/api/careers.php');
        }
      },
    },
  ],
  build: { sourcemap: false },
  server: { host: true },
});
