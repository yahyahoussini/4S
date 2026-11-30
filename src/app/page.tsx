import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";

import heroTall from "@/assets/visuels/auvent-mobile.jpg";
import heroWide from "@/assets/visuels/auvent-large.jpg";
import { HeroSequence } from "@/components/hero-sequence";
import { ArrowRight } from "@/components/icons";
import { Typo } from "@/components/typo";
import { Figure, RequestBand } from "@/components/ui";
import { primaryAction, routes, site } from "@/config/site";
import { keyFacts, referenceLetters } from "@/content/company";
import { expertises, turnkeyExpertise } from "@/content/expertises";
import { featuredProjectPhotos } from "@/content/realisations";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "4S — Construction et aménagement de stations-service au Maroc",
  description:
    "4S construit et aménage des stations-service au Maroc, clés en main ou lot par lot : études, génie civil, charpente métallique, tuyauterie. Demandez une étude.",
  path: routes.home,
});

const heroAlt = "Auvent de station-service : toiture à bandeau, quatre poteaux et charpente métallique apparente.";

/** Séquences d'images de l'animation d'ouverture, rendues par `tools/visuels/sequence.js`. */
const heroSequences = {
  wide: { path: "/sequence/v1/wide", count: 40, width: 1600, height: 722 },
  tall: { path: "/sequence/v1/tall", count: 32, width: 780, height: 676 },
};

/** Cadre de l'image d'ouverture : l'image fixe, le <canvas> de l'animation et l'image finale le partagent. */
const heroFrame =
  "w-full object-cover object-[center_35%] sm:object-[center_17%] lg:absolute lg:bottom-0 lg:left-0 lg:h-auto lg:max-h-none";

