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

Le site est alors sur http://localhost:3000. Pour la version de production :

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

Les variables d'environnement sont décrites dans `.env.example`. `SITE_URL` est lue au moment du build :
tant qu'elle est absente, les pages n'annoncent pas d'URL canonique et `/sitemap.xml` répond 404.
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

## Ajouter du contenu

- **Une réalisation** : déposer la photo dans `src/assets/realisations/`, l'importer dans
  `src/content/realisations.ts` et l'ajouter à un groupe, avec sa légende et son texte alternatif.
- **Un métier** : ajouter son entrée dans `src/content/expertises.ts`, puis créer
  `src/app/expertises/<slug>/page.tsx` sur le modèle des cinq pages existantes.
- **Ponctuation** : dans `src/content/`, écrire les textes avec des espaces ordinaires. Le site rend
  insécables celles qui précèdent « : ; ? ! » et celles des guillemets (`src/lib/typographie.ts`), pour
  qu'un signe ne passe jamais seul à la ligne. Dans les pages et les composants, elles s'écrivent `&nbsp;`.

## Mise en ligne

1. Héberger le site sur un service qui exécute Node.js 20.9 ou plus récent : `npm run build`, puis `npm start`.
2. Définir `SITE_URL` avec le domaine retenu **avant** le build : URL canoniques, `robots.txt` et plan du
   site s'activent alors.
3. Compléter `src/config/site.ts` : la fin de l'adresse des bureaux (`office.district`, marquée
   « À COMPLÉTER ») et, s'il y a lieu, les autres numéros de téléphone (`phones`).
4. Facultatif : renseigner `CONTACT_TO_EMAIL` et `SMTP_*` pour recevoir aussi les demandes par e-mail.

À réunir côté 4S avant l'ouverture :

- le nom de domaine et l'hébergement ;
- l'adresse complète des bureaux et les numéros de téléphone à publier ;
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
- `src/fonts/` : Archivo et JetBrains Mono, sous licence SIL Open Font License.
