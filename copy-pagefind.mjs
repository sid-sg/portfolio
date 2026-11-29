import { cpSync, rmSync } from "node:fs";

// Astro copies public/ into dist/. Discard the previous dev search index
// before building so deleted articles cannot survive as stale fragments.
if (process.argv.includes("--clean")) {
  rmSync("public/pagefind", { recursive: true, force: true });
} else {
  cpSync("dist/pagefind", "public/pagefind", { recursive: true });
}
