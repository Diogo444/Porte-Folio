# IndexNow

Cloudflare Pages publie le portfolio depuis `main` via `npm run build`.
Le hook `prebuild` écrit un marqueur contenant uniquement le SHA Git public
pour les builds de production. Une branche de prévisualisation ne produit pas
ce marqueur. Il permet de ne jamais signaler les URL avant leur mise en ligne.

Le workflow GitHub Actions se lance après un push pertinent sur `main`.
Il attend de lire exactement ce SHA sur le domaine de production, vérifie
la clé publique IndexNow et compare le sitemap en ligne avec celui du commit.
Il vérifie que chaque URL du sitemap répond directement en HTTP 200 et porte le lien canonique attendu, puis
revérifie le SHA et effectue une seule requête POST vers IndexNow. Il annule
une exécution précédente si une nouvelle modification la remplace ; aucune
soumission n'a lieu lorsque le déploiement ne correspond pas au commit.
Les fichiers hors du site, les anciens liens, les PDF, les sous-domaines
et les URL de prévisualisation ne sont pas soumis.

Le workflow peut aussi être lancé manuellement depuis Actions, sur `main`,
après un déploiement. L'utiliser seulement pour un changement réel ou une
première notification, pas en boucle. Pour vérifier sans notifier :

    python3 scripts/indexnow.py --commit SHA_PUBLIC --dry-run

La clé est publique par conception et son fichier texte doit rester accessible
à la racine. Aucune clé secrète ni permission d'écriture GitHub n'est requise.
Un HTTP 200 ou 202 confirme l'acceptation de la requête, et non l'indexation.

Documentation :
- https://www.indexnow.org/documentation
- https://developers.cloudflare.com/pages/configuration/build-configuration/
