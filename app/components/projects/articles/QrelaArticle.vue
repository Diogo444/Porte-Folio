<script lang="ts">
import type { ArticleSection } from "~/data/project-articles";

export const sections = {
  origin: { id: "origine", label: "L’origine", title: "Un outil né d’un besoin personnel" },
  types: { id: "contenus", label: "Contenus", title: "Plusieurs types de contenus dans un même générateur" },
  customization: { id: "personnalisation", label: "Personnalisation", title: "Personnaliser le QR code sans compliquer son utilisation" },
  privacy: { id: "confidentialite", label: "Confidentialité", title: "Une génération locale, sans compte" },
  development: { id: "developpement", label: "Développement", title: "Construire l’interface en JavaScript vanilla" },
  deployment: { id: "mise-en-ligne", label: "Mise en ligne", title: "Un outil déployé et mis à jour automatiquement" },
  learnings: { id: "bilan", label: "Bilan", title: "Ce que je retiens de Qrela" },
  discover: { id: "creer-un-qr-code", label: "À vous de créer", title: "Créer votre QR code avec Qrela" },
} satisfies Record<string, ArticleSection>;
</script>

<script setup lang="ts">
import ProjectArticleSection from "~/components/projects/ProjectArticleSection.vue";
import MagicButton from "~/components/ui/MagicButton.vue";
</script>

