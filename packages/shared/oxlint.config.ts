import { defineConfig } from "oxlint";

// oxlint-disable-next-line typescript/ban-ts-comment
// @ts-expect-error
import baseConfig from "../../oxlint.config.ts";

export default defineConfig({
  extends: [baseConfig],
  plugins: ["node"],
});
