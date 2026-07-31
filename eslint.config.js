import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  { ignores: ["dist/", "coverage/", "node_modules/", "generated/"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ["src/frontend/**/*.{ts,tsx}"], languageOptions: { globals: globals.browser }, plugins: { "react-hooks": reactHooks }, rules: { ...reactHooks.configs.recommended.rules, "react-hooks/set-state-in-effect": "off", "react-hooks/exhaustive-deps": "off" } },
  { files: ["src/backend/**/*.ts", "tests/**/*.ts"], languageOptions: { globals: globals.node } },
];
