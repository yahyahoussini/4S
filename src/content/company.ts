/**
 * L'entreprise : repères, organisation, moyens, sécurité et références.
 *
 * Source : le dossier de présentation de 4S (fiche d'identité, moyens humains
 * et matériels, politique HSE, attestations de référence). Ne figurent ici que
 * des éléments de ce dossier. Les noms des salariés, les montants de marché et
 * les documents nominatifs n'ont pas été repris.
 */

import { typographier } from "@/lib/typographie";

/** Repères chiffrés affichés sur l'accueil et la page Entreprise. */
export const keyFacts = [
  { label: "Création", value: "2013" },
  { label: "Collaborateurs", value: "26" },
  { label: "Rayon d'action", value: "Tout le Royaume" },
  { label: "Âge moyen", value: "32 ans" },
] as const;

export const presentation = typographier({
  paragraphs: [
    "Créée en 2013 à l'initiative de M. Mohammed Houssini, son gérant, 4S réalise des travaux de génie civil, de chaudronnerie et de tuyauterie industrielle et pétrolière.",
    "L'entreprise installe, rénove, entretient et démantèle des installations de tuyauterie, construit des citernes de diverses capacités et fournit le matériel destiné aux hydrocarbures.",
    "Elle compte aujourd'hui 26 collaborateurs et intervient dans tout le Royaume, sur des installations de stockage et de distribution d'hydrocarbures.",
  ],
  /** Citation du dossier de présentation. */
  motto: "Réaliser des prestations de qualité dans une recherche constante de la satisfaction du client.",
} as const);

/** Organisation, d'après l'organigramme de la société. Les fonctions, pas les personnes. */
export const organisation = typographier([
  {
    title: "Direction",
    roles: ["Gérant", "Assistance de direction", "Administration et comptabilité"],
  },
  {
    title: "Technique et chantiers",
    roles: [
      "Responsable technique",
      "Chefs de chantier — travaux d'installation et travaux d'entretien",
      "Tuyauteurs et techniciens de maintenance",
      "Grutier et aide-grutier",
    ],
  },
  {
    title: "Sécurité",
    roles: ["Responsable HSE, en lien avec chaque chantier, l'atelier et le magasin"],
  },
  {
    title: "Atelier et magasin",
    roles: ["Responsable d'atelier", "Soudeur et chauffeur", "Responsable du magasin et de la gestion du stock"],
  },
] as const);

/** Parc de véhicules. */
export const fleet = [
  { quantity: 1, vehicle: "Camion-grue à flèche télescopique", capacity: "18 000 kg" },
  { quantity: 1, vehicle: "Camionnette", capacity: "3 300 kg" },
  { quantity: 2, vehicle: "Pick-up", capacity: "2 850 kg" },
  { quantity: 5, vehicle: "Véhicule de service", capacity: "1 956 kg" },
] as const;

/** Atelier de Nouaceur : trois ateliers et leur équipement. */
export const workshops = typographier([
  {
    name: "Réparation des flexibles",
    equipment: ["Banc d'essai", "Dénudeuse", "Sertisseuse", "Coupeuse électrique"],
  },
  {
    name: "Fabrication mécanique",
    equipment: ["Tour", "Fraiseuse", "2 perceuses", "2 scies à béton"],
  },
  {
    name: "Chaudronnerie",
    equipment: ["7 postes de soudage : argon, semi-automatique et baguette"],
  },
] as const);

/**
 * Matériel d'intervention sur station, avec l'organisme qui a délivré
 * l'attestation de conformité lorsque le dossier l'indique.
 */
export const siteEquipment = typographier([
  { item: "Échafaudage", attestation: "Tecnitas" },
  { item: "2 échelles", attestation: null },
  { item: "4 groupes électrogènes", attestation: "Tecnitas" },
  { item: "5 jauges de 5, 10 et 100 litres, et une éprouvette graduée de 1 litre", attestation: "Maroc Jaugeage" },
  { item: "3 détecteurs de gaz (explosimètres), de 1 à 4 gaz", attestation: "MSA Gallet Protection" },
  { item: "4 compresseurs gonfleurs", attestation: "Tecnitas" },
  { item: "2 pompes à membrane", attestation: "Tecnitas" },
  { item: "5 filières électriques", attestation: "Tecnitas" },
  { item: "2 compacteurs et 4 sauteuses", attestation: "Tecnitas" },
  { item: "8 caisses d'outillage d'entretien", attestation: null },
] as const);

