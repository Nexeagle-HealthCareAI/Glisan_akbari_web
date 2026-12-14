import fs from 'node:fs';
import path from 'node:path';

/**
 * Checks the built pages' structured data (run after npm run build): every page's JSON-LD parses, has no placeholder,
 * and has the types Google expects for its kind of page (the same rules as the CRM's SEO page check).
 */
const dist = path.resolve(process.cwd(), 'dist');
const expected: [RegExp, string[]][] = [
  [/^\/$/, ['Hospital', 'MedicalClinic', 'MedicalOrganization']],
  [/^\/faqs$/, ['FAQPage']],
  [/^\/doctors\/.+/, ['Physician']],
  [/^\/blogs\/.+/, ['MedicalWebPage', 'Article', 'BlogPosting']],
  [/^\/services\/.+/, ['MedicalWebPage', 'MedicalProcedure', 'Service']],
  [/^\/areas\/.+/, ['MedicalWebPage', 'Hospital', 'Physician']],
];

function types(node: unknown, out: Set<string>) {
  if (Array.isArray(node)) { node.forEach((n) => types(n, out)); return; }
  if (!node || typeof node !== 'object') return;
  const t = (node as Record<string, unknown>)['@type'];
  if (typeof t === 'string') out.add(t); else if (Array.isArray(t)) t.forEach((x) => typeof x === 'string' && out.add(x));
  Object.values(node as Record<string, unknown>).forEach((v) => types(v, out));
}

function walk(dir: string, files: string[] = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, files); else if (e.name === 'index.html') files.push(p);
  }
  return files;
}

const problems: string[] = [];
let pages = 0;
for (const file of walk(dist)) {
  const html = fs.readFileSync(file, 'utf-8');
  if (/http-equiv="refresh"/.test(html)) continue; // redirect stubs
  const route = '/' + path.relative(dist, path.dirname(file)).split(path.sep).join('/');
  const r = route === '/.' || route === '/' ? '/' : route;
  if (r === '/preview') continue;
  pages++;
  const found = new Set<string>();
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { types(JSON.parse(m[1]), found); } catch { problems.push(`${r}: JSON-LD does not parse`); }
    if (m[1].includes('[PLACEHOLDER')) problems.push(`${r}: JSON-LD contains a placeholder`);
  }
  const want = expected.find(([rx]) => rx.test(r));
  if (want && !want[1].some((t) => found.has(t))) problems.push(`${r}: missing ${want[1].join(' or ')} (has ${[...found].join(', ') || 'none'})`);
}

if (problems.length) { console.error(`check:schema found ${problems.length} problem(s) in ${pages} pages:\n  ` + problems.join('\n  ')); process.exit(1); }
console.log(`check:schema: ${pages} pages, structured data in order.`);
