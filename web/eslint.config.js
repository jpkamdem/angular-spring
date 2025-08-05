import { defineConfig } from "eslint/config";
import globals from "globals";
import js from "@eslint/js";

export default defineConfig([
  { files: ["**/*.js", "**/*.ts", "**/*.html"], languageOptions: { globals: globals.browser } },
  { files: ["**/*.js", "**/*.ts", "**/*.html"], plugins: { js }, extends: ["js/recommended"] },
]);
