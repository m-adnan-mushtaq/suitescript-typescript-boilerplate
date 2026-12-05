import { createWriteStream } from 'node:fs';
import { ZipArchive } from 'archiver';

const output = createWriteStream('dist.zip');
const archive = new ZipArchive({ zlib: { level: 9 } });

output.on('close', () => {
  console.log('Created dist.zip');
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);
archive.directory('dist/', false);
await archive.finalize();
