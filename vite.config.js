import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': {},
  },
  resolve: {
    alias: {
      'react-native': 'react-native-web',
    },
  },
  server: {
    port: 3000,
  },
});
