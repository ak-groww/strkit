# strkit

A tiny, zero-dependency string utility toolkit for JavaScript/TypeScript.
Case conversion, slugify, truncate, and more — with strict input validation.

## Install

```bash
npm install strkit
```

## Usage

```js
import { camelCase, slugify, truncate } from 'strkit';

camelCase('hello world_test-foo'); // 'helloWorldTestFoo'
slugify('  Héllo, World!  ');      // 'hello-world'
truncate('hello world', 8);        // 'hello...'
```

CommonJS is supported via the `exports` default fallback:

```js
const { kebabCase } = require('strkit');
```

## API

All functions throw a `TypeError` if the first argument is not a string.

| Function | Example |
|---|---|
| `words(input)` | `'fooBar_baz'` → `['foo', 'Bar', 'baz']` |
| `camelCase(input)` | `'hello world'` → `'helloWorld'` |
| `pascalCase(input)` | `'hello world'` → `'HelloWorld'` |
| `kebabCase(input)` | `'Hello World'` → `'hello-world'` |
| `snakeCase(input)` | `'Hello World'` → `'hello_world'` |
| `titleCase(input)` | `'hello WORLD'` → `'Hello World'` |
| `slugify(input, {separator})` | `'  Héllo, World!  '` → `'hello-world'` |
| `truncate(input, maxLength, omission?)` | `'hello world', 8` → `'hello...'` |
| `wordCount(input)` | `'the quick fox'` → `3` |
| `initials(input)` | `'John R. Tolkien'` → `'JRT'` |
| `isPalindrome(input)` | `'A man, a plan…'` → `true` |
| `reverse(input)` | `'a👍b'` → `'b👍a'` (Unicode-aware) |

## License

MIT
