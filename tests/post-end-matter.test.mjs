import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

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

function assertNoNewsletterSignup(html, label) {
  assert.doesNotMatch(html, /id="newsletter-signup"/, label);
  assert.doesNotMatch(html, /id="newsletter-email"/, label);
  assert.doesNotMatch(html, /Get new posts by email/, label);
  assert.doesNotMatch(html, /opens Substack/i, label);
  assert.doesNotMatch(html, /substack\.com\/subscribe/i, label);
  assert.doesNotMatch(html, /action="https?:\/\/[^"]+\/subscribe"/, label);
}

test('built blog posts end with the author card and no newsletter signup', (t) => {
  const blogDir = path.join(root, 'dist/blog');
  if (!existsSync(blogDir)) {
    t.skip('dist/blog is produced by npm run build');
    return;
  }

  const posts = htmlFiles(blogDir).filter((file) => path.relative(blogDir, file) !== 'index.html');
  assert.ok(posts.length > 0, 'expected built blog posts');

  for (const file of posts) {
    const html = readFileSync(file, 'utf8');
    const cardAt = html.indexOf('id="post-author-card"');
    assert.ok(cardAt !== -1, file);
    const cardEnd = html.indexOf('</aside>', cardAt);
    assert.ok(cardEnd !== -1, file);
    const card = html.slice(cardAt, cardEnd);
    assert.match(card, /<img\b/, file);
    assert.match(card, /alt="Thuc Nguyen"/, file);
    assert.match(card, /class="[^"]*no-lightbox/, file);
    assert.match(card, /AI-first Senior Product Manager at Axon/, file);
    assert.match(card, /href="\/about\/"/, file);
    assert.match(card, /href="https:\/\/linkedin\.com\/in\/thucldnguyen"/, file);
    assert.match(card, /href="https:\/\/x\.com\/thucldnguyen"/, file);
    assertNoNewsletterSignup(html, file);
  }

  const thoughtsDir = path.join(root, 'dist/thoughts');
  for (const file of htmlFiles(thoughtsDir)) {
    const html = readFileSync(file, 'utf8');
    assert.doesNotMatch(html, /id="post-author-card"/, file);
    assertNoNewsletterSignup(html, file);
  }

  const about = path.join(root, 'dist/about/index.html');
  if (existsSync(about)) {
    const html = readFileSync(about, 'utf8');
    assert.doesNotMatch(html, /id="post-author-card"/);
    assertNoNewsletterSignup(html, about);
  }
});
