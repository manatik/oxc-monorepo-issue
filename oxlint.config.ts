import { defineConfig } from "oxlint";

export default defineConfig({
  categories: {
    correctness: "error",
    nursery: "off",
    pedantic: "off",
    perf: "warn",
    restriction: "off",
    style: "off",
    suspicious: "error"
  },
  env: {
    builtin: true
  },
  settings: {},
  ignorePatterns: ["**/node_modules/**", "**/dist/", "**/build/", "**/.idea", "**/.nx"],
  plugins: ["eslint", "unicorn", "typescript", "import", "promise", "oxc"],
  rules: {
    "eslint/no-console": "error",
    "import/no-unassigned-import": "error"
  }
});
