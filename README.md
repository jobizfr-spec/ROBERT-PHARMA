# ROBERT PHARMA : guide de livraison

Application de gestion de pharmacie installable (PWA), hors ligne, base locale.

## Fichiers
- `index.html` : l'application
- `config.js` : nom, couleurs, **liens des logos en ligne**, devise
- `sw.js` : fonctionnement hors ligne
- `manifest.webmanifest` : paramètres d'installation (contient aussi les liens des icônes)

## 1. Brancher les logos en ligne
1. Héberger les images (PNG) sur un site, avec des liens directs `https://...png`.
2. Coller les liens dans `config.js` (`logo`, `icon192`, `icon512`).
3. Coller les liens des icônes 192 et 512 dans `manifest.webmanifest`.
Les logos sont mis en cache à la première ouverture avec Internet : ils restent ensuite visibles hors ligne.

## 2. Mettre en ligne (GitHub Pages)
Dépôt GitHub avec tous les fichiers à la racine > Settings > Pages > branche `main`, dossier `/ (root)`.
Adresse : `https://NOM.github.io/DEPOT/` > ouvrir dans Chrome Android > Installer.

## 3. Créer l'APK
https://www.pwabuilder.com > coller l'adresse > Package for stores > Android.

## 4. Première utilisation
1. Créer la pharmacie, le compte **administrateur** (propriétaire) et son PIN.
2. Réglages : adresse, téléphone, taux CDF/USD, marge de vente proposée.
3. Ajouter les pharmaciens (Réglages > Utilisateurs, rôle `pharmacien`).
4. Produits : nom, comprimés par plaquette, plaquettes par boîte, prix d'achat de la boîte.
   Les prix de vente (boîte, plaquette, comprimé) sont proposés automatiquement : modifier si besoin.
5. Stock > « + Entrée » : quantité, n° de lot, date d'expiration.

## Droits
- **Administrateur** : tout (tableau de bord, produits, stock, rapports, annulations, réglages, utilisateurs).
- **Pharmacien** : vendre uniquement.

## Mise à jour
Modifier les fichiers, puis changer la version dans `sw.js` (`robert-pharma-v2`...).

## Sauvegarde
Réglages > Exporter une sauvegarde (à faire chaque jour). Les données sont sur le téléphone : sans sauvegarde,
elles sont perdues si l'appareil est perdu ou réinitialisé.

## Limites de cette version
Un seul appareil (pas de synchronisation serveur), pas de chiffrement de la base locale, pas de crédit client,
d'ordonnances, de produits contrôlés ni d'inventaire par scan. Validation réglementaire à faire avant usage réel.
