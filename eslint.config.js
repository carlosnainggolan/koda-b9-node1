import globals from "globals";
import js from "@eslint/js";
import stylistic from '@stylistic/eslint-plugin'
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.js"],
    languageOptions: { globals: globals.node },
    plugins: {
      js,
      "@stylistic": stylistic
    },
    extends: [
      "js/recommended"
    ],
    rules: {
      "@stylistic/keyword-spacing": "warn",
      "no-var": "error",
      "no-cond-assign": "error",
      "no-const-assign": "error",
      "indent": ["error", 2],
      "no-useless-catch": "warn"
    }
  },
]);