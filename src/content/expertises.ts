/**
 * Contenu des cinq métiers de 4S et de ses prestations complémentaires.
 *
 * Chaque métier répond aux trois questions d'un maître d'ouvrage :
 * ce qu'il peut confier, à quel moment la prestation intervient et
 * quelles informations permettent d'étudier sa demande.
 *
 * Les exemples sont des demandes types, pas des références de chantier.
 * Les travaux réalisés et leurs photos sont dans `realisations.ts`.
 */

import { typographier } from "@/lib/typographie";

export type ScopeItem = {
  title: string;
  text: string;
  /** Exemple de demande, formulé comme un besoin de client. */
  example: string;
};

/** Lots du planning indicatif d'un chantier de station. */
export type ScheduleLot = "etudes" | "genie-civil" | "charpente" | "tuyauterie" | "finitions";

export type Expertise = {
  slug: string;
  /** Numéro de repère, de 01 à 05. */
  number: string;
  title: string;
  /** Une phrase, pour les listes et les cartes. */
  tagline: string;
  /** Chapeau de la page du métier. */
  lead: string;
  /** Repère court : à quel moment le métier intervient. */
  when: string;
  seo: { title: string; description: string };
  scope: ScopeItem[];
  timing: {
    heading: string;
    summary: string;
    before: string;
    during: string;
    after: string;
    /** Lots mis en avant dans le planning. */
    highlight: ScheduleLot[];
  };
  information: string[];
  /** Titre de la demande d'étude en fin de page. */
  requestHeading: string;
};

