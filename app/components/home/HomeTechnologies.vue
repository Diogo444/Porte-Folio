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
    label: "Vue",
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

    <li class="technology">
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
  gap: 0.875rem 1.75rem;
  margin-top: 1.125rem;
  list-style: none;
}

.technology {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  font-size: var(--text-caption);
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

@media (max-width: 767px) {
  .home-technologies {
    gap: 0.875rem 1.25rem;
  }

  .technology {
    font-size: 0.875rem;
  }
}

@media (max-width: 35rem) {
  .home-technologies {
    max-width: 22rem;
  }
}

@media (max-height: 36rem) {
  .home-technologies {
    margin-top: 0.5rem;
    row-gap: 0.5rem;
  }
}
</style>
