<script setup lang="ts">
import { ArrowLeft, House } from "lucide-vue-next";

defineProps<{ error: { statusCode?: number } }>();

useSeoMeta({
  title: "Page introuvable – Diogo Andrade",
  robots: "noindex"
});
</script>

<template>
  <main class="error-page" aria-labelledby="error-title">
    <p class="error-page__code">{{ error.statusCode ?? 500 }}</p>
    <h1 id="error-title">{{ error.statusCode === 404 ? "Page introuvable" : "Une erreur est survenue" }}</h1>
    <p v-if="error.statusCode === 404">Cette adresse ne correspond à aucune page du portfolio.</p>
    <p v-else>La page n’a pas pu être affichée. Vous pouvez revenir à l’accueil ou aux projets.</p>
    <nav class="error-page__links" aria-label="Pages utiles">
      <NuxtLink to="/" @click="clearError()">
        <House :size="18" aria-hidden="true" />
        Accueil
      </NuxtLink>
      <NuxtLink to="/projets/" @click="clearError()">
        <ArrowLeft :size="18" aria-hidden="true" />
        Tous les projets
      </NuxtLink>
    </nav>
  </main>
</template>

<style scoped>
.error-page {
  display: grid;
  justify-items: center;
  gap: 1rem;
  width: min(100% - 2 * var(--layout-padding), 50rem);
  min-height: 55svh;
  align-content: center;
  margin-inline: auto;
  padding-block: 3rem;
  text-align: center;
  color: var(--color-text-primary);
}

.error-page__code {
  color: var(--color-pink-200);
  font: 700 clamp(3rem, 12vw, 7rem) / 0.9 var(--font-display);
}

.error-page h1 {
  font: 700 clamp(2rem, 7vw, 4rem) / 1.1 var(--font-display);
}

.error-page__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-block-start: 0.75rem;
}

.error-page__links a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.5rem 1rem;
  border: 1px solid var(--color-purple-50);
  border-radius: 999px;
  color: var(--color-moonlight);
  text-decoration: underline;
  text-underline-offset: 0.2em;
  background: var(--color-night-800);
}

.error-page__links a:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
</style>
