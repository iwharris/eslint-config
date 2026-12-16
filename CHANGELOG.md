# Changelog

## [2.0.1](https://github.com/iwharris/eslint-config/compare/v2.0.0...v2.0.1) (2026-12-16)


### Bug Fixes

* publish only the built config ([7103728](https://github.com/iwharris/eslint-config/commit/710372863e809dbe5dcfcd0c20e843868ccdd73a))
* publish only the built config ([3f888b0](https://github.com/iwharris/eslint-config/commit/3f888b0ef76547754f484a77eea87ede8553ed14))

## [2.0.0](https://github.com/iwharris/eslint-config/compare/v1.1.0...v2.0.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* the package now exports a flat config array. Consumers need ESLint 9 or 10 and an eslint.config.js; .eslintrc "extends" no longer works. Plugins are now regular dependencies, and prettier and typescript are peer dependencies.

### Features

* move to ESLint flat config (ESLint 9/10, typescript-eslint 8, Prettier 3) ([2b5d07f](https://github.com/iwharris/eslint-config/commit/2b5d07f76e5dacdec76d5fb3f99b21593d63eecf))
