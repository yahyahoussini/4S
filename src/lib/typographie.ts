/**
 * Typographie française des textes du site.
 *
 * L'espace qui précède « : ; ? ! » et celle qui borde les guillemets deviennent
 * insécables : un signe ne passe jamais seul au début de la ligne suivante.
 *
 * Les fichiers de `src/content/` s'écrivent avec des espaces ordinaires ; leurs
 * textes passent par `typographier()` au moment de l'export. Dans les pages et
 * les composants, l'espace insécable est écrite en toutes lettres (`&nbsp;`).
 */

const NBSP = " ";

export function typographie(text: string): string {
  return text
    .replace(/(\S) (?=[:;?!](?:\s|$|[»")\]]))/g, `$1${NBSP}`)
    .replace(/(\S) (?=»)/g, `$1${NBSP}`)
    .replace(/« (?=\S)/g, `«${NBSP}`);
}

/**
 * Applique `typographie` à tous les textes d'une structure de contenu (tableaux et objets simples).
 * `sauf` nomme les clés laissées telles quelles : textes pour les moteurs de recherche et descriptions
 * d'images, qui ne s'affichent pas et gardent des espaces ordinaires.
 */
export function typographier<T>(value: T, sauf: readonly string[] = []): T {
  if (typeof value === "string") return typographie(value) as T;
  if (Array.isArray(value)) return value.map((item) => typographier(item, sauf)) as T;
  if (value !== null && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, sauf.includes(key) ? item : typographier(item, sauf)]),
    ) as T;
  }
  return value;
}
