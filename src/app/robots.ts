import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";

/** Le sitemap n'est annoncé que lorsque le domaine est connu (variable SITE_URL). */
export default function robots(): MetadataRoute.Robots {
  const sitemap = absoluteUrl("/sitemap.xml");
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(sitemap ? { sitemap } : {}),
  };
}
