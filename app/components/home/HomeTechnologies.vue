<script setup lang="ts">
import { siAngular, siVuedotjs, siTypescript } from "simple-icons";
import { Accessibility, Sparkles } from "lucide-vue-next";
import TechnologyIcon from "~/components/ui/TechnologyIcon.vue";

const technologies = [
  {
    label: "Angular",
    icon: siAngular,
    color: "var(--color-pink-200)"
  },
  {
    label: "Vue.js",
    icon: siVuedotjs,
    color: "var(--color-purple-200)"
  },
  {
    label: "TypeScript",
    icon: siTypescript,
    color: "var(--color-blue-200)"
  }
];
</script>

<template>
  <ul
    class="home-technologies"
    aria-label="Technologies et domaines de compétences"
  >
    <li
      v-for="technology in technologies"
      :key="technology.label"
      class="technology"
    >
      <TechnologyIcon
        :icon="technology.icon"
        :color="technology.color"
        :size="24"
      />
      <span>{{ technology.label }}</span>
    </li>

    <li class="technology">
      <Accessibility class="accessibility-icon" :size="24" aria-hidden="true" />
      <span>Accessibilité</span>
    </li>

    <li class="technology technology--more">
      <Sparkles class="sparkles-icon" :size="22" aria-hidden="true" />
      <span>et plus...</span>
    </li>
  </ul>
</template>

<style scoped>
.home-technologies {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem clamp(1rem, 3.4cqi, 2rem);
  margin-top: clamp(0.5rem, 3dvh - 1rem, 1.25rem);
  list-style: none;
}

.technology {
  display: inline-flex;
  align-items: center;
  gap: clamp(0.375rem, 1.25cqi, 0.625rem);
  font-size: clamp(0.875rem, 0.72 * var(--hero-scale, 1.25rem), 1.0625rem);
  font-weight: 500;
  white-space: nowrap;
  color: var(--color-text-primary);
  text-shadow: 0 1px 4px var(--color-night-950);
}

.technology :deep(svg) {
  flex-shrink: 0;
}

.accessibility-icon {
  color: var(--color-blue-200);
}

.sparkles-icon {
  color: var(--color-purple-200);
}

@media (width < 64rem), (orientation: portrait) {
  .home-technologies {
    gap: 0.5rem clamp(0.25rem, 5cqi - 0.5rem, 2.25rem);
    margin-top: 0.7em;
  }

  .technology {
    gap: 0.35em;
    font-size: clamp(0.875rem, 2.25cqi, 1.25rem);
    text-shadow: 0 1px 3px var(--color-night-950), 0 0 5px var(--color-night-950);
  }

  .technology :deep(svg) {
    width: 1.5em;
    height: auto;
  }

  .technology--more {
    display: none;
  }
}
</style>
