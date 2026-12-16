// Checks every link in the roadmap files and prints only the ones that fail.
// Run with: npm run links
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'content/roadmaps';
const found = new Map<string, Set<string>>();
for (const dir of readdirSync(root)) {
  for (const file of ['roadmap.yaml', 'resources.yaml']) {
    let text = '';
    try { text = readFileSync(join(root, dir, file), 'utf8'); } catch { continue; }
    for (const m of text.matchAll(/https?:\/\/[^\s"'<>]+/g)) {
      const url = m[0].replace(/[),.;]+$/, '');
      if (!found.has(url)) found.set(url, new Set());
      found.get(url)!.add(dir);
    }
  }
}

const headers = { 'user-agent': 'Mozilla/5.0 (compatible; study-flow-link-check)', accept: 'text/html,*/*' };
async function check(url: string): Promise<string | null> {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, { method, headers, redirect: 'follow', signal: AbortSignal.timeout(20000) });
      if (res.ok) return null;
      if (method === 'GET') return `HTTP ${res.status}`;
    } catch (e) {
      if (method === 'GET') return (e as Error).name === 'TimeoutError' ? 'timed out' : `no answer (${(e as Error).message})`;
    }
  }
  return 'failed';
}

const urls = [...found.keys()];
const failures: { url: string; why: string }[] = [];
let next = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    const why = await check(url);
    if (why) failures.push({ url, why });
  }
}));

const blocked = failures.filter((f) => /HTTP (401|403|429)/.test(f.why));
const broken = failures.filter((f) => !blocked.includes(f));
const show = (list: typeof failures) => {
  for (const f of list.sort((a, b) => a.url.localeCompare(b.url)))
    console.log(`  ${f.why.padEnd(12)} ${f.url}  (${[...found.get(f.url)!].join(', ')})`);
};
console.log(`Checked ${urls.length} links.`);
if (broken.length) { console.log(`\nBroken (${broken.length}):`); show(broken); }
if (blocked.length) { console.log(`\nRefused the checker, open by hand (${blocked.length}):`); show(blocked); }
if (!failures.length) console.log('All links work.');
process.exit(broken.length ? 1 : 0);
