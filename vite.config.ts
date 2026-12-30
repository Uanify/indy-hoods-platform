import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  resolve: {
    preserveSymlinks: true,
    alias: {
      'lucide-react': 'lucide-react/dist/cjs/lucide-react.js',
    },
  },
  plugins: [tailwindcss()],
});
