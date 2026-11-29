/**
 * Référencement : domaine du site, métadonnées de page et données structurées.
 *
 * Le domaine vient de la variable d'environnement `SITE_URL`, lue au moment
 * du build. Tant qu'elle est absente, les pages n'annoncent ni URL canonique
 * ni sitemap ; les liens internes, eux, sont toujours relatifs.
 */
import type { Metadata } from "next";

import { addressOneLine, site } from "@/config/site";

function normalizeSiteUrl(value: string | undefined): string | null {
  const text = (value ?? "").trim();
  if (!text) return null;
  try {
    const url = new URL(text);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

/** Origine du site, par exemple `https://www.exemple.ma`, ou `null` si le domaine n'est pas encore choisi. */
export const siteUrl = normalizeSiteUrl(process.env.SITE_URL);

export function absoluteUrl(path: string): string | null {
  return siteUrl ? new URL(path, siteUrl).toString() : null;
}

/** Image de partage (1200 × 630), servie depuis `public/`. */
const SHARE_IMAGE = "/partage-4s.jpg";

type PageSeo = {
  /** Titre complet de la page, tel qu'il apparaît dans l'onglet et les résultats de recherche. */
  title: string;
  description: string;
  /** Chemin de la page, par exemple `/entreprise`. */
  path: string;
};

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    ...(siteUrl ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.openGraphLocale,
      title,
      description,
      ...(siteUrl ? { url: path, images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: `${site.name} — ${site.legalName}` }] } : {}),
    },
    twitter: {
      card: siteUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(siteUrl ? { images: [SHARE_IMAGE] } : {}),
    },
  };
}

/** Données structurées de l'entreprise (schema.org), incluses sur toutes les pages. */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: site.name,
    legalName: site.legalName,
    description:
      "Construction et aménagement de stations-service au Maroc : études, génie civil, charpente métallique et tuyauterie industrielle.",
    foundingDate: site.registration.iso,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.complement}`,
      addressLocality: site.address.city,
      addressCountry: site.address.countryCode,
    },
    areaServed: { "@type": "Country", name: site.address.country },
    identifier: [
      { "@type": "PropertyValue", name: "ICE", value: site.ice },
      { "@type": "PropertyValue", name: `RC ${site.registration.registryCity}`, value: site.registration.rc },
    ],
    ...(site.phones.length > 0 ? { telephone: site.phones[0].href.replace("tel:", "") } : {}),
    ...(site.email ? { email: site.email } : {}),
    sameAs: [site.links.linkedin, site.links.companyListing],
    ...(siteUrl ? { url: siteUrl, logo: absoluteUrl("/icon.png") } : {}),
  };
}

/** Fil d'Ariane pour les moteurs de recherche. Émis seulement quand le domaine est connu. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> | null {
  if (!siteUrl) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export { addressOneLine };
