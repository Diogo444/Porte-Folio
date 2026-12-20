<script setup lang="ts">
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
import ProjectArticleToc from "~/components/projects/ProjectArticleToc.vue";
import type { Project } from "~/data/projects";
import type { ArticleSection } from "~/data/project-articles";

defineProps<{
  color: Project["color"];
  sections: ArticleSection[];
}>();
</script>

<template>
  <ProjectPanel :color="color" :stars="false" deep>
    <div class="article-body">
      <ProjectArticleToc :sections="sections" class="article-body__toc" />

      <div class="article-body__reading" role="region" aria-label="Contenu de l’article" tabindex="0">
        <slot />
      </div>
    </div>
  </ProjectPanel>
</template>

<style scoped>
.article-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "toc"
    "reading";
  align-items: start;
  gap: clamp(1.25rem, 3cqi, 2rem);
  min-width: 0;
  padding: clamp(1.25rem, 2.5cqi, 1.75rem) clamp(1.5rem, 3.5cqi, 2.25rem);
}

.article-body__toc {
  grid-area: toc;
}

.article-body__reading {
  grid-area: reading;
  display: grid;
  gap: 1.25rem;
  min-width: 0;
}

.article-body__reading:focus-visible {
  outline-offset: 0.35rem;
}

/* La maquette prévoit une zone de lecture défilante sur les grands écrans. */
@media (width >= 75rem) and (height >= 44rem) and (orientation: landscape) {
  .article-body {
    --reading-height: clamp(18rem, 41dvh, 30rem);
    grid-template-areas: "reading toc";
    grid-template-columns: minmax(0, 1fr) minmax(12rem, 25%);
    gap: clamp(1rem, 2cqi, 1.75rem);
  }

  .article-body__toc {
    max-height: var(--reading-height);
    overflow-y: auto;
    padding-inline: 0.9rem 0.25rem;
    border-inline-start: 1px solid var(--accent);
  }

  .article-body__reading {
    max-height: var(--reading-height);
    overflow-y: auto;
    padding-inline-end: 1rem;
    padding-block: 0.15rem 0.5rem;
    scrollbar-color: var(--accent) var(--color-night-950);
  }
}
</style>
