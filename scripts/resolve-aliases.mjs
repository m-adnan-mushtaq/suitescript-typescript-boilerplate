import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname, resolve } from 'node:path';

/**
 * Rewrites source-time path aliases (e.g. `@Helpers/foo`) into relative
 * file-cabinet paths in the emitted AMD `define([...])` arrays.
 *
 * Keep this map in sync with `paths` in tsconfig.json. Each alias target
 * points at its location under `dist/` (i.e. its File Cabinet location).
 */
const ALIASES = {
  '@Helpers': resolve('dist', 'FileCabinet/SuiteScripts/Common/libs'),
};

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, out);
    } else if (entry.endsWith('.js')) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(join('dist', 'FileCabinet'));
let resolved = 0;

for (const file of files) {
  const fromDir = dirname(file);
  let content = readFileSync(file, 'utf8');
  let changed = false;

  for (const [alias, targetDir] of Object.entries(ALIASES)) {
    const re = new RegExp(`["']${alias}/([^"']+)["']`, 'g');
    content = content.replace(re, (_match, name) => {
      let rel = relative(fromDir, join(targetDir, name)).replace(/\\/g, '/');
      if (!rel.startsWith('.')) rel = `./${rel}`;
      changed = true;
      return `"${rel}"`;
    });
  }

  if (changed) {
    writeFileSync(file, content);
    resolved += 1;
    console.log(`Resolved aliases in ${file}`);
  }
}

console.log(`Resolved aliases across ${resolved} file(s)`);
