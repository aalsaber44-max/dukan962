import test from 'node:test';
import assert from 'node:assert/strict';
import { applyCategoryDefaults } from '../src/utils/categoryDefaults.js';

const defaults = [
  { id: 'tables', name: 'طاولات', isActive: true, order: 2, title: 'عنوان افتراضي' },
  { id: 'shoes', name: 'أحذية', isActive: true, order: 1, title: 'عنوان افتراضي' },
];

test('uses local defaults when Firestore has no categories', () => {
  assert.deepEqual(applyCategoryDefaults([], defaults), [defaults[1], defaults[0]]);
});

test('fills missing fields locally while preserving edits and filtering hidden categories', () => {
  const result = applyCategoryDefaults([
    { id: 'tables', name: 'طاولات معدلة', isActive: true, order: 5 },
    { id: 'shoes', name: 'أحذية', isActive: false, order: 1 },
    { id: 'custom', name: 'مخصص', isActive: true, order: 3 },
  ], defaults);

  assert.deepEqual(result.map(({ id }) => id), ['custom', 'tables']);
  assert.equal(result[1].name, 'طاولات معدلة');
  assert.equal(result[1].title, 'عنوان افتراضي');
});
