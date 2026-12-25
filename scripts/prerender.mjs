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

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const renderedHtml = render();

if (!renderedHtml || renderedHtml.length < 500) {
  throw new Error('Pre-render produced unexpectedly empty HTML.');
}

const finalHtml = template.replace(placeholder, `<div id="root">${renderedHtml}</div>`);
fs.writeFileSync(indexHtmlPath, finalHtml, 'utf8');
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered dist/index.html (${renderedHtml.length} chars injected).`);
