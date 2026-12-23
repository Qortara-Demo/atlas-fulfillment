import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitByStock } from '../src/split.mjs';

const lines = [{ id: 'atlas-mug', quantity: 3 }, { id: 'atlas-tote', quantity: 1 }];

test('everything leaves at once when stock covers it', () => {
  assert.deepEqual(splitByStock(lines, { 'atlas-mug': 3, 'atlas-tote': 5 }), { now: lines, later: [] });
});

test('what is missing waits, and nothing is lost', () => {
  const { now, later } = splitByStock(lines, { 'atlas-mug': 1 });
  assert.deepEqual(now, [{ id: 'atlas-mug', quantity: 1 }]);
  assert.deepEqual(later, [{ id: 'atlas-mug', quantity: 2 }, { id: 'atlas-tote', quantity: 1 }]);
});
