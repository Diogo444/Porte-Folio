<script lang="ts">
import type { ArticleSection } from "~/data/project-articles";

export const sections = {
  need: { id: "besoin-de-depart", label: "Le besoin de départ", title: "Une interface plus directe pour les transports de Besançon" },
  facts: { id: "informations", label: "Informations rapides", title: "Informations rapides sur Ginku" },
  features: { id: "fonctionnalites", label: "Fonctionnalités", title: "Ce que permet l’application" },
  accessibility: { id: "accessibilite", label: "Accessibilité", title: "Des choix d’accessibilité intégrés au code" },
  architecture: { id: "architecture", label: "Architecture", title: "Une architecture séparant l’interface et les données" },
  android: { id: "application-android", label: "Application Android", title: "Du site responsive à l’application Android" },
  automation: { id: "automatisation", label: "Automatisation", title: "Une publication Android automatisée" },
  learnings: { id: "apprentissages", label: "Ce que j’ai appris", title: "Ce que ce projet m’a appris" },
  discover: { id: "voir-ginku", label: "Voir Ginku", title: "Voir Ginku" },
} satisfies Record<string, ArticleSection>;
</script>

<script setup lang="ts">
import ProjectArticleSection from "~/components/projects/ProjectArticleSection.vue";
import MagicButton from "~/components/ui/MagicButton.vue";
</script>

