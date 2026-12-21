<script setup lang="ts">
import { ChevronDown, List } from "lucide-vue-next";
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
import ProjectArticleToc from "~/components/projects/ProjectArticleToc.vue";
import type { Project } from "~/data/projects";
import type { ArticleSection } from "~/data/project-articles";

defineProps<{
  color: Project["color"];
  sections: ArticleSection[];
}>();

function closeContents(event: MouseEvent) {
  if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
    (event.currentTarget as HTMLDetailsElement).open = false;
  }
}
</script>

<template>
  <ProjectPanel :color="color" :stars="false" deep>
    <div class="article-body">
      <details class="article-body__mobile-toc" @click="closeContents">
        <summary>
          <List :size="19" aria-hidden="true" />
          Sommaire de l’article
          <ChevronDown class="article-body__chevron" :size="18" aria-hidden="true" />
        </summary>
        <ProjectArticleToc :sections="sections" />
      </details>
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
  display: none;
}

.article-body__mobile-toc {
  grid-area: toc;
  position: sticky;
  top: 0.5rem;
  z-index: 2;
  min-width: 0;
  border: 1px solid var(--accent);
  border-radius: 0.75rem;
  background: var(--color-night-800);
  box-shadow: 0 0 12px rgb(11 10 31 / 55%);
}

.article-body__mobile-toc summary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 3rem;
  padding: 0.65rem 0.75rem;
  cursor: pointer;
  list-style: none;
  font-weight: 650;
  line-height: 1.3;
}

.article-body__mobile-toc summary::-webkit-details-marker {
  display: none;
}

.article-body__mobile-toc summary svg {
  flex-shrink: 0;
}

.article-body__chevron {
  margin-inline-start: auto;
}

.article-body__mobile-toc[open] .article-body__chevron {
  rotate: 180deg;
}

.article-body__mobile-toc > :deep(.article-toc) {
  max-height: min(60dvh, 26rem);
  overflow-y: auto;
  padding: 0.5rem 0.75rem 0.75rem;
  border-top: 1px solid var(--accent);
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
    display: grid;
    max-height: var(--reading-height);
    overflow-y: auto;
    padding-inline: 0.9rem 0.25rem;
    border-inline-start: 1px solid var(--accent);
  }

  .article-body__mobile-toc {
    display: none;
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
