import { build } from 'vite';

await build({
  root: process.cwd(),
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});

console.log('Built Morrow Bank to dist/');