export const expertises: Expertise[] = typographier([
  {
    slug: "stations-service-cles-en-main",
    number: "01",
    title: "Stations-service clés en main",
    tagline: "La station complète, de l'étude à la livraison, avec un seul interlocuteur.",
    lead: "Vous avez un terrain ou un projet de station : 4S en assure l'étude, la construction et l'aménagement, et coordonne tous les lots jusqu'à la livraison.",
    when: "Du premier plan à la livraison",
    seo: {
      title: "Station-service clés en main au Maroc — 4S",
      description:
        "Construction et aménagement d'une station-service ou d'une installation carburant clés en main au Maroc : études, génie civil, auvent, tuyauterie, pose des cuves.",
    },
    scope: [
      {
        title: "La construction d'une station neuve",
        text: "Études, génie civil, auvent, réseaux carburant et aménagement des pistes, réunis dans un seul marché.",
        example: "Une station de deux îlots avec auvent, cuves enterrées et bâtiment de boutique, sur un terrain nu.",
      },
      {
        title: "La rénovation ou l'extension d'une station existante",
        text: "Remise à niveau des pistes, de l'auvent ou des réseaux, ajout d'un îlot ou d'une piste.",
        example: "L'ajout d'une piste poids lourds et la reprise de l'auvent d'une station en service.",
      },
      {
        title: "Une installation carburant sur le site de votre entreprise",
        text: "Cuve aérienne ou enterrée, rétention et distributeur, pour alimenter une flotte de véhicules ou des engins.",
        example: "Une cuve aérienne avec son distributeur sur un site industriel, transportée et posée par notre camion-grue.",
      },
      {
        title: "La coordination de tous les lots",
        text: "Un planning unique et un seul interlocuteur pour les études, le génie civil, la charpente et la tuyauterie.",
        example: "Un chantier où les fondations, la fabrication de la charpente et la pose des réseaux avancent en parallèle.",
      },
    ],
    timing: {
      heading: "À quel moment intervient l'offre clés en main",
      summary: "Elle couvre tout le projet : elle commence avec les études et se termine à la livraison de la station.",
      before: "Vous disposez d'un terrain, d'un programme ou d'une simple intention de projet.",
      during: "4S enchaîne les études, le génie civil, la charpente, la tuyauterie et les aménagements.",
      after: "La station vous est livrée prête à être exploitée.",
      highlight: ["etudes", "genie-civil", "charpente", "tuyauterie", "finitions"],
    },
    information: [
      "La localisation du terrain : ville, adresse ou coordonnées, et sa surface.",
      "Le plan topographique ou un plan de situation, s'ils existent.",
      "Le programme envisagé : nombre d'îlots ou de cuves, carburants distribués, boutique, lavage ou autres services.",
      "L'enseigne prévue et son cahier des charges, si la station est sous marque.",
      "L'état d'avancement : terrain acquis, autorisations demandées ou obtenues.",
      "Le calendrier souhaité et, si possible, l'enveloppe budgétaire.",
    ],
    requestHeading: "Demander une étude pour votre station",
  },
  {
    slug: "bureau-d-etudes",
    number: "02",
    title: "Bureau d'études",
    tagline: "Plans, dimensionnement et chiffrage avant d'engager les travaux.",
    lead: "Avant le chantier, le bureau d'études de 4S traduit votre projet en plans, en quantités et en budget.",
    when: "En amont du chantier",
    seo: {
      title: "Bureau d'études pour stations-service — 4S",
      description:
        "Faisabilité, plans d'exécution, métrés et chiffrage d'une station-service : le bureau d'études de 4S prépare votre projet avant les travaux, depuis Casablanca.",
    },
    scope: [
      {
        title: "L'étude de faisabilité d'un projet de station",
        text: "Implantation des pistes, de l'auvent, des cuves et des accès sur votre terrain.",
        example: "Vérifier qu'un terrain en bord de route peut accueillir deux îlots et la manœuvre des poids lourds.",
      },
      {
        title: "Les plans d'exécution",
        text: "Plans de génie civil, de charpente et de réseaux, prêts pour la réalisation.",
        example: "Les plans de fondations et de charpente d'un auvent à construire.",
      },
      {
        title: "Les métrés et l'estimation des travaux",
        text: "Quantités, descriptif des ouvrages et budget prévisionnel par lot.",
        example: "Le chiffrage d'une extension avant de consulter les entreprises.",
      },
      {
        title: "Le relevé d'une station existante",
        text: "État des lieux et plans de l'existant avant une rénovation.",
        example: "Le relevé d'une station dont les plans d'origine ne sont plus disponibles.",
      },
    ],
    timing: {
      heading: "À quel moment intervient le bureau d'études",
      summary: "Il intervient en premier : ses plans et ses quantités servent de base à tous les travaux.",
      before: "Vous avez un terrain, une station existante ou un projet à préciser.",
      during: "Faisabilité, plans et chiffrage sont établis, puis ajustés avec vous.",
      after: "Le dossier sert à consulter des entreprises ou à lancer les travaux avec 4S.",
      highlight: ["etudes"],
    },
    information: [
      "L'objectif de l'étude : faisabilité, plans d'exécution, chiffrage ou relevé.",
      "La localisation du terrain et sa surface.",
      "Les documents existants : plan topographique, plans de l'existant, étude de sol.",
      "Le programme envisagé : nombre d'îlots, carburants, services annexes.",
      "Les contraintes connues : enseigne, accès, réseaux, voisinage.",
      "L'échéance à laquelle vous avez besoin de l'étude.",
    ],
    requestHeading: "Demander une étude à notre bureau d'études",
  },
  {
    slug: "genie-civil",
    number: "03",
    title: "Génie civil",
    tagline: "Terrassements, fondations, fosses de cuves, dallages et réseaux enterrés.",
    lead: "Tout ce qui se construit dans le sol et en béton : la plateforme, les fondations de l'auvent, la fosse des cuves et les pistes.",
    when: "Premier lot sur le site",
    seo: {
      title: "Génie civil de stations-service — 4S",
      description:
        "Terrassements, fosses de cuves, massifs de fondation d'auvent et dallages de piste : 4S réalise le génie civil de votre station-service au Maroc.",
    },
    scope: [
      {
        title: "Les terrassements et la plateforme",
        text: "Décapage, mise à niveau du terrain et préparation des accès.",
        example: "La mise à niveau d'un terrain en pente avant l'implantation des pistes.",
      },
      {
        title: "La fosse des cuves enterrées",
        text: "Fouille, radier et remblaiement autour des réservoirs.",
        example: "La fosse destinée à deux cuves enterrées.",
      },
      {
        title: "Les massifs de fondation de l'auvent",
        text: "Fondations et ancrages, coordonnés avec la charpente métallique.",
        example: "Quatre massifs prêts à recevoir les poteaux d'un auvent.",
      },
      {
        title: "Les dallages de piste et les îlots",
        text: "Dallage en béton des aires de distribution, îlots et bordures.",
        example: "Le dallage d'une aire de distribution et de ses deux îlots.",
      },
      {
        title: "Les réseaux enterrés et les ouvrages annexes",
        text: "Caniveaux, regards, fourreaux, rétentions et gros œuvre d'un bâtiment de boutique.",
        example: "La réparation du casier de rétention d'un dépôt.",
      },
    ],
    timing: {
      heading: "À quel moment intervient le génie civil",
      summary: "Il ouvre le chantier : il prépare le terrain, puis réalise les ouvrages qui recevront la charpente, les cuves et les pistes.",
      before: "Les plans d'exécution sont arrêtés et le terrain est accessible.",
      during: "Terrassements, fosse des cuves, fondations puis dallages se succèdent ; la tuyauterie se pose avant le dallage.",
      after: "L'auvent se monte sur les massifs et les équipements prennent place sur les îlots.",
      highlight: ["genie-civil"],
    },
    information: [
      "Le plan de masse ou le plan d'implantation de la station.",
      "L'étude de sol et le plan topographique, s'ils existent.",
      "La nature des ouvrages : fosse de cuves, fondations d'auvent, dallages, bâtiment.",
      "Les dimensions ou surfaces connues, le nombre et la capacité des cuves.",
      "Les conditions du site : accès des engins, station en service ou terrain nu.",
      "La date de démarrage souhaitée.",
    ],
    requestHeading: "Demander une étude pour votre génie civil",
  },
  {
    slug: "charpente-metallique",
    number: "04",
    title: "Charpente métallique",
    tagline: "L'ossature de l'auvent : poteaux, poutres, couverture et bandeau.",
    lead: "L'ossature qui porte l'auvent : poteaux, poutres, couverture et bandeau. 4S la prend en charge, des plans au montage sur votre site.",
    when: "Dès que les fondations sont prêtes",
    seo: {
      title: "Charpente métallique et auvents de stations-service — 4S",
      description:
        "Charpente d'auvent de station-service, citernes et chaudronnerie : poteaux, poutres, couverture et bandeau, en neuf, en extension ou en reprise. Atelier à Nouaceur.",
    },
    scope: [
      {
        title: "La charpente d'un auvent neuf",
        text: "Poteaux, poutres, pannes et contreventements, dimensionnés pour la portée et la hauteur libre de vos pistes.",
        example: "Un auvent de 18 × 9 m sur quatre poteaux, couvrant deux îlots de distribution.",
      },
      {
        title: "La couverture et le bandeau",
        text: "Bacs de couverture, sous-face et bandeau périphérique, prêts à recevoir l'habillage de l'enseigne.",
        example: "Le bandeau et la sous-face d'un auvent à remettre à neuf avant un changement d'enseigne.",
      },
      {
        title: "L'extension ou la reprise d'un auvent existant",
        text: "Ajout d'une travée, renforcement ou remplacement d'éléments de charpente.",
        example: "Une travée supplémentaire pour couvrir une nouvelle piste poids lourds.",
      },
      {
        title: "Les ouvrages métalliques annexes",
        text: "Ossature d'un bâtiment de boutique, d'un local technique ou d'un abri.",
        example: "La structure métallique d'une boutique attenante à l'auvent.",
      },
      {
        title: "Les citernes et les ouvrages de chaudronnerie",
        text: "Fabrication, dans notre atelier de Nouaceur, de citernes de diverses capacités et d'ouvrages de chaudronnerie.",
        example: "Une cuve aérienne livrée avec son échelle et sa passerelle d'accès.",
      },
    ],
    timing: {
      heading: "À quel moment intervient la charpente",
      summary: "Elle se fabrique pendant que le génie civil réalise les fondations, puis se monte dès que les massifs sont prêts.",
      before: "Les plans de la charpente et les massifs de fondation sont arrêtés avec le bureau d'études.",
      during: "Les éléments sont préparés en atelier, livrés sur site puis assemblés sur les massifs.",
      after: "Couverture, bandeau, éclairage et équipements de piste prennent place sous l'auvent.",
      highlight: ["charpente"],
    },
    information: [
      "Un plan ou un croquis coté de l'auvent : longueur, largeur, hauteur libre.",
      "Le nombre d'îlots et la position souhaitée des poteaux.",
      "La ville et l'adresse du site.",
      "Le type de couverture et de bandeau, et la charte de l'enseigne si la station est sous marque.",
      "Les plans de fondations ou l'étude de sol, s'ils existent.",
      "Des photos de l'existant, pour une extension ou une reprise.",
      "La date de démarrage souhaitée.",
    ],
    requestHeading: "Demander une étude pour votre charpente",
  },
  {
    slug: "tuyauterie-industrielle",
    number: "05",
    title: "Tuyauterie industrielle",
    tagline: "Les réseaux carburant et lubrifiants entre cuves, distributeurs et bouches de dépotage.",
    lead: "Installation, rénovation, entretien et démantèlement de tuyauteries pour tous types de fluides : dépotage, alimentation des distributeurs, évents et réseaux de lubrifiants.",
    when: "Avant le dallage, puis au raccordement",
    seo: {
      title: "Tuyauterie industrielle pour stations-service — 4S",
      description:
        "Tuyauterie de station-service, tous fluides : dépotage, alimentation des distributeurs, évents, lubrifiants. Installation, rénovation, entretien, démantèlement.",
    },
    scope: [
      {
        title: "Les réseaux carburant d'une station neuve",
        text: "Lignes de dépotage, d'alimentation des distributeurs et d'évents, depuis les cuves jusqu'aux îlots.",
        example: "Le réseau reliant deux cuves enterrées à quatre distributeurs.",
      },
      {
        title: "La rénovation ou le démantèlement d'une tuyauterie",
        text: "Dépose des lignes anciennes, pose d'un nouveau réseau ou démantèlement complet de l'installation.",
        example: "Le remplacement des lignes d'un îlot sur une station en service.",
      },
      {
        title: "L'extension d'un réseau",
        text: "Raccordement d'un nouveau distributeur ou d'une cuve supplémentaire.",
        example: "L'alimentation d'un nouvel îlot gasoil pour poids lourds.",
      },
      {
        title: "Les réseaux de lubrifiants et les autres fluides",
        text: "Canaux d'huile, matériel de lubrification d'un atelier, tuyauterie d'un dépôt ou d'un site industriel.",
        example: "La distribution d'huiles par enrouleurs dans un atelier d'entretien.",
      },
    ],
    timing: {
      heading: "À quel moment intervient la tuyauterie",
      summary: "Elle se pose en deux temps : les réseaux enterrés avant le dallage, les raccordements une fois les équipements en place.",
      before: "Les cuves sont posées dans leur fosse et les tracés sont définis sur plan.",
      during: "Les lignes sont posées en tranchée, puis contrôlées avant d'être recouvertes par le dallage.",
      after: "Les distributeurs et les bouches de dépotage sont raccordés avant la mise en service.",
      highlight: ["tuyauterie"],
    },
    information: [
      "Les carburants ou les fluides concernés.",
      "Le nombre et la capacité des cuves, le nombre de distributeurs.",
      "Le plan d'implantation, avec les distances entre cuves et îlots.",
      "L'état du site : station neuve, en service ou à l'arrêt.",
      "Pour un remplacement : l'âge et la nature du réseau existant, les désordres constatés.",
      "La date d'intervention souhaitée.",
    ],
    requestHeading: "Demander une étude pour votre tuyauterie",
  },
], ["seo"]);

