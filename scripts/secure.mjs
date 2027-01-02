// Runs after `next build` and locks the finished pages down. Node only, no packages.
//
// 1. Gives every HTML page its own Content-Security-Policy. A static Next.js export keeps its start-up
//    data in inline <script> tags, so each page allows exactly the scripts it contains, by SHA-256 hash,
//    and no others. Nothing may be loaded from another site, and forms cannot post anywhere.
// 2. Writes out/_headers with the protections that only work as real headers. Cloudflare Pages reads
//    that file. GitHub Pages ignores it, which is why the policy is also in the page itself.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'out';
// The one outside address a page may talk to: the AI chat.
const CHAT = new URL(process.env.NEXT_PUBLIC_CHAT_URL || 'https://demo-chat-preview.alecit-b101.workers.dev').origin;
// The Alectronic Solutions portfolio shows the demos in a preview window. Nobody else may frame them.
const FRAMES = "'self' https://alectronicsolutions.com https://www.alectronicsolutions.com";

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : name.endsWith('.html') ? [path] : [];
  });
const sha = (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;

function policy(html) {
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    // JSON data blocks never run, so they need no hash.
    if (body && !/type=["']application\/(ld\+)?json["']/.test(attrs)) hashes.add(sha(body));
  }
  return [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`,
    // React and next/font write style attributes, which cannot be hashed.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "media-src 'self' blob:",
    "font-src 'self' data:",
    `connect-src 'self' ${CHAT}`,
    "form-action 'none'",
    "frame-src 'none'",
    "worker-src 'self' blob:",
    "base-uri 'self'",
    "object-src 'none'",
  ].join('; ');
}

const pages = files(OUT);
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  if (/http-equiv="Content-Security-Policy"/i.test(html)) throw new Error(`${file} already has a policy. Build again first.`);
  // An inline onclick="" would be blocked by the policy, so stop the build instead of shipping a dead button.
  const handler = html.replace(/<script[\s\S]*?<\/script>/g, '').match(/<[a-z][^>]*\son[a-z]+=/i);
  if (handler) throw new Error(`${file} has an inline event handler: ${handler[0].slice(0, 120)}`);
  // First in <head>, ahead of every script it governs. The charset has to sit in the first 1024 bytes.
  const head = html.match(/<head[^>]*>/);
  if (!head) throw new Error(`No <head> in ${file}`);
  const at = head.index + head[0].length;
  writeFileSync(
    file,
    `${html.slice(0, at)}<meta charset="utf-8"/><meta http-equiv="Content-Security-Policy" content="${policy(html)}"/>${html.slice(at)}`,
  );
}

const own = existsSync('public/_headers') ? readFileSync('public/_headers', 'utf8').trim() : '';
writeFileSync(
  join(OUT, '_headers'),
  `/*
  Content-Security-Policy: frame-ancestors ${FRAMES}; base-uri 'self'; object-src 'none'; form-action 'none'
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Robots-Tag: noindex, nofollow
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
${own ? `\n${own}\n` : ''}`,
);
console.log(`secure: policy added to ${pages.length} pages, headers written`);
