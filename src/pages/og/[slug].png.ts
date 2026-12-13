import type { APIRoute, GetStaticPaths } from "astro";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { getPosts } from "../../lib/posts";
import { SITE_TITLE, SITE_DESCRIPTION } from "../../consts";

// Build-time Open Graph images: /og/<post-slug>.png and /og/site.png
const require = createRequire(import.meta.url);
const font = (weight: number) =>
  readFile(require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`));

export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return [
    {
      params: { slug: "site" },
      props: { title: `Hey! I'm Talha`, subtitle: SITE_DESCRIPTION, tags: [] as string[] },
    },
    ...posts.map((p) => ({
      params: { slug: p.id },
      props: {
        title: p.data.title,
        subtitle: p.data.pubDate.toLocaleDateString("en-GB", {
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "UTC",
        }),
        tags: p.data.categories,
      },
    })),
  ];
}) satisfies GetStaticPaths;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export const GET: APIRoute = async ({ props }) => {
  const { title, subtitle, tags } = props as { title: string; subtitle: string; tags: string[] };

  const tree = h(
    "div",
    {
      boxSizing: "border-box", // satori defaults to content-box
      width: "1200px",
      height: "630px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "72px 80px",
      background: "#0c0a14",
      color: "#ececf1",
      fontFamily: "Inter",
    },
    [
      h("div", {
        display: "flex",
        width: "120px",
        height: "8px",
        borderRadius: "4px",
        backgroundImage: "linear-gradient(90deg, #f97316, #ec4899)",
      }),
      h("div", { display: "flex", flexDirection: "column", gap: "24px" }, [
        h(
          "div",
          {
            fontSize: title.length > 60 ? "56px" : "68px",
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          },
          title,
        ),
        h("div", { fontSize: "30px", color: "#a1a1b5" }, subtitle),
      ]),
      h("div", { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "28px" }, [
        h("div", { fontWeight: 700 }, SITE_TITLE),
        h(
          "div",
          { display: "flex", gap: "16px", color: "#f472b6" },
          tags.map((t) => h("div", {}, `#${t}`)),
        ),
      ]),
    ],
  );

  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Inter", data: await font(400), weight: 400, style: "normal" },
      { name: "Inter", data: await font(700), weight: 700, style: "normal" },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
