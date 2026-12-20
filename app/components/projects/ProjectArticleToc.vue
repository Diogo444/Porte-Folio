<script setup lang="ts">
import { ArrowLeft } from "lucide-vue-next";
import type { ArticleSection } from "~/data/project-articles";

defineProps<{ sections: ArticleSection[] }>();
</script>

<template>
  <nav class="article-toc" aria-labelledby="article-toc-title">
    <p id="article-toc-title" class="article-toc__title">Dans cet article</p>
    <ul role="list">
      <li v-for="section in sections" :key="section.id">
        <a :href="`#${section.id}`">{{ section.label }}</a>
      </li>
    </ul>
    <NuxtLink to="/projets" prefetch-on="interaction" class="article-toc__back">
      <ArrowLeft :size="18" aria-hidden="true" />
      Retour aux projets
    </NuxtLink>
  </nav>
</template>

<style scoped>
.article-toc {
  display: grid;
  align-content: start;
  gap: 0.5rem;
  min-width: 0;
  color: var(--color-moonlight);
  font-size: 1rem;
  overflow-wrap: anywhere;
}

.article-toc__title {
  padding-block-end: 0.45rem;
  border-bottom: 1px solid var(--accent);
  font: 700 clamp(1.55rem, 2.65cqi, 1.9rem) / 1.15 var(--font-display);
}

.article-toc ul {
  display: grid;
  gap: 0.125rem;
}

.article-toc a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.25rem;
  text-decoration: underline;
  text-underline-offset: 0.2em;
  color: var(--accent);
  line-height: 1.3;
}

.article-toc a:is(:hover, :focus-visible) {
  color: var(--color-moonlight);
}

.article-toc__back {
  gap: 0.4rem;
  padding-block-start: 0.5rem;
  border-top: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
}

.article-toc__back svg {
  flex-shrink: 0;
}

@media (width >= 22rem) {
  .article-toc ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.25rem 0.5rem;
  }
}

@media (width >= 48rem) {
  .article-toc ul {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (width >= 75rem) and (height >= 44rem) and (orientation: landscape) {
  .article-toc ul {
    grid-template-columns: minmax(0, 1fr);
  }

  .article-toc a {
    min-height: 1.75rem;
  }
}
</style>
