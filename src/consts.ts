export const SITE_TITLE = "Talha Mangarah";
export const SITE_DESCRIPTION =
  "Talha Mangarah's website - notes and guides on self-hosting, homelab and software.";
export const SITE_URL = "https://talhamangarah.com";

export const REPO = "TalhaMangarah/Talha-Mangarah-Website";
export const REPO_URL = `https://github.com/${REPO}`;
export const REPO_BRANCH = "master";

export const SOCIALS = [
  { name: "GitHub", href: "https://github.com/TalhaMangarah", icon: "github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/talhamangarah", icon: "linkedin" },
  { name: "RSS", href: "/rss.xml", icon: "rss" },
] as const;

/**
 * giscus (GitHub Discussions comments). Get the IDs from https://giscus.app
 * after enabling Discussions on the repo and installing the giscus app.
 * Comments are hidden until both IDs are set.
 */
export const GISCUS = {
  repo: REPO,
  repoId: "MDEwOlJlcG9zaXRvcnkxOTI2MTkwNTc=",
  category: "Blog comments",
  categoryId: "", // TODO: fill in from giscus.app
};

/** Cloudflare Web Analytics beacon token (dashboard > Analytics > Web Analytics). Empty = disabled. */
export const CF_ANALYTICS_TOKEN = import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? "";
