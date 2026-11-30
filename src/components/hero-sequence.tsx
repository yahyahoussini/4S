"use client";

import { useEffect, useRef } from "react";

type Sequence = {
  /** Dossier public des images, par exemple `/sequence/v1/wide`. */
  path: string;
  /** Nombre d'images, numérotées `00.webp`, `01.webp`… ; `fin.webp` est la dernière en haute définition. */
  count: number;
  width: number;
  height: number;
};

/**
 * Animation 3D de l'accueil, jouée au défilement : la caméra descend sous la piste et révèle la fosse
 * des cuves, les tuyauteries et les massifs de fondation.
 *
 * Les images sont rendues à l'avance depuis la scène du projet (`tools/visuels/sequence.js`) ; la première
 * est identique à l'image fixe. Ce composant dessine, dans un <canvas> posé sur l'image, celle qui
 * correspond à la position de défilement, et publie l'avancement dans `--hero-p` (de 0 à 1) pour les
 * styles de `globals.css`.
 *
 * Il ne fait rien sans l'attribut `data-motion` de <html> (JavaScript absent, « réduire les animations »)
 * ni en mode économie de données : l'accueil garde alors son image fixe.
 */
export function HeroSequence({
  wide,
  tall,
  trackId,
  className,
}: {
  /** Séquence pour les écrans larges. */
  wide: Sequence;
  /** Séquence pour téléphone et tablette. */
  tall: Sequence;
  /** Identifiant de la section qui porte le défilement. */
  trackId: string;
  /** Classes du <canvas> : les mêmes que l'image qu'il recouvre. */
  className: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const track = document.getElementById(trackId);
    const view = canvas.current;
    const end = still.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!track || !view || !end || !root.hasAttribute("data-motion") || root.hasAttribute("data-lite") || connection?.saveData) return;
    const context = view.getContext("2d");
    if (!context) return;

    const large = window.matchMedia("(min-width: 64rem)");
    let sequence = large.matches ? wide : tall;
    let frames: (HTMLImageElement | undefined)[] = [];
    let generation = 0;
    let target = 0;
    let current = 0;
    let drawn = -1;
    let raf = 0;

    const load = () => {
      const mine = ++generation;
      frames = new Array(sequence.count);
      drawn = -1;
      view.width = sequence.width;
      view.height = sequence.height;
      end.src = `${sequence.path}/fin.webp`;
      let next = 0;
      const pump = () => {
        if (mine !== generation || next >= sequence.count) return;
        const index = next++;
        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          if (mine !== generation) return;
          frames[index] = image;
          if (index === 0) track.setAttribute("data-sequence", "ready");
          schedule();
          pump();
        };
        image.onerror = pump;
        image.src = `${sequence.path}/${String(index).padStart(2, "0")}.webp`;
      };
      // Quatre images à la fois, dans l'ordre : le début de l'animation est disponible le premier.
      for (let lane = 0; lane < 4; lane++) pump();
    };

    const measure = () => {
      // Sur ordinateur, toute la scène reste épinglée ; sur téléphone, seule l'image l'est.
      const sticky = [...track.querySelectorAll<HTMLElement>("[data-hero-sticky]")].find(
        (element) => getComputedStyle(element).position === "sticky",
      );
      if (!sticky) return;
      const distance = track.offsetHeight - sticky.offsetHeight;
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      target = distance > 0 ? Math.min(1, Math.max(0, (top - track.getBoundingClientRect().top) / distance)) : 0;
    };

    const draw = () => {
      raf = 0;
      // Le défilement est suivi avec un léger amorti : le mouvement reste fluide à la molette.
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.0006) current = target;
      track.style.setProperty("--hero-p", current.toFixed(4));
      track.setAttribute("data-phase", current > 0.42 ? "under" : "above");
      track.toggleAttribute("data-playing", current > 0.002);
      track.toggleAttribute("data-ended", current > 0.997);

      let index = Math.round(current * (sequence.count - 1));
      while (index > 0 && !frames[index]) index--;
      const frame = frames[index];
      if (frame && index !== drawn) {
        context.drawImage(frame, 0, 0, view.width, view.height);
        drawn = index;
      }
      if (current !== target) schedule();
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onScroll = () => {
      measure();
      schedule();
    };
    const onViewChange = () => {
      sequence = large.matches ? wide : tall;
      load();
      onScroll();
    };

    // Les images ne se chargent qu'une fois la page affichée et le navigateur disponible.
    const hasIdle = typeof window.requestIdleCallback === "function";
    let idle = 0;
    const start = () => {
      const run = () => {
        load();
        onScroll();
      };
      idle = hasIdle ? window.requestIdleCallback(run, { timeout: 2500 }) : Number(setTimeout(run, 600));
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    large.addEventListener("change", onViewChange);

    return () => {
      generation++;
      window.removeEventListener("load", start);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      large.removeEventListener("change", onViewChange);
      if (raf) cancelAnimationFrame(raf);
      if (hasIdle) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
      for (const name of ["data-sequence", "data-phase", "data-playing", "data-ended"]) track.removeAttribute(name);
      track.style.removeProperty("--hero-p");
    };
  }, [wide, tall, trackId]);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" className={`hero-canvas ${className}`} />
      {/* Dernière image en haute définition : elle remplace le <canvas> quand l'animation est terminée. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={still} alt="" aria-hidden="true" decoding="async" className={`hero-end ${className}`} />
    </>
  );
}
