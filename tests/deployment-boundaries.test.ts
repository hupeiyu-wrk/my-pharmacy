import { readFileSync, existsSync } from 'node:fs';
import { expect, test } from 'vitest';

test('independent preview can only deploy from the authorized fork and branch without production configuration', () => {
  const pages = readFileSync(new URL('../.github/workflows/pages.yml', import.meta.url), 'utf8');
  expect(pages).toContain("github.repository == 'hupeiyu-wrk/my-pharmacy'");
  expect(pages).toContain("github.ref == 'refs/heads/preview/otc-2026'");
  expect(pages).toContain('workflow_dispatch');
  expect(pages).not.toContain('PROD_GOOGLE_');
  expect(pages).not.toContain('google:write-config');
  expect(existsSync(new URL('../public/my-pharmacy-config.json', import.meta.url))).toBe(false);
});
