// @ts-check
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

import { defineConfig } from "astro/config";

import react from "@astrojs/react";

import tailwindcss from "@tailwindcss/vite";

const FILE_PATHS = /(?<=["'(])\/[\w./-]+\.\w+/g;
const ONLINE_ONLY = ["/sitemap.xml", "/sw.js"];

/**
 * Writes sw.js with the list of files the search page needs offline.
 *
 * @returns {import("astro").AstroIntegration}
 */
function offlineSearch() {
  return {
    name: "offline-search",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        /** @param {string} path */
        const read = (path) => readFile(new URL(`.${path}`, dir));
        const paths = new Set(["/search/"]);
        const hash = createHash("sha256");

        for (const path of paths) {
          const content = await read(
            path.endsWith("/") ? `${path}index.html` : path,
          );
          hash.update(content);
          if (!/(\/|\.css|\.json)$/.test(path)) continue;

          const found = content.toString().match(FILE_PATHS) ?? [];
          found
            .filter((file) => !ONLINE_ONLY.includes(file))
            .forEach((file) => paths.add(file));
        }

        const source = await readFile(
          new URL("./src/scripts/service-worker.js", import.meta.url),
          "utf8",
        );
        const version = hash.update(source).digest("hex").slice(0, 10);

        await writeFile(
          new URL("./sw.js", dir),
          source
            .replace("__VERSION__", version)
            .replace("__SEARCH_FILES__", JSON.stringify([...paths], null, 2)),
        );
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://megumi.ekel.dev",
  integrations: [react(), offlineSearch()],
  output: "static",
  devToolbar: {
    enabled: false,
  },
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
  server: {
    port: 3000,
  },
});