export const hse = typographier({
  /** Date de la politique Hygiène, Sécurité et Environnement signée par le gérant. */
  policyDate: "18 février 2021",
  statement:
    "Améliorer de façon continue nos performances en matière de sécurité, de santé et de protection de l'environnement est une préoccupation permanente, à tous les niveaux de la société.",
  objective: "Zéro fatalité",
  commitments: [
    "Respecter et faire appliquer la réglementation et les normes en vigueur.",
    "Identifier et évaluer les risques de nos activités, et mettre en place les protections collectives et individuelles qui s'imposent.",
    "Faire respecter les règles et les consignes de sécurité des sites d'intervention.",
    "Protéger la santé des collaborateurs : sensibilisation aux maladies professionnelles et visites médicales annuelles.",
    "Coordonner la sécurité avec nos clients, dans le partage de nos valeurs HSE.",
    "Maintenir les compétences et les aptitudes par la formation.",
    "Lutter contre l'alcool et les drogues, et interdire de fumer au travail.",
    "Préserver l'environnement.",
  ],
  practices: [
    {
      title: "Audits et visites préalables",
      text: "Des audits de chantier périodiques et des visites préalables, pour mieux maîtriser les risques de chaque intervention.",
    },
    {
      title: "Affichage sur chaque site",
      text: "Interdiction au public, port des équipements de protection individuelle, sortie de chantier et point de rassemblement.",
    },
    {
      title: "Plan annuel de formation",
      text: "Un plan de formation à la sécurité pour l'ensemble du personnel : sécurité chantier, secourisme au travail, travaux en hauteur.",
    },
    {
      title: "Reconnaissance",
      text: "Chaque mois, le collaborateur qui a le mieux respecté les consignes HSE est récompensé.",
    },
  ],
  /** Résultats et distinctions documentés par les annexes du dossier. */
  results: [
    {
      date: "Décembre 2017",
      title: "Statut vert à l'inspection de conformité des contractants de Total",
      text: "Troisième inspection de conformité des contractants (ICC), réalisée le 28 décembre 2017.",
    },
    {
      date: "Avril 2021",
      title: "3ᵉ prix du meilleur score, formation sécurité chantier 2020",
      text: "Certificat de reconnaissance décerné par Total Maroc au responsable HSE de 4S.",
    },
  ],
  trainings: [
    "Sécurité chantiers, pour le responsable HSE (mars 2021).",
    "Sécurité chantier et sauvetage-secourisme au travail, pour le personnel de chantier (2020).",
    "Conduite de grue : formation de qualification du grutier.",
    "Formations de fabricants à la pose de tuyauteries carburant.",
  ],
} as const);

/** Références documentées par une attestation délivrée à 4S. */
export const referenceLetters = typographier([
  {
    client: "Total Maroc",
    date: "24 novembre 2020",
    scope: "Fourniture et installation de tuyauterie dans les stations-service Total Maroc, en 2018, 2019 et 2020.",
  },
  {
    client: "SDCC",
    clientFullName: "Société de Distribution de Carburants et Combustibles",
    date: "31 juillet 2017",
    scope: "Travaux d'installation de tuyauterie et de génie civil pour diverses stations-service.",
  },
] as const);

/** Clientèle pétrolière citée dans la fiche d'identité de l'entreprise. */
export const oilClients = ["Total", "SDCC", "Winxo"] as const;

/** Références et fournisseurs cités dans le dossier de présentation. */
export const partners = ["Ravocartie", "Matam", "Petromat", "Unidad", "Sofa", "Atcoma", "Uni Magri", "Sotafip"] as const;
