// בונה את האתר לתיקיית dist: מעתיק קבצים, ומייצר עמוד HTML מוכן לכל כתובת + מפת אתר.
// Netlify מריץ את זה אוטומטית בכל שינוי (npm run build).
import { JSDOM, VirtualConsole } from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://atiunion.org.il';
const SRC = 'src', PUB = 'public', OUT = 'dist';
const read = f => fs.readFileSync(f, 'utf8');

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(PUB, OUT, { recursive: true });
for (const f of ['app.css', 'app.js', 'content.js']) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));

const tpl = read(path.join(SRC, 'template.html'));
const appJs = read(path.join(SRC, 'app.js'));
const contentJs = read(path.join(SRC, 'content.js'));
const EMPTY_MAIN = '<main id="main" tabindex="-1"></main>';
if (!tpl.includes(EMPTY_MAIN)) throw new Error('template.html: missing empty <main>');

// template with the scripts inlined, for rendering inside jsdom
const runnable = tpl
  .replace('<script src="/content.js"></script>', () => '<script>' + contentJs + '</script>')
  .replace('<script src="/app.js"></script>', () => '<script>' + appJs + '</script>');

let failed = false;
function load(urlPath) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => { if (!/Not implemented|Could not parse CSS/.test(e.message)) errors.push(e.message); });
  const dom = new JSDOM(runnable, {
    url: SITE + urlPath, runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
      w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function () {};
      w.HTMLDialogElement && (w.HTMLDialogElement.prototype.showModal = function () {});
      w.fetch = () => Promise.reject(new Error('no fetch at build'));
    }
  });
  return { dom, errors };
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// list every route from the app itself
const first = load('/');
const w0 = first.dom.window;
const keys = w0.eval(`['home',
  ...Object.keys(PAGES).filter(k=>!['home','news','calls','events','newsletter','members'].includes(k)),
  ...Object.keys(FEEDK),
  ...ITEMS.filter(i=>!i.nl).map(i=>'n-'+i.id)]`);
const routes = [...new Set(keys)].map(k => ({ key: k, path: w0.pathFor(k) }));
first.dom.window.close();

const pages = [];
for (const r of routes) {
  const { dom, errors } = load(r.path);
  const w = dom.window, d = w.document;
  if (errors.length) { console.error('✗', r.path, errors[0]); failed = true; }
  if (w.keyFromPath() !== r.key && r.key !== 'home') { console.error('✗ route mismatch', r.path); failed = true; }
  const main = d.getElementById('main').innerHTML;
  const title = d.title;
  const desc = d.querySelector('meta[name="description"]').content;
  const canon = d.querySelector('link[rel="canonical"]').href;
  let html = tpl.replace(EMPTY_MAIN, () => '<main id="main" tabindex="-1">' + main + '</main>')
    .replace(/<title>[\s\S]*?<\/title>/, () => '<title>' + esc(title) + '</title>')
    .replace(/<meta name="description" content="[^"]*">/, () => '<meta name="description" content="' + esc(desc) + '">')
    .replace(/<link rel="canonical" href="[^"]*">/, () => '<link rel="canonical" href="' + canon + '">')
    .replace(/<meta property="og:title" content="[^"]*">/, () => '<meta property="og:title" content="' + esc(title) + '">')
    .replace(/<meta property="og:description" content="[^"]*">/, () => '<meta property="og:description" content="' + esc(desc) + '">')
    .replace(/<meta property="og:url" content="[^"]*">/, () => '<meta property="og:url" content="' + canon + '">');
  const dir = path.join(OUT, r.path.replace(/^\/|\/$/g, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  pages.push(canon);
  w.close();
}

const today = new Date().toISOString().slice(0, 10);
const pri = u => u === SITE + '/' ? '1.0' : (u.slice(SITE.length).split('/').length === 3 ? '0.8' : '0.6');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [...new Set(pages)].map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${pri(u)}</priority></url>`).join('\n') +
  '\n</urlset>\n');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, '_redirects'), '/index.html  /  301\n/*  /index.html  200\n');
fs.writeFileSync(path.join(OUT, '_headers'), '/img/*\n  Cache-Control: public, max-age=604800\n/files/*\n  Cache-Control: public, max-age=86400\n');

console.log(`built ${pages.length} pages`);
if (failed) { console.error('build finished with errors'); process.exit(1); }
