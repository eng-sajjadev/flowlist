// @ts-check
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import svelte from "@astrojs/svelte";

import db from "@astrojs/db";

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare({ imageService: "compile" }),
  integrations: [svelte(), db()],
  output: "server",
});