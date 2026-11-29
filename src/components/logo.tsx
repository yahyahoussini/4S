import Image, { getImageProps } from "next/image";

import logoFull from "@/assets/marque/logo-4s.png";
import logoMark from "@/assets/marque/logo-4s-mark.png";
import { site } from "@/config/site";

/**
 * Logo 4S. Sur petit écran, seul le symbole est affiché ; à partir de 640 px,
 * le symbole et le nom. Le fichier a un fond transparent conçu pour les fonds
 * clairs : sur fond sombre, utiliser `plate` pour le poser sur un cartouche.
 */
export function Logo({ plate = false, alwaysFull = false }: { plate?: boolean; alwaysFull?: boolean }) {
  const alt = `${site.name} — ${site.legalName}`;
  const full = getImageProps({ src: logoFull, alt, height: 56, width: Math.round((56 * logoFull.width) / logoFull.height) });
  const mark = getImageProps({ src: logoMark, alt, height: 44, width: Math.round((44 * logoMark.width) / logoMark.height) });

  const image = alwaysFull ? (
    <Image src={logoFull} alt={alt} sizes="200px" className="h-14 w-auto" />
  ) : (
    <picture>
      <source media="(min-width: 640px)" srcSet={full.props.srcSet} width={full.props.width} height={full.props.height} />
      <img {...mark.props} alt={alt} loading="eager" className="h-11 w-auto sm:h-12 lg:h-14" />
    </picture>
  );

  if (!plate) return image;
  return <span className="inline-flex bg-paper px-3 py-2">{image}</span>;
}
