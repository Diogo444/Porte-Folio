<script lang="ts">
import type { ArticleSection } from "~/data/project-articles";

export const sections = {
  intro: { id: "origine", label: "Origine du projet", title: "Un projet conçu pour expérimenter" },
  flow: { id: "fonctionnement", label: "Fonctionnement", title: "Des documents Word aux résultats de recherche" },
  indexing: { id: "indexation", label: "Indexation", title: "Transformer des fichiers Word en données recherchables" },
  search: { id: "recherche", label: "Recherche", title: "Rechercher dans le contenu depuis Vue.js" },
  scope: { id: "perimetre", label: "Périmètre du projet", title: "Un prototype pensé pour fonctionner localement" },
  stack: { id: "technologies", label: "Technologies", title: "Les technologies utilisées" },
  learnings: { id: "enseignements", label: "Ce que j’ai appris", title: "Ce que cette expérimentation m’a appris" },
  discover: { id: "code-source", label: "Code source", title: "Consulter le projet" },
} satisfies Record<string, ArticleSection>;
</script>

<script setup lang="ts">
import ProjectArticleSection from "~/components/projects/ProjectArticleSection.vue";
import MagicButton from "~/components/ui/MagicButton.vue";
</script>

<template>
  <ProjectArticleSection :section="sections.intro">
    <p>CoursFinder est un petit projet personnel que j’ai développé pour découvrir Elasticsearch autrement qu’en suivant uniquement de la documentation ou quelques exemples isolés.</p>
    <p>Je voulais comprendre comment des documents pouvaient être transformés en données interrogeables par un moteur de recherche. Pour donner un cas concret à cette expérimentation, j’ai utilisé mes propres fichiers de cours au format Word.</p>
    <p>L’objectif n’était pas de construire une application destinée à être mise en ligne ou maintenue sur le long terme. Je souhaitais surtout mettre en place une chaîne complète, depuis l’importation d’un document jusqu’à l’affichage des résultats dans une interface web.</p>
    <div aria-label="Informations principales sur CoursFinder" class="article-facts" role="group">
      <dl>
        <div>
          <dt>Type</dt>
          <dd>Projet personnel expérimental</dd>
        </div>
        <div>
          <dt>Objectif</dt>
          <dd>Découvrir Elasticsearch</dd>
        </div>
        <div>
          <dt>Utilisation</dt>
          <dd>Prototype local</dd>
        </div>
        <div>
          <dt>État</dt>
          <dd>Expérimentation terminée</dd>
        </div>
        <div>
          <dt>Démonstration</dt>
          <dd>Non disponible</dd>
        </div>
      </dl>
    </div>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.flow">
    <ol aria-label="Fonctionnement général de CoursFinder" class="article-steps">
      <li>
        <h3>Document Word</h3>
        <p>Dépôt d’un fichier <code>.docx</code></p>
      </li>
      <li>
        <h3>Extraction du texte</h3>
        <p>Lecture du contenu avec Mammoth</p>
      </li>
      <li>
        <h3>Indexation</h3>
        <p>Enregistrement dans Elasticsearch</p>
      </li>
      <li>
        <h3>Recherche</h3>
        <p>Affichage des résultats avec Vue.js</p>
      </li>
    </ol>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.indexing">
    <p>La première étape consistait à récupérer le contenu de mes documents <code>.docx</code>.</p>
    <p>J’ai créé un script Node.js qui parcourt un dossier contenant les fichiers à traiter. La bibliothèque Mammoth extrait leur texte brut, sans conserver leur mise en page ni leurs images. Le nom du fichier devient ensuite le titre du document, tandis que le texte extrait constitue son contenu.</p>
    <p>Ces deux informations sont enregistrées dans un index Elasticsearch nommé <code>cours</code>. Cette partie du projet m’a permis de mieux comprendre qu’un moteur de recherche ne travaille pas directement avec les fichiers d’origine : il faut d’abord en extraire les informations utiles et les organiser sous une forme qu’il pourra indexer.</p>
    <div aria-labelledby="coursfinder-data-title" class="article-facts" role="group">
      <p class="article-kicker">Structure de l’index</p>
      <h3 id="coursfinder-data-title">Données envoyées à Elasticsearch</h3>
      <dl>
        <div>
          <dt><code>title</code></dt>
          <dd>Nom du fichier Word</dd>
        </div>
        <div>
          <dt><code>content</code></dt>
          <dd>Texte extrait du document</dd>
        </div>
        <div>
          <dt>Index utilisé</dt>
          <dd><code>cours</code></dd>
        </div>
      </dl>
      <p class="article-note">Après son indexation, chaque document est déplacé dans un dossier d’archive pour éviter qu’il soit traité une seconde fois.</p>
    </div>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.search">
    <div aria-label="Exemple de la structure d’un résultat de recherche" class="article-example" role="group">
      <h3>Cours de réseau.docx</h3>
      <p>Aperçu du contenu du document correspondant à la recherche…</p>
      <p>Score de pertinence : <strong>4,72</strong></p>
    </div>
    <p>Exemple représentant la structure d’un résultat, et non une capture de l’application.</p>
    <p>Pour tester les données indexées, j’ai développé une petite interface avec Vue.js et Tailwind CSS.</p>
    <p>L’utilisateur saisit un mot ou une expression, puis l’application interroge Elasticsearch sur deux champs : le titre du document et son contenu. La recherche utilise une requête <code>multi_match</code>, ce qui permet de rechercher le même terme dans ces deux zones.</p>
    <p>Les résultats affichent le nom du fichier, un aperçu des premières lignes de son contenu ainsi que le score de pertinence calculé par Elasticsearch. L’interface propose également quelques suggestions et permet de relancer une requête depuis la page des résultats.</p>
    <p>Le projet reste volontairement simple : le bouton prévu pour ouvrir un cours n’a notamment pas été finalisé.</p>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.scope">
    <p>Elasticsearch est lancé dans un conteneur Docker en mode nœud unique. Les données de l’index sont conservées dans un volume local afin de les retrouver après le redémarrage du conteneur.</p>
    <p>Dans cette première version, l’interface Vue communique directement avec Elasticsearch sur <code>localhost</code>. La sécurité du moteur et les restrictions CORS ont été désactivées pour simplifier les essais. Cette configuration convient à une expérimentation sur mon ordinateur, mais ne serait pas adaptée à une mise en production.</p>
    <h3>Ce qui a été réalisé</h3>
    <ul>
      <li>Importation des fichiers <code>.docx</code></li>
      <li>Extraction du texte</li>
      <li>Indexation dans Elasticsearch</li>
      <li>Recherche sur le titre et le contenu</li>
      <li>Affichage des résultats et de leur score</li>
      <li>Lancement d’Elasticsearch avec Docker</li>
    </ul>
    <h3>Ce qui n’a pas été développé</h3>
    <ul>
      <li>Consultation complète des documents</li>
      <li>API intermédiaire sécurisée</li>
      <li>Authentification</li>
      <li>Filtres avancés</li>
      <li>Déploiement public</li>
      <li>Configuration adaptée à la production</li>
    </ul>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.stack">
    <ul class="article-features">
      <li>
        <h3>Elasticsearch</h3>
        <p>Indexation et recherche plein texte</p>
      </li>
      <li>
        <h3>Vue.js</h3>
        <p>Interface de recherche et résultats</p>
      </li>
      <li>
        <h3>Node.js</h3>
        <p>Exécution du script d’importation</p>
      </li>
      <li>
        <h3>Mammoth</h3>
        <p>Extraction du texte des fichiers Word</p>
      </li>
      <li>
        <h3>Tailwind CSS</h3>
        <p>Mise en forme de l’interface</p>
      </li>
      <li>
        <h3>Docker</h3>
        <p>Lancement local d’Elasticsearch</p>
      </li>
    </ul>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.learnings">
    <p>CoursFinder m’a offert une première approche concrète d’Elasticsearch. J’ai pu découvrir le principe d’un index, l’enregistrement de documents et la recherche plein texte sur plusieurs champs.</p>
    <p>Le projet m’a également permis de relier plusieurs étapes souvent présentées séparément : lire des fichiers Word, en extraire le texte, préparer les données, les indexer puis les exploiter depuis une interface web.</p>
    <p>Avec le recul, je construirais différemment une application destinée à être réellement utilisée. J’ajouterais notamment une API entre le front-end et Elasticsearch, une configuration sécurisée, une meilleure gestion des erreurs et une véritable consultation des documents trouvés.</p>
    <blockquote>CoursFinder n’est pas un produit terminé, mais il m’a permis de comprendre toute la chaîne située entre un document Word et un résultat de recherche.</blockquote>
  </ProjectArticleSection>

  <ProjectArticleSection :section="sections.discover">
    <p>Le prototype n’est pas disponible en ligne, mais son code source reste consultable sur GitHub.</p>
    <div class="article-actions">
      <MagicButton to="https://github.com/Diogo444/CoursFinder">Voir CoursFinder sur GitHub</MagicButton>
      <MagicButton to="/projets/" internal variant="secondary">← Découvrir mes autres projets</MagicButton>
    </div>
  </ProjectArticleSection>
</template>
