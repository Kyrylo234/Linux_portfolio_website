import { createRequire } from 'node:module';
import { test, expect } from 'vitest';

const require = createRequire(import.meta.url);
const requireFromReactPdf = createRequire(require.resolve('react-pdf/package.json'));

test('bundles a worker from the same PDF.js version React-PDF loads', () => {
  const workerPackage = require('pdfjs-dist/package.json');
  const viewerPackage = requireFromReactPdf('pdfjs-dist/package.json');

  expect(workerPackage.version).toBe(viewerPackage.version);
});
