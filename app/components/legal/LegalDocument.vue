<script setup lang="ts">
import { ArrowLeft } from "lucide-vue-next";
import PageHeading from "~/components/layout/PageHeading.vue";
import ProjectPanel from "~/components/ui/ProjectPanel.vue";

defineProps<{
  title: string;
  description: string;
  updatedAt?: string;
}>();
</script>

<template>
  <article class="legal-page" aria-labelledby="legal-title">
    <NuxtLink to="/" prefetch-on="interaction" class="legal-page__back">
      <ArrowLeft :size="18" aria-hidden="true" />
      <span>Retour à l’accueil</span>
    </NuxtLink>

    <PageHeading
      title-id="legal-title"
      class="legal-page__heading"
      :title="title"
      :description="description"
    />

    <ProjectPanel class="legal-page__panel" color="blue" stars="corners" deep>
      <div class="legal-page__content">
        <p v-if="updatedAt" class="legal-page__updated">
          Dernière mise à jour : {{ updatedAt }}
        </p>

        <slot />
      </div>
    </ProjectPanel>
  </article>
</template>

<style scoped>
.legal-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: clamp(1rem, 2vw, 1.5rem);
  width: 100%;
  max-width: calc(56rem + 2 * var(--layout-padding));
  margin-inline: auto;
  padding: clamp(1rem, 2vw, 2rem) var(--layout-padding) clamp(2rem, 4vw, 3.5rem);
  font-family: var(--font-sans);
}

.legal-page__back {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding-inline: 0.875rem;
  border: 1px solid var(--navbar-border);
  border-radius: 2rem;
  background: rgb(21 20 57 / 85%);
  color: var(--color-moonlight);
  text-decoration: underline;
  text-underline-offset: 0.2em;
  text-shadow: 0 1px 4px var(--color-night-950);
  transition: border-color var(--navbar-transition), background var(--navbar-transition);
}

.legal-page__back:hover {
  background: rgb(34 32 77 / 92%);
  border-color: var(--color-purple-200);
}

.legal-page__heading {
  --collection-title-size: clamp(2rem, 5.5vw, 3.75rem);
  text-align: center;
}

.legal-page__panel {
  --panel-star-size: clamp(1.125rem, 3cqi, 1.625rem);
  --panel-cut: clamp(1rem, 3.5cqi, 1.75rem);
}

.legal-page__content {
  display: grid;
  gap: clamp(1.25rem, 2.5vw, 1.875rem);
  padding: clamp(1.5rem, 4vw, 2.75rem);
  font-size: clamp(1rem, 1.2vw, 1.0625rem);
  line-height: var(--leading-body);
  color: var(--color-text-primary);
  overflow-wrap: anywhere;
}

.legal-page__updated {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
}

.legal-page__content :deep(section) {
  display: grid;
  gap: 0.65rem;
}

.legal-page__content :deep(h2) {
  padding-block-end: 0.35rem;
  border-bottom: 1px solid color-mix(in srgb, var(--color-purple-200) 45%, transparent);
  font: 700 clamp(1.45rem, 2.5vw, 1.9rem) / 1.2 var(--font-display);
  color: var(--color-moonlight);
  text-shadow: 0 0 10px rgb(173 160 255 / 35%);
}

.legal-page__content :deep(h3) {
  margin-top: 0.35rem;
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-blue-200);
}

.legal-page__content :deep(code) {
  padding: 0.1em 0.35em;
  border-radius: 0.25em;
  background: var(--color-night-950);
  color: var(--color-blue-200);
  font-size: 0.92em;
}

.legal-page__content :deep(ul) {
  display: grid;
  gap: 0.45rem;
  padding-inline-start: 1.35rem;
  list-style: disc;
}

.legal-page__content :deep(li::marker) {
  color: var(--color-blue-200);
}

.legal-page__content :deep(dl) {
  display: grid;
  gap: 0.65rem;
  padding: clamp(0.875rem, 2vw, 1.25rem);
  border: 1px solid color-mix(in srgb, var(--color-blue-200) 35%, transparent);
  border-radius: 0.75rem;
  background: rgb(11 10 31 / 42%);
}

.legal-page__content :deep(dl > div) {
  display: grid;
  gap: 0.2rem 1rem;
}

.legal-page__content :deep(dt) {
  font-weight: 700;
  color: var(--color-blue-200);
}

.legal-page__content :deep(a) {
  color: var(--color-pink-200);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.legal-page__content :deep(a:hover) {
  color: var(--color-moonlight);
}

@media (width >= 40rem) {
  .legal-page__content :deep(dl > div) {
    grid-template-columns: minmax(0, 14rem) minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .legal-page__back {
    transition: none;
  }
}

@media (forced-colors: active) {
  .legal-page {
    background: Canvas;
  }
}
</style>
