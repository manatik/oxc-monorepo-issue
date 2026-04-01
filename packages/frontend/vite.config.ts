import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsPaths from "vite-tsconfig-paths";

// https://vitejs.dev/config/
export default defineConfig({
  root: __dirname,
  cacheDir: "../../node_modules/.vite/packages/frontend",
  publicDir: "./public",
  build: {
    target: "chrome89",
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true
    },
    outDir: "../../dist/frontend"
  },
  preview: {
    port: +(process.env.FE_PORT ?? 0),
    host: "0.0.0.0"
  },
  server: {
    port: +(process.env.FE_PORT ?? 0),
    host: "0.0.0.0"
  },
  plugins: [react(), tsPaths({ root: "../.." })]
});
