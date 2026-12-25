# L’Atelier Zénith — Carte de visite digitale NFC (Popcard)

Carte de visite NFC de **L’Atelier Zénith (ZENITH), boutique de vêtements femme à Témara**, construite sur la même base que les cartes Caftan Lati et Maître Larbi Lotfi.
Site statique d'une seule page, simple et léger (React · TypeScript · Vite · Tailwind CSS 4 · Framer Motion), sans 3D, sans backend, prêt pour Vercel.

| | |
|---|---|
| Identité | Noir & or, comme le logo officiel « L’Atelier Zenith — Mode & Life Style » (or #9A8733) ; boutons WhatsApp / Instagram / Facebook aux couleurs officielles. Titres en Cormorant Garamond, interface en Manrope / Inter |
| Contenu | Emblème + nom + actions (Enregistrer le contact, Appeler, WhatsApp, Itinéraire, Instagram, Facebook) · cartes boutique (stories Instagram) · chaîne WhatsApp · adresse et réseaux |

---

## 1. Développement

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # vérification des types + build de production dans dist/
npm run preview      # sert dist/ en local (test sur téléphone via l'IP du réseau local)
```

Node ≥ 22.6 requis.

### Structure

```
src/
  config/
    business.ts        ← TOUTES les données client (seul fichier à modifier)
    types.ts           ← schéma de configuration (documenté)
  components/
    Hero.tsx                   haut de page : emblème, « L’Atelier Zénith », slogan, actions
    ContactActions.tsx         « Enregistrer le contact » + Appeler / WhatsApp / Itinéraire / Instagram / Facebook
    ServicesSection.tsx        cartes boutique (DM ou story Instagram) + carte « Rejoindre la chaîne »
    LocationSection.tsx        adresse, itinéraire Google Maps, copier l'adresse, numéro et réseaux sociaux
    ShareModal.tsx · StickyContact.tsx
  lib/vcard.ts                 générateur vCard 3.0 (photo incluse au build)
  lib/cardPdf.ts               carte PDF 85,6 × 54 mm (recto), liens cliquables
scripts/render-assets.mjs      régénère l'image de partage et l'icône
```

---

## 2. Informations et choix du client

Sources : profil Instagram [@latelierzenith](https://www.instagram.com/latelierzenith/), page Facebook « Latelier Zénith », [chaîne WhatsApp « Zenith »](https://whatsapp.com/channel/0029Vb7ugol4o7qNw38yXB0a) et le [lien Google Maps](https://maps.app.goo.gl/cmgG6N9SVzJrxqX7A). Tout est dans `src/config/business.ts`.

- **Téléphone** : +212 6 51 15 57 50, communiqué par le client. **WhatsApp** : les boutons ouvrent la chaîne « Zenith » (champ `contact.whatsappUrl`).
- **Commande en DM** : la bio Instagram dit « DM pour commander ». La carte « Commander en DM » ouvre directement la conversation Instagram (`https://ig.me/m/latelierzenith`, champ `contact.orderUrl`).
- **Chaîne WhatsApp** : c’est une chaîne de diffusion, pas un numéro de discussion. Elle sert aux boutons WhatsApp, au bouton « Rejoindre la chaîne » (nouveautés) et aux liens sociaux.
- **Adresse** : Témara centre-ville, confirmé par le client. Rue non communiquée ; l’itinéraire utilise le lien Google Maps fourni.
- **Logo** : logo officiel, détouré depuis la photo de l’enseigne (`source-photos/logo-photo.png`, non publié) et recoloré dans l’or de la version noir & or fournie par le client (`source-photos/logo-noir-or.png`). Fichiers : `public/brand/logo.webp` (page) et `logo.png` (carte PDF, image de partage). Le favicon reprend le « Z » étoilé du logo. Pour un rendu encore plus net, demander le fichier original (PDF, AI, SVG ou PNG haute définition) et remplacer ces fichiers.
- **Photo de la boutique** : façade envoyée par le client (`source-photos/boutique-facade.jpg`, non publiée), affichée dans la section adresse depuis `public/images/boutique.webp` (champ `office`).
- **Couleurs des réseaux** : les boutons WhatsApp, Instagram et Facebook gardent les couleurs officielles des applications (`BRAND_COLORS` dans `src/components/ui/icons.tsx`).
- **Prix, horaires** : non affichés. Les cartes « Looks », « Guide des tailles », « Avis clientes » et « Horaires » renvoient aux stories à la une d’Instagram.
- **E-mail, site web** : non renseignés. Ils apparaissent automatiquement dès qu’ils sont ajoutés.

---

## 3. Personnalisation (white-label)

Tout ce qui est propre au client est dans **`src/config/business.ts`**. Les composants ne contiennent aucune donnée client en dur.

| Clé | Rôle |
|---|---|
| `company` | Nom, activité, slogan, ligne au-dessus du titre (`eyebrow`) |
| `logo` | Fichiers `src` / `srcOnDark` optionnels. Sinon, logo typographique (sceau + wordmark Cormorant, ligne italique `overline` « L’Atelier ») |
| `profile` | Civilité (optionnelle), prénom, nom, fonction, `photo` (avatar) et `photoJpeg` (photo de la vCard) |
| `contact` | Tout est optionnel : téléphone (E.164 + affichage), 2e numéro (`phone2`), WhatsApp, lien de commande (`orderUrl` + `orderLabel`, ex. DM Instagram), e-mail, site, adresse, lien Google Maps (`mapsUrl`) |
| `theme` | Palette : `background` (noir), `soft` (noir chaud), `primary` (or clair : boutons, icônes), `primaryDark` (or du logo), `rose` (or pâle, décor), `ink` (texte ivoire), et en option `surface` (cartes), `onPrimary` (texte sur boutons or), `muted`, `line`, `gold`, `scheme: 'dark'` |
| `categories` | Cartes : titre, description, icône, lien (Instagram) ou message WhatsApp ; carte finale `cta` (lien `url`, ici la chaîne WhatsApp) |
| `office` | Photo de la boutique (optionnelle, section adresse) |
| `quote` | Message WhatsApp pré-rempli (utilisé seulement si un numéro WhatsApp est renseigné) |
| `share` | `canonicalUrl` (optionnel), titre/texte de partage |
| `social` | Instagram, Facebook, chaîne WhatsApp (+ `handle` imprimé sur la carte PDF). Ils apparaissent dans les actions rapides, la section adresse et la carte PDF |
| `seo` | Titre et description de la page |
| `popcard` | Mention « Powered by Popcard » |

**Contraste :** `rose` est décoratif. Le texte d'accent utilise `primary` (or clair, contraste AA sur noir) ; les boutons or ont un texte noir (`onPrimary`). Le QR code reste noir sur blanc pour être lu par tous les téléphones.

### Régénérer les images (couleurs, logo, photo)

```bash
npm run render:assets       # utilise Chrome installé
```

Produit `og-image.jpg` (aperçu de lien WhatsApp/Instagram) et `apple-touch-icon.png` dans `public/brand/`.
Mettre aussi à jour `public/favicon.svg` si l'emblème ou les couleurs changent.

---

## 4. Déploiement sur Vercel

1. Pousser le projet sur un dépôt Git (GitHub/GitLab/Bitbucket).
2. vercel.com : **Add New → Project → Import**. Vite est détecté ; `vercel.json` définit déjà le build, le dossier de sortie, le cache et le type `text/vcard` de `/contact.vcf`.
3. Déployer. Optionnel : **Settings → Domains** pour un domaine personnalisé, puis renseigner `share.canonicalUrl`.

En ligne de commande : `npm i -g vercel && vercel --prod`.

La vCard est générée au build depuis `business.ts` (`dist/contact.vcf`), avec les réseaux sociaux et l'adresse (et les numéros dès qu’ils sont ajoutés) : elle correspond toujours à la configuration.

---

## 5. Programmer la carte NFC

1. Cartes NTAG213/215/216 (compatibles iPhone et Android).
2. Application **NFC Tools** (iOS / Android).
3. **Écrire → Ajouter un enregistrement → URL/URI** → saisir l'**URL de production finale** (`https://…`).
4. Écrire, puis tester sur iPhone (lecture automatique dès l'iPhone XS, écran déverrouillé) et sur Android (NFC activé).
5. Optionnel : **verrouiller** la puce (irréversible), seulement après validation de l'URL finale.

Astuce : encoder une URL que vous maîtrisez dans la durée (domaine propre ou redirection) pour pouvoir changer la destination sans reprogrammer les cartes.

Le QR code du site (verso de la carte et « Partager ») pointe vers la même URL, pour les téléphones sans NFC.

---

## 6. Choix techniques

- **Simple et rapide** : pas de 3D ni de WebGL. Le site s'affiche immédiatement, même sur un téléphone d'entrée de gamme.
- **Accessibilité** : `prefers-reduced-motion` respecté, toasts `aria-live`, modale de partage avec gestion du focus et Échap.
- **vCard** : version 3.0 avec l’adresse et les profils Instagram, Facebook et WhatsApp, plus les numéros s’ils sont renseignés (photo JPEG si `profile.photoJpeg` est renseigné). Sur iOS, `/contact.vcf` ouvre la fiche native « Ajouter le contact » ; ailleurs, le fichier est téléchargé.
