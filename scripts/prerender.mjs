import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const indexHtmlPath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const template = fs.readFileSync(indexHtmlPath, 'utf8');
const placeholder = '<div id="root"></div>';

if (!template.includes(placeholder)) {
  throw new Error(`Expected "${placeholder}" in dist/index.html for pre-rendering.`);
}

const ROUTES = [
  { route: '/', title: 'New Tech Industries (NTI) | IATF 16949:2016 Precision CNC & VMC Machining' },
  { route: '/capabilities', title: 'Engineering Capabilities & Materials | New Tech Industries (NTI)' },
  { route: '/machinery', title: 'Production Machinery & 2026 Expansion Fleet | New Tech Industries (NTI)' },
  { route: '/quality', title: 'Quality Control & Metrology Lab | New Tech Industries (NTI)' },
  { route: '/products', title: 'Industries, OEM Customers & Product Gallery | New Tech Industries (NTI)' },
  { route: '/process', title: 'Order Process & Manufacturing Workflow | New Tech Industries (NTI)' },
  { route: '/contact', title: 'Contact, Managing Partners & Plant Locations | New Tech Industries (NTI)' },
];

const { render } = await import(pathToFileURL(ssrEntryPath).href);

for (const item of ROUTES) {
  const renderedHtml = render(item.route);
  if (!renderedHtml || renderedHtml.length < 500) {
    throw new Error(`Pre-render produced empty HTML for route "${item.route}".`);
  }

  let pageHtml = template
    .replace(placeholder, `<div id="root">${renderedHtml}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${item.title}</title>`);

  if (item.route === '/') {
    fs.writeFileSync(indexHtmlPath, pageHtml, 'utf8');
    console.log(`Pre-rendered dist/index.html (${renderedHtml.length} chars)`);
  } else {
    const slug = item.route.slice(1);
    const dirFile = path.join(distDir, slug, 'index.html');
    const flatFile = path.join(distDir, `${slug}.html`);
    fs.mkdirSync(path.dirname(dirFile), { recursive: true });
    fs.writeFileSync(dirFile, pageHtml, 'utf8');
    fs.writeFileSync(flatFile, pageHtml, 'utf8');
    console.log(`Pre-rendered ${path.relative(rootDir, dirFile)} + ${slug}.html (${renderedHtml.length} chars)`);
  }
}

fs.rmSync(ssrDir, { recursive: true, force: true });
