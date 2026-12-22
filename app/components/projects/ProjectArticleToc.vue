<script setup lang="ts">
import { ArrowLeft, ChevronRight } from "lucide-vue-next";
import type { ArticleSection } from "~/data/project-articles";

defineProps<{ sections: ArticleSection[] }>();
const titleId = useId();
</script>

<template>
  <nav class="article-toc" :aria-labelledby="titleId">
    <p :id="titleId" class="article-toc__title">Dans cet article</p>
    <ul role="list">
      <li v-for="section in sections" :key="section.id">
        <a :href="`#${section.id}`">
          <span>{{ section.label }}</span>
          <ChevronRight :size="16" aria-hidden="true" />
        </a>
      </li>
    </ul>
    <NuxtLink to="/projets/" prefetch-on="interaction" class="article-toc__back">
      <ArrowLeft :size="16" aria-hidden="true" />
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
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 0.5rem;
}

.article-toc a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 2.75rem;
  height: 100%;
  padding: 0.65rem 0.75rem;
  border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
  border-radius: 0.65rem;
  background: color-mix(in srgb, var(--glass) 50%, var(--color-night-950));
  text-decoration: none;
  color: var(--accent);
  line-height: 1.3;
}

.article-toc a:is(:hover, :focus-visible) {
  color: var(--color-moonlight);
  border-color: var(--accent);
  background: var(--glass);
  box-shadow: inset 0 0 8px color-mix(in srgb, var(--light) 20%, transparent);
}

.article-toc a svg {
  flex-shrink: 0;
  color: var(--accent);
}

.article-toc__back {
  justify-content: flex-start;
  margin-block-start: 0.25rem;
  background: transparent;
}

@media (width >= 75rem) and (height >= 44rem) and (orientation: landscape) {
  .article-toc ul {
    grid-template-columns: minmax(0, 1fr);
  }

  .article-toc a {
    min-height: 2.5rem;
    padding: 0.45rem 0.6rem;
  }
}
</style>
