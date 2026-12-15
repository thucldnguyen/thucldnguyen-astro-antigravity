import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { substackSubscribeUrl } from '../src/utils/substackSignup.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

function configuredSubstackUrl() {
  const source = readFileSync(path.join(root, 'src/consts.ts'), 'utf8');
  const match = source.match(/export const SUBSTACK_URL\s*=\s*(['"])([\s\S]*?)\1/);
  assert.ok(match, 'SUBSTACK_URL must be a string literal in src/consts.ts');
  return match[2];
}

function htmlFiles(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...htmlFiles(full));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

test('empty and invalid publication URLs hide the signup', () => {
  for (const value of ['', '   ', 'not a url', 'javascript:alert(1)', 'mailto:a@b.com', 'https://user:pass@example.substack.com']) {
    assert.equal(substackSubscribeUrl(value), null);
  }
});

test('a publication home becomes the Substack subscribe page', () => {
  assert.equal(
    substackSubscribeUrl('https://example.substack.com'),
    'https://example.substack.com/subscribe',
  );
  assert.equal(
    substackSubscribeUrl('https://example.substack.com/'),
    'https://example.substack.com/subscribe',
  );
  assert.equal(
    substackSubscribeUrl('https://example.substack.com/embed'),
    'https://example.substack.com/subscribe',
  );
  assert.equal(
    substackSubscribeUrl('  http://letters.example.com/subscribe?utm=1  '),
    'http://letters.example.com/subscribe',
  );
});

test('built pages follow the Substack config', (t) => {
  const blogDir = path.join(root, 'dist/blog');
  if (!existsSync(blogDir)) {
    t.skip('dist/blog is produced by npm run build');
    return;
  }

  const posts = htmlFiles(blogDir).filter((file) => path.relative(blogDir, file) !== 'index.html');
  assert.ok(posts.length > 0, 'expected built blog posts');

  const subscribeUrl = substackSubscribeUrl(configuredSubstackUrl());
  for (const file of posts) {
    const html = readFileSync(file, 'utf8');
    const cardAt = html.indexOf('id="post-author-card"');
    assert.ok(cardAt !== -1, file);
    const cardEnd = html.indexOf('</aside>', cardAt);
    assert.ok(cardEnd !== -1, file);
    const card = html.slice(cardAt, cardEnd);
    assert.match(card, /AI-first Senior Product Manager at Axon/, file);
    assert.match(card, /href="\/about\/"/, file);
    assert.match(card, /href="https:\/\/linkedin\.com\/in\/thucldnguyen"/, file);
    assert.match(card, /href="https:\/\/x\.com\/thucldnguyen"/, file);
    assert.match(card, /class="[^"]*no-lightbox/, file);
    if (subscribeUrl) {
      assert.match(html, /id="newsletter-signup"/, file);
      assert.match(html, new RegExp(`action="${subscribeUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`), file);
      assert.match(html, /method="get"/, file);
      assert.match(html, /name="email"/, file);
    } else {
      assert.doesNotMatch(html, /id="newsletter-signup"/, file);
      assert.doesNotMatch(html, /action="https?:\/\/[^"]+\/subscribe"/, file);
    }
  }

  const thoughtsDir = path.join(root, 'dist/thoughts');
  for (const file of htmlFiles(thoughtsDir)) {
    const html = readFileSync(file, 'utf8');
    assert.doesNotMatch(html, /id="post-author-card"/, file);
    assert.doesNotMatch(html, /id="newsletter-signup"/, file);
  }

  const about = path.join(root, 'dist/about/index.html');
  if (existsSync(about)) {
    const html = readFileSync(about, 'utf8');
    assert.doesNotMatch(html, /id="post-author-card"/);
    assert.doesNotMatch(html, /id="newsletter-signup"/);
  }
});
