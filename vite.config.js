import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 用相對路徑，部署到 GitHub Pages 的子路徑（/xmas_gift/）也能正確載入檔案
  base: './',
});
