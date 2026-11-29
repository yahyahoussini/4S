import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight } from "@/components/icons";
import { primaryAction, routes } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Page introuvable — 4S" },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section aria-labelledby="titre-introuvable" className="container-site flex flex-col gap-5 py-20 lg:py-28">
      <p className="enter marker marker-point">Erreur 404</p>
      <h1 id="titre-introuvable" className="enter h-page" style={{ "--i": 1 } as React.CSSProperties}>
        Cette page est introuvable
      </h1>
      <p className="enter lead max-w-[36rem]" style={{ "--i": 2 } as React.CSSProperties}>L&apos;adresse a peut-être changé. Les pages ci-dessous vous remettent sur la bonne voie.</p>
      <div className="enter mt-2 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
        <Link href={routes.home} className="btn btn-primary">
          Retour à l&apos;accueil
          <ArrowRight />
        </Link>
        <Link href={routes.expertises} className="btn btn-secondary">
          Voir les métiers
        </Link>
        <Link href={routes.studyRequest()} className="btn btn-secondary">
          {primaryAction}
        </Link>
      </div>
    </section>
  );
}
