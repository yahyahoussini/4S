# Site 4S — Société du Spécialiste en Station Service

Site B2B en français de 4S, entreprise de construction et d'aménagement de stations-service basée à Casablanca.
Next.js 16 (App Router), TypeScript, Tailwind CSS 4.

## Lancer le site

```bash
npm install
```

```bash
npm run dev
```

Le site est alors sur http://localhost:3000 (Node.js 22 ou 24). Pour la version de production :

```bash
npm run build
```

```bash
npm start
```

Contrôles : `npm run lint` et `npm run typecheck`.

## Ce qui se règle sans toucher aux pages

| Quoi | Où |
| --- | --- |
| Identité, adresses, téléphone, e-mail, WhatsApp, LinkedIn, menu | `src/config/site.ts` |
| Domaine du site (URL canoniques, sitemap) | variable `SITE_URL` |
| Envoi des demandes par e-mail | variables `CONTACT_TO_EMAIL` et `SMTP_*` |
| Textes des cinq métiers et prestations complémentaires | `src/content/expertises.ts` |
| Présentation, moyens, HSE, références | `src/content/company.ts` |
| Photos et légendes des réalisations | `src/content/realisations.ts` |

Les variables d'environnement sont décrites dans `.env.example`. Elles sont lues au moment du build :
après un changement, il faut reconstruire le site (sur Vercel : redéployer). Tant que `SITE_URL` est
absente, les pages n'annoncent pas d'URL canonique et `/sitemap.xml` répond 404.
Les liens internes sont toujours relatifs.

## Demande d'étude

Le formulaire de `/contact` valide la saisie, puis :

1. **WhatsApp** (par défaut) : il ouvre WhatsApp sur le numéro de `site.whatsapp`, la demande déjà rédigée.
   Le site précise que rien n'est envoyé tant que le visiteur n'a pas appuyé sur « Envoyer ».
2. **E-mail**, si `CONTACT_TO_EMAIL` et la messagerie `SMTP_*` sont configurés : le serveur revalide la
   demande, l'envoie, et ne confirme qu'après acceptation par le serveur de messagerie. Un refus ou une
   panne est annoncé comme tel, et la saisie est conservée.
3. **Copie** : « Copier ma demande », puis « Ouvrir LinkedIn ». C'est le seul parcours proposé si
   `site.whatsapp` vaut `null` et qu'aucune messagerie n'est configurée.

Une page métier mène au formulaire avec sa prestation présélectionnée (`/contact?prestation=<slug>`).
Toutes les pages sont statiques, y compris `/contact` : la présélection est lue dans le navigateur.
Seul l'envoi par e-mail, s'il est configuré, exécute du code sur le serveur.

## Ajouter du contenu

- **Une réalisation** : déposer la photo dans `src/assets/realisations/`, l'importer dans
  `src/content/realisations.ts` et l'ajouter à un groupe, avec sa légende et son texte alternatif.
- **Un métier** : ajouter son entrée dans `src/content/expertises.ts`, puis créer
  `src/app/expertises/<slug>/page.tsx` sur le modèle des cinq pages existantes.
- **Animations** : un bloc marqué `data-reveal` apparaît à son entrée dans l'écran (`data-reveal="image"`
  pour une photo, `"line"` pour un filet) ; `className="enter"` anime un bloc du premier écran. Les styles
  sont dans `src/app/globals.css` (« Mouvement et interactions »), le script de démarrage dans
  `src/app/layout.tsx`. Sans JavaScript, ou si le visiteur a demandé à réduire les animations, tout le
  contenu s'affiche d'emblée.
- **Ponctuation** : dans `src/content/`, écrire les textes avec des espaces ordinaires. Le site rend
  insécables celles qui précèdent « : ; ? ! » et celles des guillemets (`src/lib/typographie.ts`), pour
  qu'un signe ne passe jamais seul à la ligne. Dans les pages et les composants, elles s'écrivent `&nbsp;`.

## Mise en ligne sur Vercel

Le dépôt est prêt pour Vercel : aucune commande ni réglage de build à modifier.

1. Sur vercel.com : **Add New → Project**, puis importer le dépôt GitHub. Vercel reconnaît Next.js.
2. Avant le premier déploiement, ou plus tard dans **Settings → Environment Variables** (environnement
   Production) : ajouter `SITE_URL` avec l'adresse définitive, par exemple `https://www.exemple.ma`.
   Facultatif : `CONTACT_TO_EMAIL` et `SMTP_*` pour recevoir aussi les demandes par e-mail.
3. Brancher le nom de domaine dans **Settings → Domains**, puis redéployer : les variables sont lues au build.

Ce que le dépôt règle déjà :

- `vercel.json` exécute les fonctions à Paris (`cdg1`), la région la plus proche du Maroc ;
- `package.json` (`engines`) retient Node.js 24, version avec laquelle le site a été vérifié, comme Node.js 22 ;
- toutes les pages sont statiques et servies par le réseau de diffusion de Vercel.

Le plan Hobby de Vercel est réservé à un usage personnel ou non commercial : pour le site d'une
entreprise, prévoir le plan Pro.

Sur un autre hébergeur, il faut Node.js 22 ou 24 : `npm run build`, puis `npm start`.

À réunir côté 4S avant l'ouverture :

- le nom de domaine et l'hébergement ;
- l'accord des sociétés nommées sur le site (clients des attestations, sites des photos, références et
  fournisseurs) ;
- les photos d'origine en grande taille, une photo d'un auvent réalisé par 4S pour l'ouverture de
  l'accueil, et le logo en format vectoriel ;
- la relecture des textes des cinq métiers et des identifiants légaux affichés sur la page Entreprise.

## Visuels et droits

- `src/assets/marque/` : logo 4S fourni par l'entreprise, détouré pour les fonds clairs.
- `src/assets/realisations/` : photographies de chantier de 4S, extraites de son dossier de présentation.
  Le site les légende « Réalisation 4S ».
- `src/assets/visuels/` : images de synthèse d'un auvent, produites pour ce projet (`tools/visuels/`).
  Le site les légende « Image de synthèse d'illustration — pas une réalisation 4S ».
- `public/sequence/` : images de l'animation d'ouverture de l'accueil (la descente sous la piste), rendues
  depuis la même scène. Elles ne se chargent qu'après l'affichage de la page, jamais sans JavaScript, avec
  « réduire les animations » ou en mode économie de données : l'accueil garde alors son image fixe.
- `src/fonts/` : Archivo et JetBrains Mono, sous licence SIL Open Font License.
