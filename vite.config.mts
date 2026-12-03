import { defineConfig } from 'vite';
import { defaultViteConfig } from 'markedit-vite';

const config = defaultViteConfig();

export default defineConfig({
  ...config,
  plugins: [], // The older helper's only plugin deploys JavaScript into MarkEdit
  build: {
    ...config.build,
    emptyOutDir: false, // Keep the hand-authored CSS release when rebuilding legacy JavaScript
  },
});
