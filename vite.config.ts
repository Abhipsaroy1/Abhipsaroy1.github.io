import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths work for both username and project GitHub Pages URLs.
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        syspilot: 'syspilot.html',
        ais: 'ais.html',
        unsupervised: 'unsupervised.html',
        stl: 'stl.html',
        networkedSystems: 'networked-systems.html',
      },
    },
  },
});
