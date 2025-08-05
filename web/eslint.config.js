import { defineConfig } from "eslint/config";
import angular from "@angular-eslint/eslint-plugin";
import template from "@angular-eslint/eslint-plugin-template";
import parser from "@angular-eslint/template-parser";

export default defineConfig([
  {
    files: ["*.ts"],
    plugins: { "@angular-eslint": angular },
    extends: ["plugin:@angular-eslint/recommended", "prettier"]
  },
  {
    files: ["*.html"],
    languageOptions: { parser },
    plugins: { "@angular-eslint/template": template },
    rules: {
      "@angular-eslint/template/eqeqeq": "error",
      "@angular-eslint/template/no-any": "error",
      "@angular-eslint/template/attributes-order": [
        "error",
        {
          alphabetical: false,
          multiline: "one-attribute-per-line",
          singleline: "one-attribute-per-line"
        }
      ]
    }
  }
]);
