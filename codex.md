# Plan d’actions — audit du portfolio

> Audit initial du 21 décembre 2026. Ce fichier consigne les travaux à réaliser. Les éléments ci-dessous n’ont pas encore été corrigés.

## Priorité 1 — Accessibilité des fiches projet

- [x] Corriger la navigation au clavier du sommaire mobile dans `app/components/projects/ProjectArticleBody.vue`. Le panneau se ferme lorsque le focus quitte le sommaire et avec Échap, qui rend le focus au résumé.
- [ ] Tester le parcours avec Tab et Maj+Tab sur les quatre fiches, panneau ouvert et fermé. Aucun élément focalisé ne doit être entièrement masqué.
- [x] Adapter le titre et l’illustration Akari dans `app/components/projects/ProjectArticleHero.vue` et `app/pages/projects/[slug].vue` : le titre garde sa largeur et l’illustration décorative est masquée sous 75 rem ou en portrait.
- [ ] Vérifier les quatre fiches à 320, 360, 375, 390, 412 et 430 px avec les réglages de police du navigateur à 100 %, 150 % et 200 %. Le titre et le sous-titre doivent rester entiers, lisibles et sans défilement horizontal.
- [x] Revoir les zones de lecture internes des articles. Sur mobile, le texte suit le défilement naturel de la page.

## Priorité 2 — Pages et adresses avant déploiement

- [x] Préserver `/a-propos/` avec une redirection permanente vers `/parcours/`.
- [x] Préserver `/technologies/` avec une redirection permanente vers `/competences/`.
- [x] Restaurer `/mentions-legales/` et l’ajouter au pied de page.
- [x] Restaurer `/politique-de-confidentialite/` et décrire Cloudflare, les e-mails et le stockage local utilisés.
- [x] Harmoniser les URL avec ou sans barre oblique finale. Les routes connues redirigent vers les URL canoniques; sitemap et balises canoniques concordent.
- [x] Garder les anciennes URL de fiches `/projects/.../` accessibles.
- [ ] Unifier les pages d’erreur. Une adresse inconnue affiche une page française personnalisée. Un slug de projet inconnu affiche actuellement l’erreur Nuxt par défaut en anglais. Tester aussi le statut HTTP 404 après génération et sur l’hébergeur.
- [ ] Si elle est toujours exacte, reprendre près du contact ou du CV l’information de disponibilité pour un CDI en juillet 2027, présente sur le site en ligne.

## Priorité 3 — Réduire les coûts de chargement sur mobile

- [x] Réduire la priorité du décor dans `app/components/scenery/FantasyBackground.vue` et `app/layouts/default.vue`; son chargement est différé sur les pages longues.
- [x] Sur les fiches, donner une priorité élevée à la capture principale et basse avec chargement différé à Akari décorative.
- [ ] Mesurer le temps de blocage sur Parcours avant d’alléger les effets ou l’hydratation. Les trois essais mobiles ont varié, il faut éviter d’attribuer ce coût à un composant sans nouvelle mesure.
- [ ] Relancer plusieurs mesures mobiles et ordinateur après les changements. En production, examiner aussi les données réelles disponibles pour LCP, INP et CLS, séparément par type d’appareil.

## Priorité 4 — Lisibilité et cohérence

- [x] Relever les tailles minimales de l’accroche et des technologies de l’accueil.
- [ ] Tester le recadrage du décor de la page Contact en paysage. L’image paraît étirée autour de 844 × 390 px.
- [ ] Vérifier manuellement les contrastes sur décor, en particulier le slogan rose et le sous-titre de Parcours. Les tests automatiques ne tranchent pas complètement les éléments posés sur des images.
- [ ] Uniformiser le ton éditorial. Le site alterne entre tutoiement et vouvoiement.
- [x] Uniformiser l’écriture de « Vue.js » dans les textes.
- [ ] Harmoniser le style des sous-titres et des boutons entre Contact, les collections et les fiches projet, en conservant la direction artistique actuelle.
- [x] Harmoniser les libellés et les comportements des liens vers le CV. L’accueil et Parcours indiquent le téléchargement du PDF.
- [x] Raccourcir et réorganiser l’introduction de Miam DV.
- [x] Sur Parcours, rendre la zone défilante plus facile à repérer avec une barre visible et un intitulé explicite.

