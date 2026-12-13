// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import expressiveCode from "astro-expressive-code";

// https://astro.build/config
export default defineConfig({
  site: "https://talhamangarah.com",
  // Pages are emitted as /path/index.html so both /path and /path/ resolve
  // on Cloudflare (matches the old Vercel behaviour).
  build: { format: "directory" },
  integrations: [
    // Must come before mdx()
    expressiveCode({
      themes: ["github-dark-default", "github-light-default"],
      // Follow the site's light/dark toggle (data-theme on <html>)
      themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
      useDarkModeMediaQuery: false,
      styleOverrides: {
        borderRadius: "0.5rem",
        codeFontSize: "0.85rem",
        frames: { shadowColor: "transparent" },
      },
    }),
    mdx(),
    sitemap({ filter: (page) => !page.includes("/search/") }),
  ],
});
