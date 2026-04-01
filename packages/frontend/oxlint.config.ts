import { defineConfig } from "oxlint";

// oxlint-disable-next-line typescript/ban-ts-comment
// @ts-expect-error
import baseConfig from "../../oxlint.config.ts";

export default defineConfig({
  extends: [baseConfig],
  env: {
    builtin: true,
    browser: true
  },
  globals: {},
  ignorePatterns: ["**/public/**", "*.config.ts", "*.config.mjs"],
  plugins: ["react", "react-perf"],
  rules: {
    "import/no-unassigned-import": "off",
  }
});
