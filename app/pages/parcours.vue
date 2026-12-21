<script setup lang="ts">
import CollectionPage from "~/components/layout/CollectionPage.vue";
import JourneyProfile from "~/components/journey/JourneyProfile.vue";
import ExperienceTimeline from "~/components/journey/ExperienceTimeline.vue";

useSeo(
  "Formation et expériences – Diogo Andrade",
  "Mon parcours à Besançon en BTS CIEL, option informatique et réseaux, et mes expériences en développement web avec Angular et WordPress."
);

const experiences = [
  {
    title: "Wooplee · CDD",
    period: "Juillet 2026",
    description: "Un assistant IA pour administrer WordPress.",
    color: "pink"
  },
  {
    title: "Wooplee · Stage",
    period: "Mai – juillet 2026",
    description: "Création de widgets Elementor accessibles.",
    color: "blue"
  },
  {
    title: "Amphenol FCI · Stages",
    period: "2024 – 2025",
    description: "Traçabilité et gestion des signatures e-mail.",
    color: "cyan"
  },
  {
    title: "Mes premiers sites web",
    period: "2024",
    description: "Stages au Club Arcade et chez IDEE Numérique.",
    color: "gold"
  }
] as const;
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
</style>
