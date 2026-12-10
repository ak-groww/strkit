import { test } from 'node:test';
import assert from 'node:assert/strict';
import strkit from './index.js';

const {
  words, camelCase, pascalCase, kebabCase, snakeCase, titleCase,
  slugify, truncate, wordCount, initials, isPalindrome, reverse,
} = strkit;

test('words splits camelCase and separators', () => {
  assert.deepEqual(words('fooBar_baz-qux  QUX'), ['foo', 'Bar', 'baz', 'qux', 'QUX']);
});

test('case conversions', () => {
  assert.equal(camelCase('hello world_test-foo'), 'helloWorldTestFoo');
  assert.equal(pascalCase('hello world'), 'HelloWorld');
  assert.equal(kebabCase('Hello World'), 'hello-world');
  assert.equal(snakeCase('Hello World'), 'hello_world');
  assert.equal(titleCase('hello WORLD again'), 'Hello World Again');
});

test('slugify strips accents and punctuation', () => {
  assert.equal(slugify('  Héllo, World!  '), 'hello-world');
  assert.equal(slugify('Foo Bar Baz', { separator: '_' }), 'foo_bar_baz');
});

test('truncate respects maxLength including omission', () => {
  assert.equal(truncate('hello world', 8), 'hello...');
  assert.equal(truncate('short', 10), 'short');
  assert.equal(truncate('hello world', 8, '…'), 'hello w…');
});

test('truncate throws on bad maxLength', () => {
  assert.throws(() => truncate('x', 2), RangeError);
  assert.throws(() => truncate('x', -1), TypeError);
});

test('wordCount and initials', () => {
  assert.equal(wordCount('the quick brown fox'), 4);
  assert.equal(initials('John Ronald Reuel Tolkien'), 'JRRT');
  assert.equal(initials('John R. Tolkien'), 'JRT');
});

test('isPalindrome ignores case, spaces, punctuation', () => {
  assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
  assert.equal(isPalindrome('hello'), false);
  assert.equal(isPalindrome(''), false);
});

test('reverse is unicode aware', () => {
  assert.equal(reverse('abc'), 'cba');
  assert.equal(reverse('a👍b'), 'b👍a');
});

test('all functions reject non-strings', () => {
  for (const fn of [words, camelCase, pascalCase, kebabCase, snakeCase, titleCase, slugify, wordCount, initials, isPalindrome, reverse]) {
    assert.throws(() => fn(42), TypeError);
    assert.throws(() => fn(null), TypeError);
  }
});
