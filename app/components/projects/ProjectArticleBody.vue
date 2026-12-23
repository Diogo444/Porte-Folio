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

function closeContentsOnFocusLeave(event: FocusEvent) {
  const contents = event.currentTarget as HTMLDetailsElement;
  if (event.relatedTarget instanceof Node && !contents.contains(event.relatedTarget)) {
    contents.open = false;
  }
}

function closeContentsOnEscape(event: KeyboardEvent) {
  if (event.key !== "Escape") return;
  const contents = event.currentTarget as HTMLDetailsElement;
  if (!contents.open) return;
  event.preventDefault();
  contents.open = false;
  contents.querySelector("summary")?.focus();
}
</script>

<template>
  <ProjectPanel :color="color" :stars="false" deep>
    <div class="article-body">
      <details
        class="article-body__mobile-toc"
        @click="closeContents"
        @focusout="closeContentsOnFocusLeave"
        @keydown="closeContentsOnEscape"
      >
        <summary>
          <List :size="19" aria-hidden="true" />
          <span>Sommaire de l’article</span>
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
  --reading-height: clamp(16rem, 50dvh, 30rem);
  --toc-height: clamp(12rem, 50dvh, 30rem);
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
  position: relative;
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

.article-body__mobile-toc summary span {
  min-width: 0;
  overflow-wrap: anywhere;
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
  position: absolute;
  inset-inline: -1px;
  top: 100%;
  max-height: var(--toc-height);
  overflow-y: auto;
  padding: 0.5rem 0.75rem 0.75rem;
  border: 1px solid var(--accent);
  border-radius: 0 0 0.75rem 0.75rem;
  background: var(--color-night-800);
  overscroll-behavior-y: contain;
}

.article-body__reading {
  grid-area: reading;
  display: grid;
  gap: 1.25rem;
  min-width: 0;
  height: var(--reading-height);
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-gutter: stable;
  scrollbar-color: var(--accent) var(--color-night-950);
  padding-block: 0.15rem 0.5rem;
  padding-inline-end: 0.5rem;
  align-content: start;
}

@media (width < 75rem), (orientation: portrait) {
  .article-body {
    --reading-height: auto;
  }

  .article-body__reading {
    height: auto;
    overflow: visible;
    overscroll-behavior-y: auto;
    scrollbar-gutter: auto;
    padding-inline-end: 0;
  }
}

.article-body__reading:focus-visible {
  outline-offset: 0.35rem;
}

@container (width < 20rem) {
  .article-body {
    padding-inline: 6cqi;
  }

  .article-body__mobile-toc summary {
    gap: 0.4em;
    padding-inline: min(0.75rem, 4cqi);
  }

  .article-body__mobile-toc summary > svg:first-child {
    display: none;
  }
}

@media (height < 25rem) {
  .article-body {
    --reading-height: clamp(9rem, 100dvh - 7rem, 16rem);
    gap: 0.75rem;
    padding-block: 1rem;
  }
}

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
    overscroll-behavior-y: contain;
    padding-inline: 0.9rem 0.25rem;
    border-inline-start: 1px solid var(--accent);
  }

  .article-body__mobile-toc {
    display: none;
  }

  .article-body__reading {
    padding-inline-end: 1rem;
  }
}
</style>
