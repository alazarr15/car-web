import type { MetadataRoute } from "next";
import { getSite } from "../lib/content";
import { isPreviewRobots } from "../lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewRobots()) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  const site = getSite();
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
    ],
    sitemap: `${site.domain}/sitemap.xml`,
  };
}