function Hero() {
  const wide = getImageProps({ src: heroWide, alt: heroAlt, sizes: "100vw" });
  const tall = getImageProps({ src: heroTall, alt: heroAlt, sizes: "100vw" });

  return (
    // La section porte le défilement de l'animation ; `hero-stage` est la scène qui reste épinglée (voir `globals.css`).
    <section id="ouverture" aria-labelledby="titre-accueil" className="hero-track relative isolate lg:-mt-[var(--header-h)]">
      <div
        data-hero-sticky
        className="hero-stage lg:relative lg:flex lg:min-h-[max(43.75rem,36vw)] lg:flex-col lg:pt-[var(--header-h)]"
      >
        {/*
          Sur ordinateur, l'image garde ses proportions, calée en bas sur toute la largeur : l'auvent occupe
          toujours la moitié droite et le titre garde la moitié gauche. Le ciel de l'image est prolongé au-dessus.
          Sur téléphone et tablette, le cadrage suit la largeur de l'écran pour montrer l'auvent entier, de la
          toiture au pied des distributeurs, sans dépasser les deux tiers de la hauteur de l'écran.
          Au défilement, l'animation descend sous la piste : même image au départ, sous-sol à l'arrivée.
        */}
        <div data-hero-sticky className="hero-media relative overflow-hidden bg-[#ced2d3] lg:absolute lg:inset-0 lg:-z-10">
          <picture className="block">
            <source media="(min-width: 1024px)" srcSet={wide.props.srcSet} sizes="100vw" width={heroWide.width} height={heroWide.height} />
            <img
              {...tall.props}
              alt={heroAlt}
              // Image principale de la page : chargée tout de suite, en priorité (une seule des deux sources est téléchargée).
              loading="eager"
              fetchPriority="high"
              className={`enter-image block aspect-[4/3] max-h-[62svh] sm:aspect-[3/2] lg:aspect-auto ${heroFrame}`}
            />
          </picture>
          <HeroSequence
            wide={heroSequences.wide}
            tall={heroSequences.tall}
            trackId="ouverture"
            className={`absolute inset-0 h-full lg:inset-auto ${heroFrame}`}
          />
          <div
            aria-hidden="true"
            className="hero-veil absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(244_241_234/0.9)_0%,rgb(244_241_234/0.55)_34%,rgb(244_241_234/0)_54%)] lg:block"
          />
          <p className="caption absolute bottom-2.5 left-3 bg-paper/90 px-2 py-1 lg:bottom-4 lg:left-auto lg:right-10">
            Image de synthèse d&apos;illustration<span className="hidden sm:inline"> — pas une réalisation 4S</span>
          </p>
        </div>

        <div className="hero-copy container-site py-8 lg:flex lg:grow lg:items-center lg:pb-20 lg:pt-10">
          <div className="flex max-w-[34rem] flex-col gap-5 lg:max-w-[min(34rem,42vw)] lg:gap-6">
            <p className="enter marker marker-point">Casablanca · Maroc</p>
            {/* Sous 360 px de large, un corps un peu plus petit garde « aménagement de » sur une même ligne. */}
            <h1
              id="titre-accueil"
              style={{ "--i": 1 } as React.CSSProperties}
              className="enter h-display max-[359px]:text-[1.875rem] lg:text-[clamp(2.5rem,0.6rem+3.2vw,3.375rem)]"
            >
              <Typo>Construction et aménagement de stations-service au Maroc</Typo>
            </h1>
            <p className="enter lead max-w-[30rem]" style={{ "--i": 2 } as React.CSSProperties}>
              De l&apos;étude aux travaux, 4S prend en charge votre station clés en main ou un lot technique précis.
            </p>
            <div className="enter mt-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ "--i": 3 } as React.CSSProperties}>
              <Link href={routes.studyRequest()} className="btn btn-primary">
                {primaryAction}
                <ArrowRight />
              </Link>
              <Link href={routes.expertises} className="btn btn-secondary lg:bg-paper/70">
                Explorer nos métiers
              </Link>
            </div>
          </div>
        </div>

        {/* Légende de la fin de l'animation, sur ordinateur : ce que la descente sous la piste vient de montrer. */}
        <div className="hero-under container-site pointer-events-none absolute inset-x-0 bottom-[11vh] flex-col">
          <div className="pointer-events-auto flex max-w-[25rem] flex-col gap-3">
            <p className="marker marker-point">Sous la piste</p>
            <p className="text-[1.5rem] font-extrabold leading-[1.15] tracking-[-0.02em]">Ce que l&apos;on ne voit plus une fois la station ouverte</p>
            <p className="text-graphite">
              Cuves enterrées dans leur fosse, tuyauteries vers les distributeurs, massifs de fondation de l&apos;auvent&nbsp;: le
              génie civil et la tuyauterie de 4S.
            </p>
            <Link href={routes.expertises} className="link-arrow self-start">
              Explorer nos métiers
              <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function EntryCard({
  axis,
  marker,
  title,
  text,
  action,
  href,
  className = "",
}: {
  axis: string;
  marker: string;
  title: string;
  text: string;
  action: string;
  href: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`group flex flex-col gap-4 bg-ink py-10 lg:gap-[1.125rem] lg:py-14 ${className}`}>
      <span data-reveal className="marker marker-orange flex items-center gap-3">
        <span className="axis">{axis}</span>
        {marker}
      </span>
      <span data-reveal className="max-w-[30rem] text-[1.5625rem] font-bold leading-[1.15] tracking-[-0.015em] lg:text-[1.9375rem]">
        <Typo>{title}</Typo>
      </span>
      <span data-reveal className="max-w-[30rem] text-fog">
        {text}
      </span>
      <span data-reveal className="mt-1.5 flex items-center gap-4 font-bold">
        <span className="arrow-box flex h-12 w-12 items-center justify-center bg-orange text-ink transition-colors duration-300 group-hover:bg-paper">
          <ArrowRight size={20} />
        </span>
        <span className="group-hover:underline group-hover:underline-offset-4">{action}</span>
      </span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Deux entrées : le projet complet ou le lot technique */}
      <section aria-label="Par où commencer" className="on-dark border-t-[3px] border-orange bg-ink text-paper">
        <div className="container-site">
          <div className="grid gap-px bg-rule-light lg:grid-cols-2">
            <EntryCard
              axis="A"
              marker="Projet complet"
              title="Je prépare un projet de station-service"
              text="Terrain identifié ou projet à cadrer&nbsp;: 4S étudie, construit et aménage la station complète."
              action="Voir l'offre clés en main"
              href={routes.expertise(turnkeyExpertise.slug)}
              className="lg:pr-12"
            />
            <EntryCard
              axis="B"
              marker="Lot technique"
              title="Je cherche une entreprise pour un lot technique"
              text="Études, génie civil, charpente métallique ou tuyauterie&nbsp;: 4S intervient sur le lot dont vous avez besoin."
              action="Voir les métiers"
              href={routes.expertises}
              className="lg:pl-12"
            />
          </div>
        </div>
      </section>

      {/* Les cinq métiers */}
      <section aria-labelledby="titre-metiers" className="container-site py-16 lg:py-24">
        <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-16 gap-y-5 lg:mb-12">
          <div className="flex flex-col gap-4">
            <p className="marker marker-orange">Métiers 01 — 05</p>
            <h2 id="titre-metiers" className="h-section max-w-[40rem] text-[clamp(1.8125rem,1.4rem+1.9vw,2.625rem)]">
              Cinq métiers pour construire et aménager une station
            </h2>
          </div>
          <p className="max-w-[26rem] text-slate">
            Confiez-les ensemble dans une offre clés en main, ou séparément, lot par lot, selon l&apos;avancement de votre projet.
          </p>
        </div>
        <ul className="border-b border-rule">
          {expertises.map((expertise) => (
            <li key={expertise.slug} data-reveal className="border-t border-rule">
              <Link
                href={routes.expertise(expertise.slug)}
                className="row-link group grid grid-cols-[2.5rem_minmax(0,1fr)_1.5rem] items-center gap-x-4 gap-y-1.5 py-5 lg:grid-cols-[3.25rem_minmax(0,1fr)_minmax(0,1.3fr)_2.75rem] lg:gap-x-7 lg:py-6"
              >
                <span className="font-mono text-sm font-medium text-orange-deep">{expertise.number}</span>
                <span className="row-shift text-[1.25rem] font-bold leading-tight tracking-[-0.01em] group-hover:text-orange-deep lg:text-[1.5625rem]">
                  <Typo>{expertise.title}</Typo>
                </span>
                <span className="col-start-2 text-[0.96875rem] text-slate lg:col-start-3 lg:text-base">{expertise.tagline}</span>
                <span className="row-arrow col-start-3 row-start-1 flex justify-end lg:col-start-4 lg:justify-center">
                  <ArrowRight size={20} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Travaux réalisés */}
      <section aria-labelledby="titre-realisations" className="border-t border-rule">
        <div className="container-site py-16 lg:py-24">
          <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
            <div className="flex flex-col gap-4">
              <p className="marker marker-orange">Sur le terrain</p>
              <h2 id="titre-realisations" className="h-section max-w-[36rem]">
                Des installations posées, raccordées et livrées
              </h2>
            </div>
            <Link href={routes.projects} className="link-arrow">
              Voir les réalisations
              <ArrowRight />
            </Link>
          </div>
          {/* Trois colonnes dès la tablette : les photos du dossier sont petites et ne s'étirent pas en pleine largeur. */}
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
            {featuredProjectPhotos.map((photo) => (
              <Figure
                key={photo.caption}
                image={photo.image}
                alt={photo.alt}
                caption={photo.caption}
                kind="realisation"
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                imageClassName="aspect-[3/2]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* L'entreprise en quelques repères */}
      <section aria-labelledby="titre-entreprise" className="bg-stone">
        <div className="container-site grid gap-x-20 gap-y-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:py-24">
          <div data-reveal className="flex flex-col gap-5">
            <p className="marker marker-orange">L&apos;entreprise</p>
            <h2 id="titre-entreprise" className="h-section max-w-[32rem]">
              Une société de Casablanca, à l&apos;œuvre depuis {site.foundedYear}
            </h2>
            <p className="max-w-[32rem] text-slate">
              {site.name}, {site.legalName}, réunit 26 collaborateurs. Depuis ses bureaux de Casablanca et son atelier de Nouaceur,
              l&apos;entreprise intervient dans tout le Royaume.
            </p>
            <p className="max-w-[32rem] text-slate">
              {referenceLetters.map((letter) => letter.client).join(" et ")} lui ont délivré des attestations de référence pour des
              travaux de tuyauterie et de génie civil en stations-service.
            </p>
            <Link href={routes.company} className="link-arrow self-start">
              Découvrir l&apos;entreprise
              <ArrowRight />
            </Link>
          </div>
          <dl data-reveal className="grid grid-cols-2 gap-px self-start border border-rule bg-rule">
            {keyFacts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2 bg-stone px-4 pb-6 pt-5 sm:px-6 sm:pb-7 sm:pt-6">
                <dt className="marker">{fact.label}</dt>
                <dd className="text-[1.25rem] font-bold leading-tight sm:text-2xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RequestBand id="titre-demande" />
    </>
  );
}
