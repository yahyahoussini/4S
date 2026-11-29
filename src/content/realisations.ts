/**
 * Travaux réalisés par 4S.
 *
 * Photographies et légendes issues du dossier de présentation de
 * l'entreprise (pages « Travaux réalisés »). Droits : 4S.
 * Pour ajouter une réalisation : déposer la photo dans
 * `src/assets/realisations/`, l'importer ici et l'ajouter à un groupe.
 */
import type { StaticImageData } from "next/image";

import armoireIncendie from "@/assets/realisations/armoire-incendie.jpg";
import canauxHuile from "@/assets/realisations/canaux-huile.jpg";
import casierBerrechid from "@/assets/realisations/genie-civil-casier-berrechid.jpg";
import ferraillageDalle from "@/assets/realisations/genie-civil-ferraillage-dalle.jpg";
import fouilleFerraillee from "@/assets/realisations/genie-civil-fouille-ferraillee.jpg";
import deuxCuves from "@/assets/realisations/installation-carburant-deux-cuves.jpg";
import serinfo1 from "@/assets/realisations/installation-carburant-serinfo-1.jpg";
import serinfo2 from "@/assets/realisations/installation-carburant-serinfo-2.jpg";
import somalco1 from "@/assets/realisations/installation-carburant-somalco-safi-1.jpg";
import somalco2 from "@/assets/realisations/installation-carburant-somalco-safi-2.jpg";
import levageCamionGrue from "@/assets/realisations/levage-cuve-camion-grue.jpg";
import levagePose1 from "@/assets/realisations/levage-cuve-pose-1.jpg";
import levagePose2 from "@/assets/realisations/levage-cuve-pose-2.jpg";
import lubrification from "@/assets/realisations/materiel-lubrification.jpg";
import trouHommeEvent from "@/assets/realisations/trou-d-homme-event.jpg";
import depotage from "@/assets/realisations/tuyauterie-depotage-a-distance.jpg";
import events from "@/assets/realisations/tuyauterie-events.jpg";
import manifold from "@/assets/realisations/tuyauterie-manifold.jpg";
import trouHomme from "@/assets/realisations/tuyauterie-trou-d-homme.jpg";
import { typographie, typographier } from "@/lib/typographie";

export type ProjectPhoto = {
  image: StaticImageData;
  /** Description de l'image pour les lecteurs d'écran. */
  alt: string;
  /** Légende affichée sous la photo. */
  caption: string;
  /** Photo de plus grande définition, affichée sur deux colonnes. */
  wide?: boolean;
};

export type ProjectGroup = {
  id: string;
  title: string;
  summary: string;
  /** Métier auquel se rattache le groupe (slug de `expertises.ts`). */
  expertise: string;
  photos: ProjectPhoto[];
};