## Priorité 5 — Points du site public actuel

Ces constats concernent le site actuellement en ligne et son bandeau de cookies, absent de la refonte locale auditée.

- [ ] À 320 × 568 px, empêcher le bandeau de cookies de recouvrir entièrement le contrôle qui reçoit le focus clavier. Vérifier le parcours avant tout choix de consentement.
- [ ] En production, diagnostiquer les réponses HTTP 503 intermittentes observées dans Chrome sur les deux fichiers JS préchargés `/_nuxt/cn3-0l84.js` et `/_nuxt/DSIC46jk.js`. Leur accès direct répondait 200 au moment du contrôle.
- [ ] Diagnostiquer les différences d’hydratation Vue signalées sur les pages légales. Comparer leur HTML initial et leur rendu côté client.

## Vérifications de clôture

- [ ] Refaire les parcours clavier des menus, sommaires, articles, chronologie, liens de contact et contrôles de consentement.
- [ ] Refaire les essais à 320 px, en paysage, avec agrandissement du texte, animations réduites et couleurs forcées.
- [ ] Vérifier manuellement les contrastes et faire des essais avec NVDA et VoiceOver, Firefox et Safari, ainsi que sur appareils physiques.
- [ ] Refaire la génération et le contrôle TypeScript après les corrections.
- [ ] Vérifier que les redirections, pages légales, canoniques, sitemap et statuts 404 sont corrects sur l’hébergement.
- [ ] Reprendre les mesures de performance après mise en production.

## Repères de l’audit

- La refonte locale comprend neuf pages. Sur 18 formats d’écran testés à taille de police normale, aucun débordement horizontal global n’a été observé.
- Lighthouse sur la refonte locale a donné 100/100 en accessibilité automatisée, SEO et bonnes pratiques sur les neuf pages. Les performances ordinateur étaient à 100/100. Les performances mobiles allaient de 85 à 98/100 selon les pages, avec un LCP médian entre 1,05 et 2,93 secondes dans les simulations.
- Les 35 liens d’ancre des fiches ont été vérifiés aux formats mobile et ordinateur.
- Une bonne note automatisée ne certifie pas la conformité RGAA ou WCAG. Les essais manuels indiqués ci-dessus restent nécessaires.
- Le site public et la refonte du dépôt ne partagent pas les mêmes pages. Traiter séparément les constats de production et ceux de la refonte.
- Rapport illustré complet : [Audit-portfolio-2026-12-21.html](</home/diogo/Documents/Audit-portfolio-2026-12-21.html>).

## Contrôles effectués le 22 décembre 2026

- `pnpm typecheck` et `pnpm generate` passent après les changements. Les 12 URL du sitemap ont un fichier généré et une balise canonique concordante.
- Sur le site public, `/a-propos/` et `/technologies/` répondent en redirection permanente; les deux pages légales et les quatre anciennes fiches `/projects/.../` répondent en 200. Les URL sans barre oblique finale contrôlées redirigent vers leur forme canonique. Une adresse de projet inconnue répond en 404.
- Les deux fichiers JS mentionnés dans l’audit ont répondu deux fois en 200 pendant ce contrôle. Cela ne permet pas de diagnostiquer les 503 intermittents.
- Les pages légales publiques servent un HTML initial rendu côté serveur. Aucun bandeau cookies n’a été trouvé dans le HTML public contrôlé.
- Restent à faire : essais clavier et visuels aux tailles et agrandissements demandés, contrastes manuels, NVDA/VoiceOver et appareils physiques; mesures Lighthouse avant/après et données réelles Web Vitals; contrôles après déploiement du nouveau build; diagnostics répétés des 503 et des éventuels écarts d’hydratation.
