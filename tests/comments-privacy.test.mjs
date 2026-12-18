import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
// Loaded here so `npm run build` runs these cases without editing package.json
// (that script line is also changed on the open share-image pull request).
import './post-end-matter.test.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const { outputFiles } = await build({
  stdin: {
    contents: "export { default as handle } from './netlify/functions/comments.ts'; export { records } from '@netlify/blobs';",
    resolveDir: root,
  },
  bundle: true, format: 'esm', platform: 'node', write: false,
  plugins: [{
    name: 'in-memory-netlify-blobs',
    setup(builder) {
      builder.onResolve({ filter: /^@netlify\/blobs$/ }, () => ({ path: 'blobs', namespace: 'comment-test' }));
      builder.onLoad({ filter: /^blobs$/, namespace: 'comment-test' }, () => ({
        contents: 'export const records = new Map(); export const getStore = () => ({ get: async key => structuredClone(records.get(key) ?? null), setJSON: async (key, value) => { records.set(key, structuredClone(value)); } });',
        loader: 'js',
      }));
    },
  }],
});
const { handle, records } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));
const url = 'https://example.test/api/comments';
const publicComment = { id: 'legacy-1', name: 'Test User', text: 'Good post.', timestamp: '2026-01-01T00:00:00Z' };

test('legacy comments return only the explicit public fields', async () => {
  records.set('comments:legacy', [{ ...publicComment, thoughtId: 'legacy', ip: '192.0.2.10', moderationNote: 'private fixture' }]);
  const response = await handle(new Request(url + '?thoughtId=legacy'), { ip: '192.0.2.20' });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { comments: [publicComment] });
  assert.equal(records.get('comments:legacy')[0].ip, '192.0.2.10');
});

test('new comments do not store IP addresses on the comment record', async () => {
  const response = await handle(new Request(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ thoughtId: 'new', name: ' Test User ', text: ' Thanks! ' }),
  }), { ip: '192.0.2.30' });
  assert.equal(response.status, 201);
  const { comment } = await response.json();
  assert.deepEqual(comment, { id: comment.id, name: 'Test User', text: 'Thanks!', timestamp: comment.timestamp });
  assert.deepEqual(records.get('comments:new'), [{ ...comment, thoughtId: 'new' }]);
  const fetched = await handle(new Request(url + '?thoughtId=new'), { ip: '192.0.2.20' });
  assert.deepEqual(await fetched.json(), { comments: [comment] });
});