<template>
  <ProjectArticleSection :section="sections.need">
    <p>Je consulte régulièrement les horaires du réseau Ginko et je souhaitais disposer d’une interface plus directe, avec une navigation claire et moins d’étapes pour accéder aux prochains passages.</p>
    <p>Le projet est également lié à mon expérience de l’accessibilité numérique. Certaines informations essentielles peuvent devenir difficiles à retrouver lorsque la structure d’une interface est complexe ou que la navigation avec une technologie d’assistance n’a pas été suffisamment prise en compte.</p>
    <p>J’ai donc commencé Ginku avec un objectif précis : rassembler les informations utiles du réseau dans une application simple, responsive et utilisable au clavier comme avec un lecteur d’écran.</p>
    <p>Je l’ai développée avec Vue.js et Node.js en portant une attention particulière à la simplicité de navigation et à l’accessibilité. Initialement disponible sur le Web, l’application existe désormais également sur Android grâce à Capacitor.</p>
    <p class="article-note">Ginku utilise les données fournies par l’API du réseau Ginko, mais constitue un projet indépendant qui n’est ni affilié ni géré par Ginko ou Grand Besançon Métropole.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.facts">
    <dl>
      <div>
        <dt>Mon rôle</dt>
        <dd>Conception de l’interface, développement front-end et backend, intégration de l’API et déploiement.</dd>
      </div>
      <div>
        <dt>Plateformes</dt>
        <dd>Application web responsive et application Android.</dd>
      </div>
      <div>
        <dt>Technologies principales</dt>
        <dd>Vue.js 3, Vite, Tailwind CSS, Node.js, Express et Capacitor.</dd>
      </div>
      <div>
        <dt>Infrastructure</dt>
        <dd>Docker, Caddy et GitHub Actions.</dd>
      </div>
    </dl>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.features">
    <p>Ginku ne se limite plus à l’affichage des horaires. Ses différentes pages permettent de retrouver les informations du réseau à partir d’une ligne, d’un arrêt, de la position de l’utilisateur ou du numéro d’un véhicule.</p>
    <ul class="article-features">
      <li>
        <h3>Recherche centralisée</h3>
        <p>La recherche de l’accueil permet de retrouver une ligne, un arrêt ou un véhicule depuis un seul champ. Les résultats sont regroupés par type afin de faciliter leur identification.</p>
      </li>
      <li>
        <h3>Horaires et favoris</h3>
        <p>Chaque arrêt affiche les prochains passages regroupés par ligne et par destination. Une ligne peut être ajoutée aux favoris pour retrouver directement ses trois prochains horaires depuis l’accueil.</p>
        <p>Les données des favoris sont actualisées automatiquement toutes les trente secondes.</p>
      </li>
      <li>
        <h3>Arrêts proches</h3>
        <p>Avec l’autorisation de l’utilisateur, Ginku utilise la géolocalisation de l’appareil pour afficher les arrêts les plus proches, leur distance et les prochains passages.</p>
        <p>Un lien permet également d’ouvrir un itinéraire vers l’arrêt sélectionné dans Google Maps.</p>
      </li>
      <li>
        <h3>Lignes et directions</h3>
        <p>Les lignes sont organisées par catégories, notamment les tramways, les Lianes et les lignes urbaines. L’utilisateur peut consulter les arrêts d’une ligne et inverser son sens de circulation.</p>
      </li>
      <li>
        <h3>Informations de trafic</h3>
        <p>Une page rassemble l’état du réseau, les perturbations en cours ou prévues et les messages associés aux différentes lignes.</p>
      </li>
      <li>
        <h3>Informations sur les véhicules</h3>
        <p>À partir du numéro d’un véhicule, Ginku peut afficher les informations disponibles sur ses équipements, son accessibilité, son énergie et certaines données en temps réel comme l’affluence ou sa position.</p>
      </li>
    </ul>
    <figure>
      <img
        src="/projets/ginku/fiche-vehicule-640.webp"
        srcset="/projets/ginku/fiche-vehicule-640.webp 640w, /projets/ginku/fiche-vehicule-1280.webp 1280w"
        sizes="auto, (min-width: 75rem) 45vw, calc(100vw - 5rem)"
        width="640"
        height="344"
        alt="Fiche du véhicule 459 indiquant son type, son énergie et ses équipements d’accessibilité"
        loading="lazy"
        decoding="async"
      />
      <figcaption>La fiche d’un véhicule rassemble les informations disponibles sur ses équipements.</figcaption>
    </figure>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.accessibility">
    <p>L’accessibilité de Ginku ne repose pas uniquement sur son apparence. J’ai intégré plusieurs comportements destinés à rendre la navigation plus compréhensible avec un clavier ou un lecteur d’écran.</p>
    <p>À chaque changement de page, le focus est déplacé vers le titre principal afin que l’utilisateur sache immédiatement où il se trouve. Un lien d’évitement permet également de rejoindre directement le contenu principal.</p>
    <p>Les boutons possèdent des intitulés explicites, la page active est indiquée dans la navigation et les icônes purement décoratives sont masquées aux technologies d’assistance.</p>
    <p>Les changements importants, comme l’actualisation des arrêts proches, sont annoncés à l’aide de zones dynamiques. La fenêtre de mise à jour Android gère également le déplacement du focus, sa restauration après fermeture et la navigation avec la touche Échap.</p>
    <ul>
      <li>Structure HTML sémantique</li>
      <li>Lien d’évitement</li>
      <li>Navigation au clavier</li>
      <li>Gestion du focus entre les pages</li>
      <li>Intitulés accessibles pour les boutons</li>
      <li>Annonces dynamiques avec aria-live</li>
      <li>Fenêtres modales avec gestion du focus</li>
      <li>Réduction des animations selon les préférences du système</li>
    </ul>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.architecture">
    <p>Le front-end est une application Vue.js 3 construite avec Vite et Vue Router. Il communique avec un backend Node.js et Express qui sert d’intermédiaire avec l’API Ginko.</p>
    <p>Ce backend évite d’exposer la clé de l’API dans le navigateur. Il normalise certaines réponses et utilise plusieurs durées de cache selon la nature des données : les informations en temps réel sont conservées moins longtemps que les informations plus stables sur les lignes ou les véhicules.</p>
    <p>Il évite également de lancer plusieurs requêtes identiques lorsqu’un même appel est déjà en cours.</p>
    <div aria-label="Architecture technique de Ginku" class="article-flow" role="group">
      <div>Application Web ou Android</div>
      <span aria-hidden="true">→</span>
      <div>Vue.js et Capacitor</div>
      <span aria-hidden="true">→</span>
      <div>API Node.js et Express</div>
      <span aria-hidden="true">→</span>
      <div>Cache du backend</div>
      <span aria-hidden="true">→</span>
      <div>API Ginko</div>
    </div>
    <p>La version Web est déployée avec Docker. Caddy sert l’application et transmet les requêtes adressées à l’API vers le conteneur backend.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.android">
    <p>J’ai utilisé Capacitor pour transformer le front-end Vue.js existant en application Android sans maintenir une seconde interface séparée.</p>
    <p>La version Android utilise les fonctionnalités natives de Capacitor pour la géolocalisation et la conservation des préférences. Les favoris et le thème sélectionné peuvent ainsi être conservés directement sur l’appareil.</p>
    <p>J’ai également développé un plugin Android spécifique pour gérer les mises à jour distribuées depuis GitHub. Lorsque l’application détecte une version plus récente, une fenêtre accessible propose de télécharger le nouvel APK. Le téléchargement passe par le gestionnaire Android et l’installation s’ouvre une fois le fichier récupéré.</p>
    <figure class="article-figure--portrait">
      <img
        src="/projets/ginku/mise-a-jour-android-360.webp"
        srcset="/projets/ginku/mise-a-jour-android-360.webp 360w, /projets/ginku/mise-a-jour-android-720.webp 720w"
        sizes="auto, min(23rem, calc(100vw - 5rem))"
        width="360"
        height="805"
        alt="Fenêtre proposant de télécharger la version 1.0.6 de l’application Ginku sur Android"
        loading="lazy"
        decoding="async"
      />
      <figcaption>La fenêtre de mise à jour affichée dans l’application Android.</figcaption>
    </figure>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.automation">
    <p>La création de l’application Android est automatisée avec GitHub Actions.</p>
    <p>Lorsqu’un tag de version au format vX.Y.Z est envoyé sur GitHub, le workflow installe les dépendances, construit le front-end, synchronise Capacitor et génère un APK signé.</p>
    <p>La signature est vérifiée avant que l’APK soit ajouté automatiquement à une release GitHub. Les informations sensibles du certificat de signature restent protégées dans les secrets du dépôt.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.learnings">
    <ul class="article-features">
      <li>
        <h3>Gérer des données dont la fréquence de mise à jour varie</h3>
        <p>Les horaires, la position des véhicules et les informations générales ne peuvent pas utiliser la même durée de cache. J’ai donc adapté la stratégie de mise en cache à chaque type de donnée afin de limiter les appels sans afficher trop longtemps des informations devenues anciennes.</p>
      </li>
      <li>
        <h3>Fiabiliser la géolocalisation</h3>
        <p>La fonctionnalité des arrêts proches doit gérer les autorisations refusées, les délais d’attente, les positions indisponibles et les déplacements de l’utilisateur. Elle arrête également les actualisations inutiles lorsque la page n’est plus visible.</p>
      </li>
      <li>
        <h3>Conserver une navigation accessible dans une SPA</h3>
        <p>Avec Vue Router, le navigateur ne replace pas automatiquement le focus lors d’un changement de vue. J’ai dû ajouter cette gestion pour que la navigation reste compréhensible avec un lecteur d’écran.</p>
      </li>
      <li>
        <h3>Distribuer une application en dehors du Play Store</h3>
        <p>La version Android m’a amené à travailler sur la signature d’un APK, les versions, les permissions d’installation, les releases GitHub et l’automatisation de la compilation.</p>
      </li>
      <li>
        <h3>Faire évoluer un projet sans tout réécrire</h3>
        <p>Le même front-end fonctionne aujourd’hui dans le navigateur et dans l’application Android. Capacitor m’a permis d’ajouter des fonctions natives tout en conservant l’architecture Vue.js existante.</p>
      </li>
    </ul>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.discover">
    <p>Ginku est toujours en cours d’évolution. Son code source est public et l’application peut être utilisée depuis un navigateur ou installée sur un appareil Android.</p>
    <div class="article-actions">
      <MagicButton to="https://ginku.diogo-andrade.org">Utiliser la version Web</MagicButton>
      <MagicButton to="https://github.com/Diogo444/Ginku/releases/latest" variant="secondary">Télécharger l’APK Android</MagicButton>
      <MagicButton to="https://github.com/Diogo444/Ginku" variant="secondary">Voir le dépôt GitHub</MagicButton>
    </div>
  </ProjectArticleSection>
</template>
