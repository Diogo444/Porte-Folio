<script setup lang="ts">
import HomeHero from "~/components/home/HomeHero.vue";
import FantasyBackground from
  "~/components/scenery/FantasyBackground.vue";

useSeoMeta({
  title: "Diogo Andrade — Développeur web",
  description:
    "Portfolio de Diogo Andrade, développeur web à Besançon."
});
</script>

<template>
  <div class="home-page">
    <FantasyBackground />

    <div class="home-content">
      <HomeHero />
    </div>
  </div>
</template>

<style scoped>
.home-page {
  position: relative;
  isolation: isolate;

  flex: 1;

  background-color: var(--color-background);
}

.home-content {
  position: relative;
  z-index: var(--z-content);

  width: 100%;
  max-width: var(--layout-max-width);
  margin-inline: auto;

  padding-top: calc(var(--navbar-height) + 2rem);
  padding-inline: var(--layout-padding);
  padding-bottom: 2rem;
}

@media (max-height: 36rem) {
  .home-content {
    padding-top: calc(var(--navbar-height) + 0.75rem);
    padding-bottom: 0.5rem;
  }
}
</style>
