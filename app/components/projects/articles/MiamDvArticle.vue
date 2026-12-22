<script lang="ts">
import type { ArticleSection } from "~/data/project-articles";

export const sections = {
  need: { id: "besoin-de-depart", label: "Le besoin de départ", title: "Un projet né d’un besoin concret" },
  facts: { id: "informations", label: "Informations principales", title: "Informations principales sur Miam DV" },
  features: { id: "fonctionnement", label: "Fonctionnement", title: "Consulter et gérer les menus" },
  accessibility: { id: "accessibilite", label: "Accessibilité", title: "Une accessibilité intégrée au développement" },
  architecture: { id: "architecture", label: "Architecture", title: "Une application répartie en plusieurs services" },
  administration: { id: "administration", label: "Administration", title: "Une interface protégée pour gérer les contenus" },
  mcp: { id: "mcp", label: "Model Context Protocol", title: "Faciliter la publication avec MCP" },
  challenges: { id: "difficultes", label: "Défis techniques", title: "Principales difficultés" },
  learnings: { id: "enseignements", label: "Ce que j’ai appris", title: "Ce que ce projet m’a appris" },
  discover: { id: "decouvrir-miam-dv", label: "Découvrir Miam DV", title: "Découvrir Miam DV" },
} satisfies Record<string, ArticleSection>;
</script>

<script setup lang="ts">
import ProjectArticleSection from "~/components/projects/ProjectArticleSection.vue";
import MagicButton from "~/components/ui/MagicButton.vue";
</script>

