import fs from 'node:fs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// 開発用サーバ（npm run serve）の設定
// localhost の証明書を使うため、ビルドのときと Vercel では読み込まない
function devServer() {
  const proxy = { target: 'http://localhost:3003', changeOrigin: true, xfwd: true };
  return {
    host: true,
    port: 3000,
    strictPort: true,
    https: {
      key: fs.readFileSync('keys/localhost.key'),
      cert: fs.readFileSync('keys/localhost.crt'),
      ca: fs.readFileSync('keys/ca.crt'),
    },
    proxy: {
      '/polly': proxy,
      '/login': proxy,
      '/dialog': proxy,
    },
  };
}

export default defineConfig(({ command, isPreview }) => ({
  plugins: [vue()],
  server: command === 'serve' && !isPreview && !process.env.VERCEL ? devServer() : undefined,
  build: {
    // PowerPoint が画面の表示に使うブラウザの版は環境によって違うため、古めの構文に変換する
    // 変換するのは構文だけで、ブラウザにない機能（API）は補わない
    target: 'es2020',
    sourcemap: true,
    chunkSizeWarningLimit: 2000,
  },
}));
