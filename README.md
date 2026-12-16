# eslint-config
Personal eslint config

Requires ESLint 9 or 10 (flat config), Prettier 3 and Node.js 20.19+.

## Installation and usage

```bash
npm install --save-dev @iwharris/eslint-config eslint prettier typescript
```

Create `eslint.config.js`:

```js
module.exports = require("@iwharris/eslint-config");
```

Or extend it with your own settings:

```js
const iwharris = require("@iwharris/eslint-config");

module.exports = [
    ...iwharris,
    {
        rules: {
            // overrides
        },
    },
];
```

Version 1.x of this package uses the legacy `.eslintrc` format and works with ESLint 6 to 8.