<template>
  <ProjectArticleSection :section="sections.origin">
    <p>Qrela est né d’un besoin assez simple : je cherchais un moyen de créer rapidement un QR code sans devoir ouvrir un compte ou découvrir, au moment du téléchargement, que certaines fonctions étaient payantes.</p>
    <p>J’aurais pu utiliser l’un des nombreux générateurs déjà disponibles, mais j’ai préféré créer mon propre outil. Cela me permettait de répondre à mon besoin tout en travaillant davantage avec JavaScript vanilla, sans utiliser Angular ou Vue pour gérer l’interface.</p>
    <p>Le projet a ensuite évolué pour devenir un outil public. L’objectif était de proposer un générateur gratuit, utilisable immédiatement et suffisamment complet pour ne pas se limiter à une simple URL.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.types">
    <p>Chaque choix adapte les champs affichés dans le formulaire. L’aperçu est mis à jour directement pendant la saisie, sans avoir à relancer la génération.</p>
    <ul class="article-features">
      <li>
        <h3>URL</h3>
        <p>Ouvrir un site ou une page</p>
      </li>
      <li>
        <h3>Texte</h3>
        <p>Afficher un contenu libre</p>
      </li>
      <li>
        <h3>Email</h3>
        <p>Préparer un message</p>
      </li>
      <li>
        <h3>Téléphone</h3>
        <p>Composer un numéro</p>
      </li>
      <li>
        <h3>SMS</h3>
        <p>Préparer un SMS</p>
      </li>
      <li>
        <h3>Wi-Fi</h3>
        <p>Partager les informations d’un réseau</p>
      </li>
    </ul>
    <div class="article-note">
      <p>Une fois le QR code terminé, il peut être téléchargé en <strong>PNG</strong> pour une utilisation courante ou en <strong>SVG</strong> pour conserver une image nette lors d’une impression ou d’un agrandissement.</p>
    </div>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.customization">
    <figure>
      <img
        src="/projets/qrela/apparence-640.webp"
        srcset="/projets/qrela/apparence-640.webp 640w, /projets/qrela/apparence-1280.webp 1280w"
        sizes="auto, (min-width: 75rem) 45vw, calc(100vw - 5rem)"
        width="640"
        height="360"
        alt="Options de personnalisation de Qrela avec le choix des couleurs, du style des points, des coins et l’ajout d’un logo."
        loading="lazy"
        decoding="async"
      />
      <figcaption>Les réglages d’apparence permettent d’ajuster précisément le rendu du QR code.</figcaption>
    </figure>
    <p>Je ne voulais pas limiter Qrela à la génération d’un carré noir et blanc. L’outil propose plusieurs réglages pour adapter le résultat à un site, une affiche ou un document.</p>
    <p>Il est possible de modifier la taille, la marge, le style des points, la forme des coins et les couleurs. Qrela prend également en charge les dégradés, les fonds transparents et l’ajout d’une image ou d’un logo au centre.</p>
    <p>J’ai ajouté plusieurs presets pour obtenir rapidement un style classique, sombre, coloré ou avec un contraste renforcé. Les réglages plus précis restent disponibles pour les personnes qui souhaitent créer leur propre apparence.</p>
    <p>La personnalisation doit néanmoins conserver un QR code lisible. L’interface explique donc le rôle de la marge, du contraste et du niveau de correction d’erreur.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.privacy">
    <p>Qrela fonctionne entièrement dans le navigateur. Le texte, le mot de passe Wi-Fi ou toute autre information saisie n’est pas envoyé à un serveur pour produire l’image.</p>
    <ul class="article-features">
      <li>
        <h3>Aucune inscription</h3>
        <p>Pas de compte utilisateur, de tableau de bord ni de stockage des QR codes générés.</p>
      </li>
      <li>
        <h3>Données conservées localement</h3>
        <p>Le contenu est transformé en QR code directement dans le navigateur.</p>
      </li>
      <li>
        <h3>Aucune limite de scans</h3>
        <p>Le lien n’est pas redirigé et Qrela ne suit pas le nombre d’utilisations.</p>
      </li>
    </ul>
    <p class="article-note"><strong>À savoir :</strong> les QR codes créés sont statiques. Une fois téléchargés, leur contenu ne peut plus être modifié. Pour changer une adresse ou un texte, il faut en générer un nouveau.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.development">
    <p>J’ai volontairement développé Qrela en JavaScript vanilla avec Vite. Ce choix m’a permis de travailler directement sur la gestion des événements, l’état de l’interface et la mise à jour du QR code, sans m’appuyer sur le système de composants d’un framework.</p>
    <p>La bibliothèque <code>qr-code-styling</code> prend en charge la génération et la personnalisation du QR code. Tailwind CSS permet de conserver une présentation cohérente sur ordinateur comme sur mobile.</p>
    <p>Cette organisation était importante, car l’application possède de nombreux réglages qui doivent rester synchronisés. Une modification de couleur, de contenu ou de taille doit immédiatement être visible dans l’aperçu sans provoquer une régénération inutile à chaque frappe.</p>
    <ol aria-label="Organisation du code de Qrela" class="article-steps">
      <li>
        <h3>Génération et export</h3>
        <p>Création du QR code et téléchargement en PNG ou SVG.</p>
      </li>
      <li>
        <h3>Gestion de l’interface</h3>
        <p>Événements du formulaire et mise à jour de l’aperçu.</p>
      </li>
      <li>
        <h3>État de l’application</h3>
        <p>Synchronisation du contenu et des réglages visuels.</p>
      </li>
      <li>
        <h3>Validation et presets</h3>
        <p>Contrôle des données et styles prêts à utiliser.</p>
      </li>
    </ol>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.deployment">
    <p>Qrela est construit avec Vite puis servi par Nginx dans un conteneur Docker. Le conteneur rejoint le réseau utilisé par Caddy, qui rend ensuite l’application accessible depuis son sous-domaine.</p>
    <p>Le déploiement est automatisé avec GitHub Actions. Lorsqu’une modification est envoyée sur la branche principale, le workflow se connecte à mon VPS, récupère la nouvelle version du dépôt et reconstruit le conteneur.</p>
    <p>Cette partie du projet m’a permis d’aller au-delà de la création de l’interface. Qrela est un véritable outil public que je peux corriger et faire évoluer sans effectuer manuellement toutes les étapes du déploiement.</p>
    <div aria-label="Chaîne de déploiement de Qrela" class="article-flow" role="group">
      <div><strong>GitHub Actions</strong><span>Automatisation</span></div>
      <span aria-hidden="true">→</span>
      <div><strong>Docker + Nginx</strong><span>Construction et service</span></div>
      <span aria-hidden="true">→</span>
      <div><strong>Caddy + VPS</strong><span>Mise à disposition publique</span></div>
    </div>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.learnings">
    <p>Qrela m’a permis de revenir aux bases du développement front-end en construisant une interface dynamique avec JavaScript vanilla.</p>
    <p>J’ai travaillé sur la transformation de plusieurs types de données, la synchronisation d’un formulaire avec un aperçu en temps réel, la personnalisation d’un rendu graphique et l’export dans plusieurs formats.</p>
    <p>Le projet m’a également appris à réfléchir à ce qui se passe après le développement : confidentialité des données, pages d’aide, référencement, déploiement et maintenance.</p>
    <blockquote>Aujourd’hui, Qrela est disponible gratuitement et peut être utilisé sans créer de compte. Il répond toujours au besoin qui m’avait poussé à le développer, tout en étant accessible à d’autres personnes.</blockquote>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.discover">
    <p>L’outil est disponible gratuitement, sans inscription et directement depuis votre navigateur.</p>
    <div class="article-actions">
      <MagicButton to="https://qrela.diogo-andrade.org/">Essayer Qrela</MagicButton>
      <MagicButton to="/projets/" internal variant="secondary">Voir mes autres projets</MagicButton>
    </div>
  </ProjectArticleSection>
</template>
