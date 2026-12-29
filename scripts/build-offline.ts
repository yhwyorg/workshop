import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

const digest = (data: string | Buffer) => createHash('sha256').update(data).digest('base64');

// Derive the download from the files actually being published, including Vite's
// hashed fonts and bundles. A missing book must fail the release, not a Sunday read.
export function offline(): Plugin {
  return {
    name: 'workshop-offline',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) throw new Error('Offline build needs an output directory');
      const read = (path: string) => readFileSync(join(dir, path));
      const index = '/text/en/books.json';
      const content: Record<string, string> = { [index]: read(index).toString() };
      const lengths = JSON.parse(content[index]) as Record<string, number[]>;
      if (Object.keys(lengths).length !== 66) throw new Error('Expected all 66 books');
      for (const [book, chapters] of Object.entries(lengths)) {
        for (const base of ['/text/en', '/text/en/layout', '/xref']) {
          const path = `${base}/${book}.json`;
          content[path] = read(path).toString();
          const data = JSON.parse(content[path]);
          if (base === '/text/en' && (data.length !== chapters.length ||
              chapters.some((verses, i) => data[i]?.length !== verses))) {
            throw new Error(`Incomplete book: ${book}`);
          }
        }
      }

      const bible = JSON.stringify(content);
      const pack = '/reading-' + createHash('sha256').update(bible).digest('hex').slice(0, 16) + '.json';
      writeFileSync(join(dir, pack), bible);
      const assets = ['assets', 'icons', 'pens'].flatMap(folder =>
        readdirSync(join(dir, folder)).sort().map(file => '/' + folder + '/' + file));
      const files = Object.fromEntries(['/', '/manifest.webmanifest', pack, ...assets].map(path =>
        [path, 'sha256-' + digest(read(path === '/' ? 'index.html' : path))]));
      const worker = readFileSync('scripts/offline-worker.js', 'utf8');
      const release = digest(worker + JSON.stringify(files));
      writeFileSync(join(dir, 'sw.js'),
        `const {pack, files, release} = ${JSON.stringify({ pack, files, release })};\n${worker}`);
    },
  };
}
