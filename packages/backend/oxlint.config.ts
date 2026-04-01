import { defineConfig } from "oxlint";

// oxlint-disable-next-line typescript/ban-ts-comment
// @ts-expect-error
import baseConfig from "../../oxlint.config.ts";

export default defineConfig({
  extends: [baseConfig],
  plugins: ["node"],
  ignorePatterns: ["oxlint.config.ts", "jest.config.js", "jest.setup.ts"],
  rules: {
    "no-console": "warn",
  },
  // overrides: [
  //   {
  //     files: ["**/*.ts"],
  //     plugins: ["node", "jest", "typescript"],
  //     rules: {
  //       "no-console": "warn",
  //     }
  //   }
  // ]
});
