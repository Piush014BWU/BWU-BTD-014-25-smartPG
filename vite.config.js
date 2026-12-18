import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/BWU-BTD-014-25-smartPG/',
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    open: false
  }
});
