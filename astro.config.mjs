import { cpSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

// The old site published the whole repo root, so these docs stayed reachable by URL.
const publishRepoDocs = {
  name: "publish-repo-docs",
  hooks: {
    "astro:build:done": ({ dir }) => {
      for (const path of ["README.md", "LICENSE", "specification"]) {
        cpSync(fileURLToPath(new URL(path, import.meta.url)), fileURLToPath(new URL(path, dir)), { recursive: true });
      }
    },
  },
};

export default defineConfig({
  site: "https://braincore.id",
  output: "static",
  trailingSlash: "never",
  compressHTML: false,
  build: { format: "preserve", inlineStylesheets: "never" },
  markdown: { syntaxHighlight: false },
  integrations: [publishRepoDocs],
});
