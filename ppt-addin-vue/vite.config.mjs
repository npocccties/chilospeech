import fs from 'node:fs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// 開発用サーバ（npm run serve）の設定
// localhost の証明書を使うため、ビルドのときは読み込まない
function devServer() {
  const target = 'http://localhost:3003';
  return {
    port: 3000,
    strictPort: true,
    https: {
      key: fs.readFileSync('keys/localhost.key'),
      cert: fs.readFileSync('keys/localhost.crt'),
      ca: fs.readFileSync('keys/ca.crt'),
    },
    proxy: {
      '/polly': { target },
      '/login': { target },
      '/dialog': { target },
    },
  };
}

export default defineConfig(({ command, isPreview }) => ({
  plugins: [vue()],
  server: command === 'serve' && !isPreview ? devServer() : undefined,
  build: {
    // PowerPoint が画面の表示に使うブラウザの版は環境によって違うため、古めの版でも動くようにする
    target: 'es2020',
    chunkSizeWarningLimit: 2000,
  },
}));
