import { globSync, unlinkSync } from 'node:fs';

// The site uses Pagefind's search API with its own UI and result highlighting.
for (const file of globSync([
  'dist/**/.DS_Store',
  'dist/pagefind/pagefind-{ui,component-ui,modular-ui}.{css,js}',
  'dist/pagefind/pagefind-highlight.js',
])) {
  unlinkSync(file);
}
