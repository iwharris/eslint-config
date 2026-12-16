# Changelog

## [2.0.0](https://github.com/iwharris/eslint-config/compare/v1.1.0...v2.0.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* the package now exports a flat config array. Consumers need ESLint 9 or 10 and an eslint.config.js; .eslintrc "extends" no longer works. Plugins are now regular dependencies, and prettier and typescript are peer dependencies.

### Features

* move to ESLint flat config (ESLint 9/10, typescript-eslint 8, Prettier 3) ([2b5d07f](https://github.com/iwharris/eslint-config/commit/2b5d07f76e5dacdec76d5fb3f99b21593d63eecf))
