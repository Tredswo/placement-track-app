import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

// These cases are rejected before reaching the database, so no MongoDB is needed.
let server, base;
before(() => { server = app.listen(0); base = `http://localhost:${server.address().port}/api`; });
after(() => server.close());

const send = (path, method, body) =>
  fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body });

test('rejects missing company and role', async () => {
  const res = await send('/applications', 'POST', '{}');
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /Company is required/);
});
test('rejects unknown status', async () => {
  const res = await send('/applications', 'POST', '{"company":"A","role":"B","status":"Nope"}');
  assert.equal(res.status, 400);
});
test('rejects malformed id', async () => {
  assert.equal((await send('/applications/123', 'DELETE')).status, 400);
});
test('rejects malformed JSON', async () => {
  assert.equal((await send('/applications', 'POST', '{bad')).status, 400);
});
test('unknown route is 404', async () => {
  assert.equal((await send('/nope', 'GET')).status, 404);
});
