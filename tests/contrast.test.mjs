import assert from 'node:assert/strict';
import test from 'node:test';

import { contrastRatio, hexToRgb, relativeLuminance } from '../scripts/contrast.mjs';

test('expands short hex colors', () => {
  assert.deepEqual(hexToRgb('#abc'), { r: 170, g: 187, b: 204 });
});

test('computes known black-on-white contrast', () => {
  assert.equal(Number(contrastRatio('#000000', '#ffffff').toFixed(2)), 21);
});

test('is symmetric', () => {
  assert.equal(contrastRatio('#005bd8', '#ffffff'), contrastRatio('#ffffff', '#005bd8'));
});

test('rejects alpha and non-hex input rather than pretending to composite', () => {
  assert.throws(() => relativeLuminance('#ffffff80'), /Unsupported color/);
  assert.throws(() => relativeLuminance('white'), /Unsupported color/);
});
