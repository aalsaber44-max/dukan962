import test from 'node:test';
import assert from 'node:assert/strict';
import { hasAdminRole } from '../src/utils/adminAuthorization.js';

test('grants admin UI access only for a trusted boolean admin claim', () => {
  assert.equal(hasAdminRole({ admin: true }), true);
  assert.equal(hasAdminRole({ admin: false }), false);
  assert.equal(hasAdminRole({ admin: 'true' }), false);
  assert.equal(hasAdminRole({ role: 'admin' }), false);
  assert.equal(hasAdminRole(null), false);
});
