<script setup lang="ts">
import type { ArticleSection } from "~/data/project-articles";

defineProps<{ section: ArticleSection }>();
</script>

<template>
  <section class="article-section" :aria-labelledby="section.id">
    <h2 :id="section.id" tabindex="-1">
      {{ section.title }}
    </h2>
    <div class="article-section__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.article-section {
  display: grid;
  gap: 0.65rem;
  min-width: 0;
  font-size: clamp(1rem, 1.7cqi, 1.125rem);
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.article-section h2 {
  padding-block-end: 0.4rem;
  border-bottom: 1px solid var(--accent);
  font: 700 clamp(1.7rem, 3cqi, 2.15rem) / 1.15 var(--font-display);
  scroll-margin-block: 5rem;
  text-shadow: 0 0 8px color-mix(in srgb, var(--light) 35%, transparent);
}

@media (width >= 75rem) and (height >= 44rem) and (orientation: landscape) {
  .article-section h2 {
    scroll-margin-block: 0.75rem;
  }
}

.article-section__body {
  display: grid;
  gap: 0.75rem;
  min-width: 0;
}

.article-section__body :deep(h3) {
  font-weight: 750;
  line-height: 1.35;
  color: var(--color-moonlight);
}

.article-section__body :deep(ul),
.article-section__body :deep(ol) {
  display: grid;
  gap: 0.35rem;
  padding-inline-start: 1.35rem;
}

.article-section__body :deep(ul) {
  list-style: disc;
}

.article-section__body :deep(ol) {
  list-style: decimal;
}

.article-section__body :deep(li::marker) {
  color: var(--accent);
}

.article-section__body :deep(.article-features),
.article-section__body :deep(.article-steps) {
  gap: 0.75rem;
}

.article-section__body :deep(.article-features h3 + p),
.article-section__body :deep(.article-steps h3 + p),
.article-section__body :deep(li p + p) {
  margin-block-start: 0.2rem;
}

.article-section__body :deep(dl) {
  display: grid;
  gap: 0.65rem;
  padding: clamp(0.75rem, 2cqi, 1rem);
  border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
  border-radius: 0.75rem;
  background: rgb(11 10 31 / 36%);
}

.article-section__body :deep(dl > div) {
  display: grid;
  gap: 0.15rem 0.75rem;
  min-width: 0;
}

.article-section__body :deep(dt) {
  color: var(--accent);
  font-weight: 750;
}

.article-section__body :deep(.article-facts),
.article-section__body :deep(.article-example) {
  display: grid;
  gap: 0.65rem;
}

.article-section__body :deep(.article-example),
.article-section__body :deep(.article-note),
.article-section__body :deep(blockquote) {
  padding: 0.75rem 1rem;
  border-inline-start: 3px solid var(--accent);
  border-radius: 0.35rem;
  background: rgb(11 10 31 / 45%);
}

.article-section__body :deep(.article-kicker) {
  color: var(--accent);
  font-weight: 700;
}

.article-section__body :deep(code) {
  padding: 0.1em 0.3em;
  border-radius: 0.25em;
  background: var(--color-night-950);
  color: var(--accent);
  font-size: 0.95em;
}

.article-section__body :deep(figure) {
  display: grid;
  gap: 0.4rem;
  width: 100%;
  margin-inline: auto;
}

.article-section__body :deep(.article-figure--portrait) {
  max-width: 23rem;
}

.article-section__body :deep(figure img) {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--light);
  border-radius: 0.75rem;
}

.article-section__body :deep(figcaption) {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  text-align: center;
}

.article-section__body :deep(.article-flow),
.article-section__body :deep(.article-actions) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.article-section__body :deep(.article-flow > div) {
  display: grid;
  flex: 1 1 7rem;
  min-width: 0;
  padding: 0.65rem;
  border: 1px solid var(--accent);
  border-radius: 0.5rem;
  background: rgb(11 10 31 / 45%);
  text-align: center;
}

.article-section__body :deep(.article-flow > span) {
  color: var(--accent);
}

.article-section__body :deep(a:not(.magic-button)) {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

@container (width >= 36rem) {
  .article-section__body :deep(dl > div) {
    grid-template-columns: minmax(0, 30%) minmax(0, 1fr);
  }
}
</style>