export const projectGroups: ProjectGroup[] = typographier([
  {
    id: "installations-carburant",
    title: "Installations carburant pour le commerce général",
    summary: "Cuves aériennes, rétentions et distributeurs installés sur des sites d'entreprises.",
    expertise: "stations-service-cles-en-main",
    photos: [
      {
        image: deuxCuves,
        alt: "Deux cuves aériennes rouges reliées par une passerelle, derrière un muret blanc, avec deux distributeurs.",
        caption: "Deux cuves aériennes et leurs distributeurs",
        wide: true,
      },
      {
        image: somalco1,
        alt: "Cuve aérienne rouge sur un socle maçonné, avec son panneau de consignes et son distributeur.",
        caption: "Installation carburant — Somalco, Safi",
      },
      {
        image: somalco2,
        alt: "Cuve aérienne vue en bout, avec sa passerelle d'accès et un distributeur protégé par un arceau.",
        caption: "Installation carburant — Somalco, Safi",
      },
      {
        image: serinfo1,
        alt: "Cuve aérienne sur son bac de rétention, avec échelle d'accès et distributeur.",
        caption: "Installation carburant — société Serinfo",
      },
      {
        image: serinfo2,
        alt: "Cuve aérienne sur son bac de rétention, vue de face.",
        caption: "Installation carburant — société Serinfo",
      },
    ],
  },
  {
    id: "tuyauterie",
    title: "Tuyauterie de stations-service",
    summary: "Réseaux enterrés, trous d'homme, évents, dépotage et distribution d'huiles.",
    expertise: "tuyauterie-industrielle",
    photos: [
      {
        image: depotage,
        alt: "Tuyauteries posées en tranchée sur un chantier, raccordées à des regards de dépotage.",
        caption: "Tuyauterie de dépotage à distance",
        wide: true,
      },
      {
        image: trouHomme,
        alt: "Intérieur d'un trou d'homme : vannes et raccords au-dessus d'une cuve enterrée.",
        caption: "Trou d'homme",
      },
      {
        image: manifold,
        alt: "Tuyauteries à brides assemblées en manifold.",
        caption: "Tuyauterie de manifold",
      },
      {
        image: events,
        alt: "Rangée de tuyaux d'évent blancs le long d'un mur, avec leur signalisation.",
        caption: "Tuyauterie d'évent",
      },
      {
        image: trouHommeEvent,
        alt: "Plaque de trou d'homme équipée de ses piquages, au pied d'un tuyau d'évent.",
        caption: "Trou d'homme avec évent",
      },
      {
        image: armoireIncendie,
        alt: "Armoire d'incendie murale rouge et blanche, avec sa colonne d'alimentation.",
        caption: "Armoire d'incendie",
      },
      {
        image: lubrification,
        alt: "Enrouleurs et pistolets de distribution d'huile fixés au mur d'un atelier.",
        caption: "Matériel de lubrification",
        wide: true,
      },
      {
        image: canauxHuile,
        alt: "Piquages et flexibles de distribution d'huile raccordés sur une cuve.",
        caption: "Canaux d'huile",
      },
    ],
  },
  {
    id: "levage",
    title: "Levage et mise en place de cuves",
    summary: "Transport et pose de cuves avec le camion-grue de l'entreprise.",
    expertise: "stations-service-cles-en-main",
    photos: [
      {
        image: levageCamionGrue,
        alt: "Camion-grue blanc soulevant une cuve aérienne rouge, dans une zone de levage balisée par des cônes.",
        caption: "Cuve levée par le camion-grue",
        wide: true,
      },
      {
        image: levagePose1,
        alt: "Camion-grue déposant une cuve rouge derrière un muret en parpaings.",
        caption: "Pose d'une cuve dans sa rétention",
      },
      {
        image: levagePose2,
        alt: "Cuve rouge suspendue à la grue au-dessus de sa rétention.",
        caption: "Pose d'une cuve dans sa rétention",
      },
    ],
  },
  {
    id: "genie-civil",
    title: "Génie civil",
    summary: "Ferraillage, fondations et dallages.",
    expertise: "genie-civil",
    photos: [
      {
        image: casierBerrechid,
        alt: "Dallage en béton neuf devant un portail rouge et des murs blancs.",
        caption: "Réparation de casier — Gazberr, Berrechid",
        wide: true,
      },
      {
        image: ferraillageDalle,
        alt: "Treillis d'armatures posé sur une grande surface avant bétonnage, avec une équipe de topographie.",
        caption: "Ferraillage d'un dallage",
      },
      {
        image: fouilleFerraillee,
        alt: "Tranchée de fondation garnie de ses armatures, sur un chantier.",
        caption: "Fouille et armatures d'une fondation",
      },
    ],
  },
], ["image", "alt"]);

/** Photos mises en avant sur la page d'accueil. */
export const featuredProjectPhotos: ProjectPhoto[] = [
  projectGroups[2].photos[0],
  projectGroups[1].photos[0],
  projectGroups[0].photos[0],
];

/** Photos d'un métier, pour illustrer sa page. */
export function photosForExpertise(slug: string): ProjectPhoto[] {
  return projectGroups.filter((group) => group.expertise === slug).flatMap((group) => group.photos);
}

export const photoCredit = typographie("Photographies : 4S, dossier de présentation de l'entreprise.");
