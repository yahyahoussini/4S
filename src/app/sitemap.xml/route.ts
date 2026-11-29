import { routes } from "@/config/site";
import { expertises } from "@/content/expertises";
import { absoluteUrl, siteUrl } from "@/lib/seo";

/**
 * Sitemap du site. Il n'existe que lorsque le domaine est connu : sans la
 * variable SITE_URL, l'adresse /sitemap.xml répond 404 plutôt que de publier
 * des URL sans domaine.
 */
export function GET() {
  if (!siteUrl) return new Response("Sitemap indisponible : la variable SITE_URL n'est pas définie.\n", { status: 404 });

  const paths = [
    routes.home,
    routes.expertises,
    ...expertises.map((expertise) => routes.expertise(expertise.slug)),
    routes.projects,
    routes.company,
    routes.contact,
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
