<script setup lang="ts">
import PageHeading from "./PageHeading.vue";
import Akari from "~/components/character/Akari.vue";
import MagicalCrystal from "~/components/scenery/MagicalCrystal.vue";

defineProps<{ title: string; description: string }>();
</script>

<template>
  <div class="collection-page">
    <section class="collection-hero" aria-labelledby="collection-title">
      <PageHeading title-id="collection-title" :title :description />

      <Akari compact class="collection-akari" />
      <MagicalCrystal compact class="collection-crystal" />
    </section>

    <slot name="content">
      <ul class="collection-grid" role="list">
        <slot />
      </ul>
    </slot>
  </div>
</template>

<style scoped>
.collection-page {
  display: grid;
  align-content: start;
  gap: clamp(0.875rem, 1vw, 1.125rem);
  width: 100%;
  max-width: calc(var(--layout-max-width) + 2 * var(--layout-padding));
  margin-inline: auto;
  padding: clamp(0.75rem, 1.25vw, 1.5rem) var(--layout-padding) clamp(1.5rem, 3vw, 3rem);
  font-family: var(--font-sans);
}

.collection-hero {
  display: grid;
  grid-template-areas:
    "heading heading"
    "akari crystal";
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  text-align: center;
}

.collection-heading {
  grid-area: heading;
}

.collection-akari {
  grid-area: akari;
  align-self: end;
}

.collection-crystal {
  grid-area: crystal;
  align-self: end;
}

.collection-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 1.6vw, 1.5rem);
}

.collection-grid > :slotted(li) {
  display: grid;
  min-width: 0;
}

@media (width >= 54rem) {
  .collection-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (width >= 64rem) and (orientation: landscape) {
  .collection-hero {
    grid-template-areas:
      "akari heading ."
      "akari crystal .";
    grid-template-columns: minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr);
  }

  .collection-crystal {
    align-self: center;
  }
}
</style>
