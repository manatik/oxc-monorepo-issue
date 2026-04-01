import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: [
    "/.idea",
    "/.vscode",
    "/*.iml",
    "/.coverage",
    "/.npm-cache",
    "/.jest-cache",
    "/.DS_Store",
    "/packages/*/node_modules",
    "/packages/**/build",
    "**/*.scss.d.ts",
    "package-lock.json",
    "/packages/*/package-lock.json",
    "/dist",
    "/coverage",
    "**/node_modules/**",
    "**/dist/",
    "**/build/",
    "**/dist",
    "**/.idea",
    "**/.nx",
    "**/*.config.js",
    "**/*.config.mjs",
    "jest.setup.ts"
  ],
  printWidth: 120,
  tabWidth: 2,
  arrowParens: "avoid",
  singleQuote: false,
  semi: true,
  trailingComma: "none",
  sortImports: {
    newlinesBetween: true,
    groups: ["builtin", "type", "external", "internal", "parent", "sibling", "index"],
    order: "asc"
  }
});