<template>
  <ProjectArticleSection :section="sections.need">
    <p>À l’internat, les menus étaient principalement communiqués sur papier. Des adaptations pouvaient être proposées, notamment avec des caractères agrandis, mais ce format n’était pas toujours pratique à consulter ou disponible au moment où l’on en avait besoin.</p>
    <p>J’ai donc imaginé une application permettant de retrouver les menus de la semaine depuis n’importe quel appareil. Mon objectif n’était pas uniquement de reproduire le document papier à l’écran, mais d’organiser les informations de manière plus claire : un jour, un repas et une catégorie de plat à la fois.</p>
    <p>Miam DV reste un projet personnel. Il s’inspire directement de situations que je connais en tant que personne malvoyante et de mes échanges avec d’autres personnes déficientes visuelles.</p>
    <p>Le projet a progressivement évolué vers une application complète, avec une interface publique développée sous Angular, une administration protégée, une API NestJS, une base de données MySQL et un serveur MCP facilitant la publication des menus.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.facts">
    <dl>
      <div>
        <dt>Rôle</dt>
        <dd>Conception et développement du front-end, de l’API, de l’administration et du déploiement</dd>
      </div>
      <div>
        <dt>Technologie principale</dt>
        <dd>Angular et TypeScript</dd>
      </div>
      <div>
        <dt>Backend</dt>
        <dd>NestJS, TypeORM et MySQL</dd>
      </div>
      <div>
        <dt>Déploiement</dt>
        <dd>Docker et Caddy</dd>
      </div>
    </dl>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.features">
    <p>L’interface publique présente les menus du lundi au vendredi. Pour chaque journée, les repas du midi et du soir sont séparés, avec les différentes parties du menu : entrée, plat, fromage et dessert.</p>
    <p>L’affichage s’adapte à la taille de l’écran. Sur mobile, les journées peuvent être parcourues sous forme de cartes. Sur un écran plus large, plusieurs jours sont visibles simultanément.</p>
    <p>L’application propose également une blague ou un proverbe de la semaine. Les utilisateurs peuvent envoyer leurs propres suggestions depuis un formulaire public. Ces propositions ne sont pas publiées immédiatement : elles doivent d’abord être examinées et acceptées depuis l’espace d’administration.</p>
    <ul class="article-features">
      <li>
        <h3>Consultation des menus</h3>
        <p>Les menus sont classés par jour et par période afin de retrouver rapidement le repas recherché.</p>
      </li>
      <li>
        <h3>Suggestions des utilisateurs</h3>
        <p>Un formulaire permet de proposer une blague ou un proverbe, qui sera ensuite soumis à modération.</p>
      </li>
      <li>
        <h3>Administration</h3>
        <p>Une interface protégée permet d’ajouter, de modifier ou de supprimer les menus, de traiter les suggestions et de gérer les comptes administrateurs.</p>
      </li>
      <li>
        <h3>Mise à jour hebdomadaire</h3>
        <p>Les anciennes données sont automatiquement supprimées chaque vendredi à 16 heures afin de préparer la publication de la semaine suivante.</p>
      </li>
      <li>
        <h3>Préférences d’affichage</h3>
        <p>L’utilisateur peut choisir le thème de l’interface. Sa préférence est conservée dans le navigateur.</p>
      </li>
    </ul>
    <figure class="article-figure--portrait">
      <img
        src="/assets/img/project-miam-dv-480.webp"
        srcset="/assets/img/project-miam-dv-480.webp 480w, /assets/img/project-miam-dv-960.webp 960w"
        sizes="auto, min(23rem, calc(100vw - 5rem))"
        width="480"
        height="559"
        alt="Page d’accueil de Miam DV présentant les menus de plusieurs jours de la semaine"
        loading="lazy"
        decoding="async"
      />
    </figure>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.accessibility">
    <p>L’accessibilité a été prise en compte dès la conception du projet. L’objectif est de proposer une interface dont la structure et les retours restent compréhensibles avec différents moyens de navigation.</p>
    <p>Ce travail améliore l’utilisation de l’application avec un lecteur d’écran ou sans souris. Il ne remplace toutefois pas un audit RGAA complet : je présente donc Miam DV comme une application conçue en tenant compte de l’accessibilité, et non comme une application certifiée ou « 100 % accessible ».</p>
    <ul>
      <li>Séparation claire des jours et des repas</li>
      <li>Champs associés à leurs intitulés</li>
      <li>Erreurs et confirmations annoncées par des zones de statut</li>
      <li>Intitulés descriptifs pour les actions</li>
      <li>États de chargement et messages d’erreur</li>
      <li>Utilisation au clavier des formulaires et de l’administration</li>
      <li>Adaptation aux petits écrans et aux préférences visuelles</li>
    </ul>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.architecture">
    <p>Le front-end est développé avec Angular, TypeScript, Angular Material et Tailwind CSS. Il récupère les menus, les proverbes et les suggestions auprès d’une API REST réalisée avec NestJS.</p>
    <p>L’API utilise TypeORM pour communiquer avec une base de données MySQL. Elle gère les menus, les suggestions, les contenus publiés et les comptes administrateurs.</p>
    <p>L’espace d’administration est protégé par une authentification JWT. Le rôle de l’utilisateur et une version du jeton sont vérifiés par le backend. Lorsqu’un compte administrateur est modifié ou supprimé, ses anciens jetons peuvent être invalidés.</p>
    <div aria-label="Architecture de Miam DV reliant Angular, l’API NestJS, MySQL et le serveur MCP" class="article-flow" role="group">
      <div>Front-end Angular</div>
      <span aria-hidden="true">→</span>
      <div>API NestJS</div>
      <span aria-hidden="true">→</span>
      <div>Base MySQL</div>
      <span aria-hidden="true">←</span>
      <div>Serveur MCP</div>
    </div>
    <p>L’ensemble est réparti dans plusieurs services Docker. Caddy sert de reverse proxy et achemine les requêtes vers le front-end Angular, l’API NestJS, la base de données MySQL et le serveur MCP.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.administration">
    <p>L’administration permet d’ajouter, de modifier et de supprimer les menus, de modérer les suggestions reçues et de gérer les comptes administrateurs.</p>
    <p>La séparation entre l’interface publique et cet espace plus dense m’a amené à concevoir deux parcours différents, tout en conservant des retours clairs pour les chargements, les erreurs et les confirmations.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.mcp">
    <p>La saisie manuelle de tous les repas d’une semaine peut être répétitive. J’ai donc ajouté un serveur MCP afin d’automatiser une partie de la publication.</p>
    <ul>
      <li>Publier ou remplacer le menu d’une semaine</li>
      <li>Publier le proverbe ou la blague de la semaine</li>
      <li>Transformer un menu textuel en données structurées</li>
      <li>Supprimer les données d’une semaine déterminée</li>
    </ul>
    <p>Le serveur transmet les informations à l’API NestJS avec des permissions limitées et une limitation du nombre de requêtes. Cette partie m’a permis de travailler sur la transformation de données textuelles, leur validation et la communication entre plusieurs services.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.challenges">
    <ul class="article-features">
      <li>
        <h3>Structurer les menus</h3>
        <p>Il fallait représenter plusieurs journées, deux périodes par jour et différentes catégories de plats, tout en conservant un affichage simple à parcourir.</p>
      </li>
      <li>
        <h3>Concevoir deux interfaces différentes</h3>
        <p>L’interface publique doit rester très simple, tandis que l’administration rassemble davantage d’actions, de formulaires et d’états.</p>
      </li>
      <li>
        <h3>Gérer les retours dynamiques</h3>
        <p>Les chargements, les erreurs, les confirmations et les résultats d’une modération doivent être visibles sans perturber la navigation, y compris avec une technologie d’assistance.</p>
      </li>
      <li>
        <h3>Protéger l’administration</h3>
        <p>J’ai mis en place l’authentification, les rôles et l’invalidation des anciens jetons lorsqu’un compte administrateur est modifié.</p>
      </li>
      <li>
        <h3>Déployer plusieurs services</h3>
        <p>Docker m’a permis de séparer le front-end, l’API, la base de données et le serveur MCP tout en facilitant leur déploiement.</p>
      </li>
    </ul>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.learnings">
    <p>Miam DV m’a permis d’approfondir Angular sur une application répondant à un besoin réel. J’ai travaillé sur les composants standalone, les formulaires, les appels vers une API, la gestion des états et la création d’interfaces adaptées à différents écrans.</p>
    <p>J’ai également progressé avec NestJS, TypeORM et l’authentification JWT. Même si mon orientation reste le développement front-end, comprendre le fonctionnement du backend m’aide à mieux structurer les échanges de données et à concevoir des interfaces plus cohérentes avec l’API.</p>
    <p>Enfin, le projet m’a appris qu’une interface accessible ne repose pas sur une seule fonctionnalité. Elle demande de vérifier la structure des pages, les intitulés, les messages dynamiques, la navigation et les différents parcours utilisateur tout au long du développement.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.discover">
    <p>Le code du front-end, du backend et du serveur MCP est disponible sur GitHub.</p>
    <div class="article-actions">
      <MagicButton to="https://miamdv.diogo-andrade.org/">Voir l’application</MagicButton>
      <MagicButton to="https://github.com/Diogo444/Miam-DV" variant="secondary">Consulter le dépôt GitHub</MagicButton>
      <MagicButton to="/projets/" internal variant="secondary">Découvrir mes autres projets</MagicButton>
    </div>
  </ProjectArticleSection>
</template>
