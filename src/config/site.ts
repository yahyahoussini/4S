/**
 * Configuration centrale du site 4S.
 *
 * Identité, coordonnées, liens et navigation : tout ce qui change avec
 * l'entreprise se modifie ici, sans toucher aux pages.
 *
 * Deux réglages dépendent de l'hébergement et se font par variables
 * d'environnement (voir `.env.example`) :
 *  - `SITE_URL`, le domaine du site, lu dans `src/lib/seo.ts` ;
 *  - l'envoi des demandes d'étude, lu dans `src/config/delivery.ts`.
 */

export const site = {
  /** Nom commercial, utilisé dans l'en-tête et les titres. */
  name: "4S",
  legalName: "Société du Spécialiste en Station Service",
  legalForm: "SARL",

  /** Année de création et dirigeant, d'après le dossier de présentation de l'entreprise. */
  foundedYear: 2013,
  manager: { name: "Mohammed Houssini", role: "Gérant" },

  registration: {
    /** Tel qu'affiché sur le site. */
    label: "Décembre 2013",
    /** Format ISO (année-mois) pour les données structurées. */
    iso: "2013-12",
    registryCity: "Casablanca",
    rc: "292795",
  },
  ice: "000033476000091",
  /** Autres identifiants de la fiche d'identité de l'entreprise. */
  taxId: "14496244",
  professionalTax: "32481569",
  cnss: "9758397",

  /** Siège social, tel qu'il figure au registre du commerce. */
  address: {
    street: "12, rue Sabri Boujemaâ",
    complement: "1er étage, appt. 6",
    city: "Casablanca",
    country: "Maroc",
    countryCode: "MA",
  },
  /**
   * Bureaux : l'adresse où 4S reçoit, utilisée pour le lien d'itinéraire.
   * À COMPLÉTER : la fin de l'adresse transmise était tronquée (« … Bureau n° 15 Oa »).
   * Renseigner le quartier dans `district` ; la ville est supposée être Casablanca.
   */
  office: {
    street: "Salam 1, tranche C, lot 18V",
    complement: "Bureau n° 15",
    district: "" as string,
    city: "Casablanca",
    country: "Maroc",
  },
  /** Atelier. */
  workshop: {
    street: "Douar Bouzaniine",
    city: "Nouaceur, Casablanca",
  },

  /**
   * Coordonnées directes, affichées sur la page Contact et en pied de page.
   * `href` est le lien cliquable : `tel:` au format international.
   * Vider la liste ou mettre `email` à `null` retire la ligne du site.
   */
  phones: [{ label: "06 61 18 74 31", href: "tel:+212661187431" }] as { label: string; href: string }[],
  email: "4s.houssini@gmail.com" as string | null,

  /**
   * WhatsApp : le numéro qui reçoit les demandes d'étude du formulaire.
   * `number` au format international, chiffres seulement (ni « + », ni espace, ni tiret).
   * Mettre `null` retire WhatsApp du site ; le formulaire propose alors l'e-mail
   * (s'il est configuré, voir `delivery.ts`) ou la copie de la demande.
   */
  whatsapp: { number: "212662048913", label: "+212 6 62 04 89 13" } as { number: string; label: string } | null,

  links: {
    linkedin:
      "https://ma.linkedin.com/company/4s-soci%C3%A9t%C3%A9-du-sp%C3%A9cialiste-en-station-du-service",
    /** Fiche entreprise publique (registre du commerce, ICE). */
    companyListing:
      "https://www.charika.ma/societe-4s-societe-du-specialiste-en-station-service-381293",
  },

  /** Zone d'intervention. */
  coverage: "Tout le Royaume",

  /** Langue et région des pages, pour les balises `lang` et Open Graph. */
  language: "fr",
  openGraphLocale: "fr_MA",
} as const;

/** Adresse du siège sur une ligne, par exemple pour les données structurées. */
export const addressOneLine = `${site.address.street}, ${site.address.complement}, ${site.address.city}, ${site.address.country}`;

/** Adresse des bureaux, ligne par ligne, sans les champs laissés vides. */
export const officeLines: string[] = [
  site.office.street,
  site.office.complement,
  [site.office.district, site.office.city].filter(Boolean).join(", "),
].filter(Boolean);

/** Lien d'itinéraire vers les bureaux, construit à partir de l'adresse ci-dessus. */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  [site.office.street, site.office.complement, site.office.district, site.office.city, site.office.country]
    .filter(Boolean)
    .join(", "),
)}`;

/** Pages internes : chemins relatifs, valables quel que soit le domaine. */
export const routes = {
  home: "/",
  expertises: "/expertises",
  expertise: (slug: string) => `/expertises/${slug}`,
  projects: "/realisations",
  company: "/entreprise",
  contact: "/contact",
  /** Demande d'étude, avec une prestation présélectionnée le cas échéant. */
  studyRequest: (service?: string) => (service ? `/contact?prestation=${service}#demande` : "/contact#demande"),
} as const;

/** Libellé de l'action principale du site. */
export const primaryAction = "Demander une étude";

/** Menu principal, dans l'ordre d'affichage. */
export const mainNavigation = [
  { label: "Expertises", href: routes.expertises },
  { label: "Réalisations", href: routes.projects },
  { label: "Entreprise", href: routes.company },
  { label: "Contact", href: routes.contact },
] as const;

/** Lien de conversation WhatsApp avec 4S, sans message prérempli. */
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp.number}` : null;
