<script setup lang="ts">
import Akari from "~/components/character/Akari.vue";
import HomeHero from "~/components/home/HomeHero.vue";
import FantasyBackground from "~/components/scenery/FantasyBackground.vue";
import MagicalCrystal from "~/components/scenery/MagicalCrystal.vue";

useSeoMeta({
  title: "Diogo Andrade — Développeur web",
  description:
    "Portfolio de Diogo Andrade, développeur web à Besançon."
});
</script>

<template>
  <div class="home-page">
    <FantasyBackground />
    <HomeHero class="home-hero-area" />
    <MagicalCrystal class="home-crystal-area" />
    <Akari class="home-akari-area" />
  </div>
</template>

<style scoped>
.home-page {
  display: grid;
  grid-template-areas:
    "hero"
    "crystal"
    "akari";
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  align-content: center;
  gap: 2rem;
  padding: clamp(0.75rem, 4dvh, 2rem) var(--layout-padding) 0;
}

.home-hero-area {
  grid-area: hero;
}

.home-crystal-area {
  grid-area: crystal;
}

.home-akari-area {
  grid-area: akari;
}

@media (width >= 64rem) and (orientation: landscape) {
  .home-page {
    grid-template-areas:
      "akari hero    ."
      "akari crystal .";
    grid-template-columns: 1fr minmax(0, 2fr) 1fr;
    grid-template-rows: auto 1fr;
    gap: 0.75rem 0;
    padding: clamp(0.75rem, 8dvh - 2.7rem, 3rem) 0 0;
  }

  .home-crystal-area {
    padding-block-end: 3.5dvh;
  }

  .home-akari-area {
    justify-self: start;
  }
}
</style>
