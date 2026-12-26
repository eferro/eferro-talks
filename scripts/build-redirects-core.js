export const TALKS_LIST = 'https://www.eferro.net/p/charlas.html';

const ALLOWED_TARGET = /^https:\/\/www\.eferro\.net\/[\w/.#-]+$/;

export function renderRedirectHtml(target) {
  if (!ALLOWED_TARGET.test(target)) {
    throw new Error(`Invalid redirect target: ${target}`);
  }
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Moved to eferro.net</title>
    <link rel="canonical" href="${target.split('#')[0]}" />
    <meta http-equiv="refresh" content="0; url=${target}" />
  </head>
  <body>
    <p>Eduardo Ferro's talks have moved to <a href="${target}">eferro.net</a>.</p>
  </body>
</html>
`;
}

export function buildRedirectFiles(redirects) {
  const pages = ['index.html', '404.html', 'talk-detail.html'].map(path => ({
    path,
    content: renderRedirectHtml(TALKS_LIST)
  }));
  const talks = Object.entries(redirects).map(([slug, target]) => ({
    path: `talks/${slug}/index.html`,
    content: renderRedirectHtml(target)
  }));
  return [...pages, ...talks];
}
