# Notre équipe — Blaise Robotics 2026-2027

Appli pour élèves de 3e : constituer et organiser son équipe pour le concours.
Un poste par équipe, sans compte ni connexion internet (sauf pour la police d'écriture).

1. **Les membres** : prénom + photo (webcam ou import) ou avatar robot, photo de groupe,
   classe, cases « tous en 3e » et « équipe mixte ». 5 élèves maximum (règlement).
2. **Le nom** : choix de mots par thèmes + mots personnels, l'appli les combine,
   l'équipe garde ses favoris et vote (une voix par élève). Puis la **devise**.
3. **Le chef** : choisi d'un commun accord, avec justification et accord de chacun.
4. **Les rôles** : fiches des 7 rôles (missions, livrables, « fait pour toi si… », épreuves, extrait du règlement),
   mini-quiz d'orientation (top 3 par élève), tableau d'attribution titulaire / adjoint,
   ajout de rôles personnalisés, plan de l'oral généré (tout le monde parle).
5. **Le logo** : un vrai petit éditeur.
   - 10 modèles de départ (badge rond, écusson sportif, e-sport, vitesse, monogramme, SUMO, rétro pixel…).
   - Fond : 8 formes (ou sans fond), couleur ou dégradé, 7 motifs (rayures, damier, circuit, rayons…), bordure, anneau intérieur.
   - Éléments en calques : 42 symboles en 6 thèmes, textes droits ou en arc ({nom}, {init}, {devise} remplis automatiquement),
     12 polices, contour, formes (ruban, bandeau, étoiles, traits de vitesse…), dessin au crayon.
   - Clic pour sélectionner, glisser pour déplacer (aimantation au centre), flèches du clavier, annuler / rétablir.
   - Aperçu « lisible en petit ? », export PNG (fond transparent) et SVG (pour Impress ou Canva, polices intégrées).
   - Ou import / photo d'un logo dessiné sur papier.
6. **Le bilan** : liste de contrôle du règlement, organigramme PNG avec photos,
   fiche d'équipe imprimable (ou PDF), logo PNG, fichier pour le professeur.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'appli (rien à modifier) |
| `logo.js` | L'éditeur de logo (rien à modifier) |
| `reglages.js` | **Les contenus** : rôles, quiz, plan de l'oral, banque de mots, devises. C'est ici que vous modifiez |
| `logo-blaise-robotics.jpg` | Logo du concours |

Dans `reglages.js`, ne changez pas les `id` des rôles en cours d'année :
les sauvegardes des élèves ne retrouveraient plus leurs rôles.

## Photos et données

- Les photos restent **uniquement dans le navigateur du poste** et dans le fichier de sauvegarde.
  Rien n'est envoyé en ligne, même si l'appli est hébergée sur GitHub Pages.
- La webcam demande une autorisation au navigateur. Elle fonctionne en `https://` (GitHub Pages)
  ou en ouvrant le fichier directement. Sinon : bouton « 🖼 Importer » (photo prise à la tablette).
- La mixité est une simple case à cocher : le genre des élèves n'est pas enregistré.

## Sauvegarder, changer de poste, équipe suivante

- **💾 Sauvegarder** : fichier `sauvegarde-<nom>.json` complet (avec les photos), à rouvrir avec **📂 Ouvrir**.
- **🆕 Nouvelle équipe** : efface le poste pour l'équipe suivante (pensez à sauvegarder avant).
- **📨 Fichier pour le professeur** (étape 6) : `equipe-<nom>-pour-le-prof.json`, **sans photos** :
  membres, chef et justification, rôles, plan de l'oral, liste de contrôle.
  L'étape 6 affiche aussi la ligne toute prête à coller dans `assets/js/data/concours.js` (liste `equipes`).

## Mettre en ligne sur GitHub Pages

Comme l'appli du cahier des charges : déposez les fichiers de ce dossier dans un dépôt public,
activez Pages, puis remplacez `lienRetour` dans `reglages.js` et le lien de la carte dans `concours.html`.
