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
      defaultProps: {
        // Wrap long lines instead of scrolling sideways. Continuation lines keep the
        // original indent plus a 2-char hanging indent so they read as one line.
        // (The copy button always copies the original, unwrapped code.)
        wrap: true,
        preserveIndent: true,
        hangingIndent: 2,
        // Shell sessions often contain column-aligned output (lsblk, ls -l...) that
        // wrapping would scramble, so those scroll horizontally instead.
        overridesByLang: {
          "bash,sh,shell,zsh,console,shellsession,powershell,txt,text,plaintext,ansi": { wrap: false },
        },
      },
      styleOverrides: {
        borderRadius: "0.5rem",
        borderColor: "var(--border)",
        codeFontFamily: "var(--font-mono)",
        codeFontSize: "0.875rem",
        codeLineHeight: "1.7",
        codePaddingBlock: "1rem",
        codePaddingInline: "1.25rem",
        uiFontFamily: "var(--font-sans)",
        frames: { shadowColor: "transparent", frameBoxShadowCssValue: "none" },
      },
    }),
    mdx(),
    sitemap({ filter: (page) => !page.includes("/search/") }),
  ],
});
