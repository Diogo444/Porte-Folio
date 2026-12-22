<script setup lang="ts">
import Akari from "~/components/character/Akari.vue";
import HomeHero from "~/components/home/HomeHero.vue";
import HomeMagicNavigation from "~/components/home/HomeMagicNavigation.vue";
import { profiles } from "~/data/contact";

const url = useSeo(
  "Diogo Andrade – Développeur front-end à Besançon",
  "Découvrez mes projets Angular, Vue.js et TypeScript, mon parcours et mon approche de l’accessibilité numérique. Consultez mon CV ou contactez-moi."
);
const websiteId = new URL("/#website", url).href;
const personId = new URL("/#person", url).href;
const brandImage = new URL("/branding/logo-da.webp", url).href;

useHead({
  script: [{
    key: "home-structured-data",
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": websiteId,
          name: "Diogo Andrade",
          url,
          publisher: { "@id": personId }
        },
        {
          "@type": "Person",
          "@id": personId,
          name: "Diogo Andrade",
          jobTitle: "Développeur front-end",
          url,
          sameAs: Object.values(profiles),
          knowsAbout: ["Angular", "Vue.js", "Nuxt", "TypeScript", "Accessibilité numérique"]
        },
        {
          "@type": "ProfilePage",
          "@id": new URL("/#webpage", url).href,
          url,
          isPartOf: { "@id": websiteId },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: brandImage,
            caption: "Monogramme Diogo Andrade"
          },
          mainEntity: { "@id": personId }
        }
      ]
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
