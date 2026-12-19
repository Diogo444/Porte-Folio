<script setup lang="ts">
import Akari from "~/components/character/Akari.vue";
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
      <HomeHero class="home-hero-area" />
      <Akari class="home-akari-area" />
    </div>
  </div>
</template>

<style scoped>
.home-page {
  position: relative;
  isolation: isolate;
  display: grid;
  flex: 1;

  background-color: var(--color-background);
}

.home-content {
  position: relative;
  z-index: var(--z-content);

  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  padding-top: calc(var(--navbar-height) + 2rem);
}

.home-hero-area {
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
  width: 100%;
}

.home-akari-area {
  grid-column: 1;
  grid-row: 1 / 3;
  align-self: end;
}

@media (width < 75rem) {
  .home-content {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
    padding-inline: var(--layout-padding);
  }

  .home-hero-area {
    grid-column: 1;
  }

  .home-akari-area {
    grid-row: 2;
    justify-self: center;
  }
}

@media (max-height: 36rem) {
  .home-content {
    padding-top: calc(var(--navbar-height) + 0.75rem);
  }
}
</style>
