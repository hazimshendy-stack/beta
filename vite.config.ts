import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/beta/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      '@content': '/content',
    },
  },
});
