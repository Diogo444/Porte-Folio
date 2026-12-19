<script setup lang="ts">
defineProps<{ title: string }>();
</script>

<template>
  <div class="section-page">
    <article>
      <h1>{{ title }}</h1>
      <slot />
      <NuxtLink to="/" prefetch-on="interaction">Retour à l’accueil</NuxtLink>
    </article>
  </div>
</template>

<style scoped>
.section-page {
  display: grid;
  place-items: center;
  padding: clamp(1rem, 4vw, 3rem);
  font-family: var(--font-sans);
}

article {
  display: grid;
  gap: 1.25rem;
  width: min(100%, 38rem);
  min-width: 0;
  padding: clamp(1.25rem, 5vw, 3rem);
  border: 1px solid var(--color-purple-200);
  border-radius: 2rem;
  background: rgb(21 20 57 / 94%);
  box-shadow: 0 0 2rem rgb(197 155 227 / 30%);
  overflow-wrap: anywhere;
  font-size: 1.125rem;
}

h1 {
  font: 700 var(--text-heading-1) / 1.1 var(--font-display);
  text-shadow: 0 0 1rem var(--color-pink-600);
}

article :deep(a) {
  color: var(--color-pink-200);
  text-decoration: underline;
  text-underline-offset: 0.2em;
  justify-self: start;
}
</style>
