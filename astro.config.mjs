// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://miguelangelbatres.github.io",
  base: process.env.GITHUB_ACTIONS === "true" ? "/Panaderia-Rosy" : "/",
  vite: {
    plugins: [tailwindcss()],
  },
});