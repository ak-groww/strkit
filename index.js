/**
 * strkit — tiny, zero-dependency string utilities.
 * Every function validates its input and throws a TypeError on non-strings.
 */

/** @private */
function assertString(value, name = 'value') {
  if (typeof value !== 'string') {
    throw new TypeError(`strkit: expected ${name} to be a string, got ${typeof value}`);
  }
}

/** @private */
function assertUint(value, name = 'value') {
  if (!Number.isInteger(value) || value < 0) {
    throw new TypeError(`strkit: expected ${name} to be a non-negative integer`);
  }
}

/**
 * Split any string into words, handling camelCase, separators and spaces.
 * "fooBar_baz-qux  QUX" -> ["foo", "Bar", "baz", "qux", "QUX"]
 * @param {string} input
 * @returns {string[]}
 */
export function words(input) {
  assertString(input, 'input');
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean);
}

/**
 * "hello world" -> "helloWorld"
 * @param {string} input
 * @returns {string}
 */
export function camelCase(input) {
  assertString(input, 'input');
  return words(input)
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join('');
}

/**
 * "hello world" -> "HelloWorld"
 * @param {string} input
 * @returns {string}
 */
export function pascalCase(input) {
  assertString(input, 'input');
  return words(input)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join('');
}

/**
 * "hello world" -> "hello-world"
 * @param {string} input
 * @returns {string}
 */
export function kebabCase(input) {
  assertString(input, 'input');
  return words(input).map((w) => w.toLowerCase()).join('-');
}

/**
 * "hello world" -> "hello_world"
 * @param {string} input
 * @returns {string}
 */
export function snakeCase(input) {
  assertString(input, 'input');
  return words(input).map((w) => w.toLowerCase()).join('_');
}

/**
 * "hello world" -> "Hello World"
 * @param {string} input
 * @returns {string}
 */
export function titleCase(input) {
  assertString(input, 'input');
  return words(input)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

/**
 * URL-safe slug: "  Héllo, World!  " -> "hello-world"
 * @param {string} input
 * @param {{separator?: string}} [options]
 * @returns {string}
 */
export function slugify(input, { separator = '-' } = {}) {
  assertString(input, 'input');
  assertString(separator, 'separator');
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // strip diacritics
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/ /g, separator);
}

/**
 * Truncate to a maximum length, appending an omission marker ("..." by default).
 * @param {string} input
 * @param {number} maxLength - includes the omission marker
 * @param {string} [omission='...']
 * @returns {string}
 */
export function truncate(input, maxLength, omission = '...') {
  assertString(input, 'input');
  assertUint(maxLength, 'maxLength');
  assertString(omission, 'omission');
  if (maxLength < omission.length) {
    throw new RangeError('strkit: maxLength must be >= omission.length');
  }
  if (input.length <= maxLength) return input;
  return input.slice(0, maxLength - omission.length) + omission;
}

/**
 * Count words in a string.
 * @param {string} input
 * @returns {number}
 */
export function wordCount(input) {
  assertString(input, 'input');
  return words(input).length;
}

/**
 * Extract initials: "John Ronald Reuel Tolkien" -> "JRT"
 * @param {string} input
 * @returns {string}
 */
export function initials(input) {
  assertString(input, 'input');
  return words(input)
    .map((w) => w[0].toUpperCase())
    .join('');
}

/**
 * Check palindrome ignoring case, spaces and punctuation.
 * @param {string} input
 * @returns {boolean}
 */
export function isPalindrome(input) {
  assertString(input, 'input');
  const normalized = input.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (normalized.length === 0) return false;
  for (let i = 0, j = normalized.length - 1; i < j; i++, j--) {
    if (normalized[i] !== normalized[j]) return false;
  }
  return true;
}

/**
 * Reverse a string (Unicode-aware via code points).
 * @param {string} input
 * @returns {string}
 */
export function reverse(input) {
  assertString(input, 'input');
  return [...input].reverse().join('');
}

export default {
  words,
  camelCase,
  pascalCase,
  kebabCase,
  snakeCase,
  titleCase,
  slugify,
  truncate,
  wordCount,
  initials,
  isPalindrome,
  reverse,
};