export function getExpertise(slug: string): Expertise | undefined {
  return expertises.find((expertise) => expertise.slug === slug);
}

/** Métier vers lequel mène l'entrée « Je prépare un projet de station-service ». */
export const turnkeyExpertise = expertises[0];

/**
 * Planning indicatif d'un chantier de station, sans échelle de durée.
 * `start` et `width` sont des pourcentages de la largeur du planning.
 */
export const schedule: {
  lot: ScheduleLot;
  label: string;
  /** `offsite` : phase préparée hors du chantier, dessinée en pointillé. */
  segments: { start: number; width: number; label?: string; offsite?: boolean }[];
}[] = [
  { lot: "etudes", label: "Études et plans", segments: [{ start: 0, width: 24 }] },
  { lot: "genie-civil", label: "Génie civil", segments: [{ start: 22, width: 40 }] },
  {
    lot: "charpente",
    label: "Charpente métallique",
    segments: [
      { start: 30, width: 29, label: "Fabrication", offsite: true },
      { start: 60, width: 17, label: "Montage" },
    ],
  },
  {
    lot: "tuyauterie",
    label: "Tuyauterie",
    segments: [
      { start: 40, width: 20, label: "Réseaux enterrés" },
      { start: 80, width: 10, label: "Raccordements" },
    ],
  },
  { lot: "finitions", label: "Équipements et finitions", segments: [{ start: 76, width: 24 }] },
];

