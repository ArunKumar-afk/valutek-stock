import { spawnSync } from 'node:child_process';
import { existsSync, copyFileSync, mkdirSync } from 'node:fs';

const r = spawnSync('npx', ['next', 'build'], { stdio: 'inherit', shell: true, env: { ...process.env, NEXT_EXPORT: '1' } });
if (r.status) process.exit(r.status);

// Plain static hosts resolve /contact to the contact/ folder, which only holds Next data files.
// Give every page folder an index.html so /contact and /contact.html both work.
for (const page of ['about', 'product', 'contact', 'who-we-serve', 'security', 'blog', 'blog-post']) {
  const src = `out/${page}.html`;
  if (!existsSync(src)) continue;
  mkdirSync(`out/${page}`, { recursive: true });
  copyFileSync(src, `out/${page}/index.html`);
}
