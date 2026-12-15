import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { join } from 'node:path';
const rawUrl = process.env.DESTINATION_URL?.trim();
if (!rawUrl) throw new Error('Destination URL is required.');
let destination;
try { destination = new URL(rawUrl); } catch { throw new Error('Enter a valid absolute URL.'); }
if (!['http:', 'https:'].includes(destination.protocol)) throw new Error('Only http and https URLs are allowed.');
const supplied = process.env.SHORT_CODE?.trim();
if (supplied && !/^[A-Za-z0-9][A-Za-z0-9-]{0,39}$/.test(supplied)) throw new Error('Short code must be 1–40 letters, numbers, or hyphens, and start with a letter or number.');
const file = join('links', 'links.json');
const links = JSON.parse(await readFile(file, 'utf8'));
let code = supplied || randomBytes(4).toString('hex');
if (links.some(item => item.code.toLowerCase() === code.toLowerCase())) throw new Error(`Short code "${code}" already exists.`);
links.push({ code, url: destination.href });
links.sort((a, b) => a.code.localeCompare(b.code));
await writeFile(file, `${JSON.stringify(links, null, 2)}\n`);
const safeUrl = destination.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
await mkdir(code, { recursive: true });
await writeFile(join(code, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${safeUrl}"><link rel="canonical" href="${safeUrl}"><title>Redirecting…</title></head><body><p>Redirecting to <a href="${safeUrl}">${safeUrl}</a>…</p><script>location.replace(${JSON.stringify(destination.href)})</script></body></html>
`);
console.log(`Added ${code} → ${destination.href}`);
