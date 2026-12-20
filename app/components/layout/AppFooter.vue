<script setup lang="ts">
import { Pause, Play } from "lucide-vue-next";

const route = useRoute();
const paused = ref(false);
const motionLabel = computed(() =>
  paused.value ? "Animer le cristal" : "Arrêter l’animation du cristal"
);

useHead(() => ({
  htmlAttrs: { "data-reduce-motion": paused.value ? "true" : undefined }
}));
</script>

<template>
  <footer class="app-footer">
    <p>
      © {{ new Date().getFullYear() }} Diogo Andrade
    </p>
    <button
      v-if="route.name === 'index' || route.name === 'projets'"
      type="button"
      class="crystal-toggle"
      :title="motionLabel"
      :aria-label="motionLabel"
      @click="paused = !paused"
    >
      <component :is="paused ? Play : Pause" :size="16" aria-hidden="true" />
    </button>
  </footer>
</template>

<style scoped>
.app-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;

  background: var(--color-night-950);
  color: var(--color-text-secondary);

  border-top: 1px solid var(--navbar-border);

  font-size: 0.875rem;
  text-align: center;
}

.crystal-toggle {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  margin-block: -0.375rem;
  border: 1px solid var(--color-purple-200);
  border-radius: 50%;
  background: var(--color-night-800);
}

@media (prefers-reduced-motion: reduce) {
  .crystal-toggle {
    display: none;
  }
}
</style>
