import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { buildRedirectFiles, renderRedirectHtml } from '../../scripts/build-redirects-core.js';

const readJson = name => JSON.parse(readFileSync(`data/${name}.json`, 'utf8'));
const redirects = readJson('redirects');
const LIST = 'https://www.eferro.net/p/charlas.html';

describe('redirects to eferro.net', () => {
  it('covers every published talk address, and nothing else', () => {
    const slugs = readJson('talks').map(talk => talk.slug);

    expect(slugs).toHaveLength(45);
    expect(Object.keys(redirects).sort()).toEqual(slugs.sort());
  });

  it('sends each talk address to its own target', () => {
    const files = buildRedirectFiles(redirects);

    for (const [slug, target] of Object.entries(redirects)) {
      const page = files.find(file => file.path === `talks/${slug}/index.html`);
      expect(page.content).toContain(`content="0; url=${target}"`);
      expect(page.content).toContain(`<a href="${target}">`);
    }
  });

  it.each(['index.html', '404.html', 'talk-detail.html'])('sends %s to the list', path => {
    const page = buildRedirectFiles({}).find(file => file.path === path);

    expect(page.content).toContain(`content="0; url=${LIST}"`);
  });

  it('declares the canonical address without the anchor', () => {
    expect(renderRedirectHtml(`${LIST}#a-talk`)).toContain(
      `<link rel="canonical" href="${LIST}" />`
    );
  });

  it.each(['https://example.com/', '/relative.html', 'https://www.eferro.net/"><script>'])(
    'rejects the target %s',
    target => {
      expect(() => renderRedirectHtml(target)).toThrow(/Invalid redirect target/);
    }
  );
});
