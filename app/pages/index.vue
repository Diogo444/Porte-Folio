<script setup lang="ts">
import Akari from "~/components/character/Akari.vue";
import HomeHero from "~/components/home/HomeHero.vue";
import HomeMagicNavigation from "~/components/home/HomeMagicNavigation.vue";

const url = useSeo(
  "Diogo Andrade – Développeur front-end à Besançon",
  "Découvrez mes projets Angular, Vue.js et TypeScript, mon parcours et mon approche de l’accessibilité numérique. Consultez mon CV ou contactez-moi."
);

useHead({
  script: [{
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url,
      mainEntity: {
        "@type": "Person",
        name: "Diogo Andrade",
        jobTitle: "Développeur front-end",
        url,
        knowsAbout: ["Angular", "Vue.js", "TypeScript", "Accessibilité numérique"]
      }
    })
  }]
});
</script>

<template>
  <div class="home-page">
    <HomeHero class="home-hero-area" />
    <Akari class="home-akari-area" />
    <HomeMagicNavigation class="home-navigation-area" />
  </div>
</template>

<style scoped>
.home-page {
  display: grid;
  grid-template-areas:
    "hero"
    "akari"
    "navigation";
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  align-content: center;
  padding-block: clamp(0.625rem, 2.75vw, 1.75rem) clamp(0.75rem, 4vw, 3rem);
}

.home-hero-area {
  grid-area: hero;
  max-width: min(94%, 50rem);
}

.home-navigation-area {
  grid-area: navigation;
}

.home-akari-area {
  grid-area: akari;
}

@media (width >= 64rem) and (orientation: landscape) {
  .home-page {
    grid-template-areas:
      "akari hero       ."
      "akari navigation .";
    grid-template-columns: 1fr minmax(0, 2fr) 1fr;
    grid-template-rows: auto 1fr;
    gap: 0.75rem 0;
    padding: clamp(0.75rem, 8dvh - 2.7rem, 3rem) 0 0;
  }

  .home-hero-area {
    max-width: none;
  }

  .home-navigation-area {
    padding-bottom: clamp(1.25rem, 3.5dvh, 2.5rem);
  }

  .home-akari-area {
    justify-self: start;
  }
}
</style>
