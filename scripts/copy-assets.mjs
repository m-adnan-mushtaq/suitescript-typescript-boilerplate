import { cpSync } from 'node:fs';

// Copy every non-TypeScript asset (manifest.xml, deploy.xml, Objects/,
// Translations/, HTML/CSS/JSON under FileCabinet, etc.) into dist/.
// TypeScript source is already emitted as .js by `tsc`, so we skip `.ts`.
cpSync('src', 'dist', {
  recursive: true,
  filter: (sourcePath) => !sourcePath.endsWith('.ts'),
});

console.log('Copied SDF assets to dist/');