/**
 * Prestations complémentaires aux cinq métiers, d'après la fiche d'identité
 * de l'entreprise. Elles sont proposées dans le formulaire de demande.
 */
export const complementaryServices = typographier([
  {
    slug: "maintenance-des-equipements",
    title: "Maintenance des équipements de station-service",
    text: "Entretien, réparation et maintenance des équipements, récents ou anciens, mécaniques ou électroniques.",
  },
  {
    slug: "materiel-de-distribution",
    title: "Matériel de distribution de carburant",
    text: "Fourniture d'équipements de station-service ; importation, installation, récupération, entretien et réparation de volucompteurs.",
  },
  {
    slug: "transport-et-pose-de-cuves",
    title: "Transport et mise en place de cuves",
    text: "Transport, levage et pose de cuves avec notre camion-grue à flèche télescopique.",
  },
  {
    slug: "atelier",
    title: "Travaux d'atelier",
    text: "Réparation de flexibles, fabrication mécanique et chaudronnerie dans notre atelier de Nouaceur.",
  },
] as const);

/** Prestations proposées dans le formulaire de demande d'étude. */
export const requestServices: { slug: string; label: string; group: "Métiers" | "Prestations complémentaires" | "Autre" }[] = [
  ...expertises.map((expertise) => ({ slug: expertise.slug, label: expertise.title, group: "Métiers" as const })),
  ...complementaryServices.map((service) => ({
    slug: service.slug,
    label: service.title,
    group: "Prestations complémentaires" as const,
  })),
  { slug: "autre", label: "Autre demande", group: "Autre" },
];
