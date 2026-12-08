import test from 'node:test';
import assert from 'node:assert/strict';
import { PayloadTooLargeError, readLimitedJsonBody } from '../worker/requestBody.js';

const makeRequest = (body, headers = {}) => new Request('https://local/api/chat', {
  method: 'POST',
  headers: { 'content-type': 'application/json', ...Object.fromEntries(new Headers(headers)) },
  body,
});

test('reads JSON within the byte limit', async () => {
  assert.deepEqual(await readLimitedJsonBody(makeRequest('{"message":"ok"}'), 64), { message: 'ok' });
});

test('rejects an oversized body even when no content length is supplied', async () => {
  const request = makeRequest(JSON.stringify({ message: 'x'.repeat(100) }));
  await assert.rejects(readLimitedJsonBody(request, 32), PayloadTooLargeError);
});

test('rejects an oversized declared content length before reading', async () => {
  const request = makeRequest('{"message":"ok"}', { 'content-length': '1000' });
  await assert.rejects(readLimitedJsonBody(request, 32), PayloadTooLargeError);
});
