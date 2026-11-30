import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/config/site";
import { organizationJsonLd, siteUrl } from "@/lib/seo";

import "./globals.css";

// Polices servies par le site lui-même (licence SIL OFL, voir src/fonts).
const archivo = localFont({
  src: "../fonts/archivo-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-archivo",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  style: "normal",
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${site.name} — Construction et aménagement de stations-service au Maroc`,
    template: `%s — ${site.name}`,
  },
  description:
    "4S construit et aménage des stations-service au Maroc, clés en main ou lot par lot : études, génie civil, charpente métallique, tuyauterie industrielle.",
  applicationName: site.name,
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f1ea",
};

/**
 * Script de démarrage, exécuté avant le premier affichage et sans dépendre du reste du JavaScript :
 * - signale sa présence (`data-js`) et l'accord pour les animations (`data-motion`) sur <html> ;
 * - signale le mode économie de données (`data-lite`), qui désactive l'animation 3D de l'accueil ;
 * - note quand la page a défilé (`data-scrolled`), pour l'en-tête ;
 * - révèle les blocs `data-reveal` à leur entrée dans l'écran, y compris ceux ajoutés après une navigation.
 * Les styles correspondants sont dans `globals.css` (« Mouvement et interactions »).
 */
const startupScript = `(function(){var d=document.documentElement;d.setAttribute("data-js","");var m=window.matchMedia("(prefers-reduced-motion: no-preference)").matches&&"IntersectionObserver"in window&&"MutationObserver"in window;if(m)d.setAttribute("data-motion","");var c=navigator.connection;if(c&&c.saveData)d.setAttribute("data-lite","");var t=false;function s(){if(t)return;t=true;requestAnimationFrame(function(){t=false;if(window.scrollY>12)d.setAttribute("data-scrolled","");else d.removeAttribute("data-scrolled")})}window.addEventListener("scroll",s,{passive:true});s();if(!m)return;var q="[data-reveal]:not([data-revealed])";var io=new IntersectionObserver(function(es){var v=[];for(var i=0;i<es.length;i++)if(es[i].isIntersecting)v.push(es[i].target);v.sort(function(a,b){return a.compareDocumentPosition(b)&4?-1:1});v.forEach(function(e,i){e.style.setProperty("--reveal-delay",Math.min(i,7)*80+"ms");e.setAttribute("data-revealed","");io.unobserve(e);setTimeout(function(){e.style.removeProperty("--reveal-delay")},2600)})},{rootMargin:"0px 0px -6% 0px",threshold:0.06});function scan(n){if(n.nodeType!==1)return;if(n.matches(q))io.observe(n);var l=n.querySelectorAll(q);for(var i=0;i<l.length;i++)io.observe(l[i])}function go(){scan(document.body);new MutationObserver(function(r){for(var i=0;i<r.length;i++)for(var j=0;j<r[i].addedNodes.length;j++)scan(r[i].addedNodes[j])}).observe(document.body,{childList:true,subtree:true})}if(document.body)go();else document.addEventListener("DOMContentLoaded",go)})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Le script de démarrage ajoute des attributs à <html> avant que React ne prenne la main.
    <html lang={site.language} className={`${archivo.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: startupScript }} />
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu" tabIndex={-1} className="grow">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
