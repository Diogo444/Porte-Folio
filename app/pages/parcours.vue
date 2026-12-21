<script setup lang="ts">
import CollectionPage from "~/components/layout/CollectionPage.vue";
import JourneyProfile from "~/components/journey/JourneyProfile.vue";
import ExperienceTimeline from "~/components/journey/ExperienceTimeline.vue";
import { experiences } from "~/data/experiences";

const title = "Formation et expériences en développement web – Diogo Andrade";
const description =
  "Développeur front-end à Besançon, je présente ma formation en BTS CIEL, mes stages chez Amphenol FCI et mes projets WordPress chez Wooplee.";
const url = useSeo(title, description);

useHead({
  script: [{
    key: "parcours-structured-data",
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: title,
      description,
      url,
      inLanguage: "fr-FR",
      mainEntity: {
        "@type": "Person",
        name: "Diogo Andrade",
        jobTitle: "Développeur front-end",
        url: new URL("/", url).href
      },
      mentions: {
        "@type": "ItemList",
        name: "Expériences professionnelles",
        itemListElement: experiences.map((experience, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${experience.organization} · ${experience.contract} (${experience.period})`,
          description: experience.description
        }))
      }
    })
  }]
});
</script>

<template>
  <CollectionPage
    class="journey-page"
    title="Mon parcours"
    description="De mes premiers sites au développement web accessible"
  >
    <template #content>
      <div class="journey">
        <JourneyProfile />
        <ExperienceTimeline :experiences />
      </div>
    </template>
  </CollectionPage>
</template>

<style scoped>
.journey-page.collection-page {
  --collection-title-size: clamp(2.25rem, 10.5vw, 5rem);
  max-width: calc(44rem + 2 * var(--layout-padding));
}

.journey-page :deep(.collection-title) {
  align-items: center;
  gap: 0.35em;
  line-height: 1;
}

.journey-page :deep(.collection-title__star) {
  font-size: 0.5em;
}

.journey-page :deep(.collection-description) {
  margin-top: 0;
  font-size: clamp(1.25rem, 1.85vw, 1.9375rem);
}

.journey {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  font-variant-numeric: lining-nums;
}

@media (width >= 64rem) and (orientation: landscape) {
  .journey-page.collection-page {
    --collection-title-size: clamp(3rem, min(4.8vw, 8.5dvh), 5rem);
    max-width: calc(clamp(62rem, 136dvh, 80rem) + 2 * var(--layout-padding));
    padding-block: 0.625rem 0.5rem;
    gap: 0;
  }

  .journey-page :deep(.collection-akari) {
    translate: 3% 4%;
  }

  .journey-page :deep(.crystal-art) {
    width: min(6.5rem, 11dvh);
    translate: 0 -13%;
  }

  .journey {
    grid-template-columns: 36.75% minmax(0, 1fr);
    gap: 2%;
    padding-right: 1%;
  }
}

@media (forced-colors: active) {
  .journey-page.collection-page {
    background: Canvas;
  }
}
</style>
