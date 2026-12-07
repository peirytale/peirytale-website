import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
export default defineConfig({
 base: process.env.BASE_PATH || '/peirytale-website/',
 build: {rollupOptions: {input: {
  book: fileURLToPath(new URL('./index.html', import.meta.url)),
  fontPreview: fileURLToPath(new URL('./font-preview.html', import.meta.url)),
 }}},
 server: {fs: {deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**']}},
});
