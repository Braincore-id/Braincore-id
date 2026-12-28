import { cpSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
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
  // Straight quotes and "--" stay as written in the original articles.
  markdown: { syntaxHighlight: false, processor: satteri({ features: { smartPunctuation: false } }) },
  integrations: [publishRepoDocs],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
