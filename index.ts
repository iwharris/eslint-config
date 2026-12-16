import type { Linter } from "eslint";
import globals from "globals";
import tseslint from "typescript-eslint";
import prettierRecommended from "eslint-plugin-prettier/recommended";

const eslintConfig: Linter.Config[] = [
  ...(tseslint.configs.recommended as Linter.Config[]),
  prettierRecommended as Linter.Config,
  {
    languageOptions: {
      ecmaVersion: 2019,
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.commonjs,
        ...globals.es2015,
      },
    },
    rules: {
      "prettier/prettier": "warn",
      "no-unused-vars": "error",
      "@typescript-eslint/explicit-function-return-type": 0,
      "@typescript-eslint/no-explicit-any": 0,
      "@typescript-eslint/no-use-before-define": 0,
      "@typescript-eslint/no-inferrable-types": 0,
    },
  },
];

export = eslintConfig;
