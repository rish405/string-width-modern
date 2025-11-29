import test from 'node:test';
import assert from 'node:assert/strict';
import { stringWidth } from '../dist/index.js';

test('ASCII', () => {
  assert.equal(stringWidth('hello'), 5);
});

test('Combining mark', () => {
  assert.equal(stringWidth('e\u0301'), 1);
  assert.equal(stringWidth('\u0301'), 0);
});

test('CJK wide', () => {
  assert.equal(stringWidth('こんにちは'), 10);
  assert.equal(stringWidth('漢字'), 4);
  assert.equal(stringWidth('한글'), 4);
});

test('Emoji single', () => {
  assert.equal(stringWidth('🙂'), 2);
  assert.equal(stringWidth('👍'), 2);
});

test('Emoji ZWJ sequences', () => {
  assert.equal(stringWidth('👨‍👩‍👧‍👦'), 2);
  assert.equal(stringWidth('👩‍❤️‍💋‍👩'), 2);
});

test('Emoji with skin tone', () => {
  assert.equal(stringWidth('👍🏻'), 2);
});

test('Flag sequences', () => {
  assert.equal(stringWidth('🇺🇸'), 2);
  assert.equal(stringWidth('🇯🇵'), 2);
});

test('Variation selector', () => {
  assert.equal(stringWidth('✌️'), 2);
  assert.equal(stringWidth('✌'), 1);
});

test('Surrogate pairs symbols', () => {
  assert.equal(stringWidth('𝟘'), 1);
});
