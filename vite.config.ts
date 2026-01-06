import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { withZephyr } from 'vite-plugin-zephyr';

const useZephyr = process.env.NODE_ENV === 'production';

export default defineConfig({
  plugins: useZephyr ? [react(), withZephyr()] : [react()],
  server: {
    port: 3000,
    host: true,
  },
});
