# Plan d’actions — audit du portfolio

> Audit initial du 21 décembre 2026. Ce fichier consigne les travaux à réaliser. Les éléments ci-dessous n’ont pas encore été corrigés.

## Priorité 1 — Accessibilité des fiches projet

- [ ] Corriger la navigation au clavier du sommaire mobile dans `app/components/projects/ProjectArticleBody.vue`. Le panneau reste ouvert lorsque Tab déplace le focus sur un lien de l’article, qui se retrouve masqué. Prévoir une fermeture lorsque le focus quitte le sommaire, et la fermeture par Échap avec retour du focus au résumé, ou placer les liens du sommaire dans le flux normal.
- [ ] Tester le parcours avec Tab et Maj+Tab sur les quatre fiches, panneau ouvert et fermé. Aucun élément focalisé ne doit être entièrement masqué.
- [ ] Adapter le titre et l’illustration Akari dans `app/components/projects/ProjectArticleHero.vue` et `app/pages/projects/[slug].vue` aux grands réglages de texte. À 320 px de large et avec une taille de police du navigateur réglée à 200 %, l’illustration empiète sur le titre Ginku et le sous-titre est découpé en fragments verticaux.
- [ ] Vérifier les quatre fiches à 320, 360, 375, 390, 412 et 430 px avec les réglages de police du navigateur à 100 %, 150 % et 200 %. Le titre et le sous-titre doivent rester entiers, lisibles et sans défilement horizontal.
- [ ] Revoir les zones de lecture internes des articles. Sur mobile, laisser de préférence la page défiler naturellement plutôt que de confiner le texte dans un cadre à défilement imbriqué.

## Priorité 2 — Pages et adresses avant déploiement

- [ ] Préserver `/a-propos/` avec une redirection permanente vers `/parcours`.
- [ ] Préserver `/technologies/` avec une redirection permanente vers `/competences`.
- [ ] Restaurer `/mentions-legales/` et l’ajouter à un emplacement facile à trouver, par exemple le pied de page.
- [ ] Restaurer `/politique-de-confidentialite/` et actualiser son contenu selon les services effectivement utilisés.
- [ ] Harmoniser les URL avec ou sans barre oblique finale. Aligner les redirections, les liens, le sitemap et les balises canoniques sur la forme que le serveur sert en 200.
- [ ] Garder les anciennes URL de fiches `/projects/.../` accessibles, ou définir des redirections si leur emplacement change.
- [ ] Unifier les pages d’erreur. Une adresse inconnue affiche une page française personnalisée. Un slug de projet inconnu affiche actuellement l’erreur Nuxt par défaut en anglais. Tester aussi le statut HTTP 404 après génération et sur l’hébergeur.
- [ ] Si elle est toujours exacte, reprendre près du contact ou du CV l’information de disponibilité pour un CDI en juillet 2027, présente sur le site en ligne.

## Priorité 3 — Réduire les coûts de chargement sur mobile

- [ ] Mesurer puis ajuster le chargement du décor dans `app/components/scenery/FantasyBackground.vue` et `app/layouts/default.vue`. Tester une priorité plus faible sur les pages où le décor n’est pas l’élément principal et vérifier les variantes d’image pour les écrans à forte densité.
- [ ] Sur les fiches, revoir les priorités de chargement du décor, d’Akari et de la capture d’écran. Donner la priorité à l’élément principal visible et comparer les résultats Lighthouse avant et après.
- [ ] Mesurer le temps de blocage sur Parcours avant d’alléger les effets ou l’hydratation. Les trois essais mobiles ont varié, il faut éviter d’attribuer ce coût à un composant sans nouvelle mesure.
- [ ] Relancer plusieurs mesures mobiles et ordinateur après les changements. En production, examiner aussi les données réelles disponibles pour LCP, INP et CLS, séparément par type d’appareil.

## Priorité 4 — Lisibilité et cohérence

- [ ] Revoir les tailles de texte secondaires de l’accueil, notamment l’accroche et les noms de technologies qui descendent à 11 ou 12 px dans certaines tailles de fenêtre.
- [ ] Tester le recadrage du décor de la page Contact en paysage. L’image paraît étirée autour de 844 × 390 px.
- [ ] Vérifier manuellement les contrastes sur décor, en particulier le slogan rose et le sous-titre de Parcours. Les tests automatiques ne tranchent pas complètement les éléments posés sur des images.
- [ ] Uniformiser le ton éditorial. Le site alterne entre tutoiement et vouvoiement.
- [ ] Uniformiser l’écriture de « Vue.js » dans les textes.
- [ ] Harmoniser le style des sous-titres et des boutons entre Contact, les collections et les fiches projet, en conservant la direction artistique actuelle.
- [ ] Harmoniser les libellés et les comportements des liens vers le CV. Sur l’accueil, préciser que le CV est un PDF et indiquer clairement s’il s’ouvre ou se télécharge.
- [ ] Raccourcir ou réorganiser l’introduction de Miam DV pour rapprocher son contenu des autres fiches projet.
- [ ] Sur Parcours, rendre la poursuite de la chronologie plus évidente lorsque la liste défile. Vérifier la lisibilité et le repérage de la zone de défilement.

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
