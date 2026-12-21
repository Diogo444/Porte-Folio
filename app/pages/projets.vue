<script setup lang="ts">
import CollectionPage from "~/components/layout/CollectionPage.vue";
import ProjectCard from "~/components/ui/ProjectCard.vue";
import { projects } from "~/data/projects";

const description =
  "Découvrez Ginku pour les transports à Besançon, Miam DV pour les menus accessibles, CoursFinder pour la recherche de cours et Qrela pour créer des QR codes.";

const url = useSeo(
  "Projets web et Android – Diogo Andrade",
  description
);

useHead({
  script: [{
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Mes projets – Diogo Andrade",
      description,
      url,
      inLanguage: "fr-FR",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            url: new URL(project.to, url).href
          }
        }))
      }
    })
  }]
});
</script>

<template>
  <CollectionPage
    title="Mes projets"
    description="Des applications web conçues pour répondre à des besoins concrets."
  >
    <li v-for="(project, index) in projects" :key="project.slug">
      <ProjectCard :project="project" :eager="index === 0" />
    </li>
  </CollectionPage>
</template>
