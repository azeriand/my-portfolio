import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Node build scripts (CommonJS, run with `node`).
    "scripts/**",
  ]),
  {
    // The site is a static export with `images.unoptimized`, so next/image would add
    // nothing over <img>. Images carry explicit width/height (or aspect-ratio) instead.
    rules: { "@next/next/no-img-element": "off" },
  },
]);

export default eslintConfig;
