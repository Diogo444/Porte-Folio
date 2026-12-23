<script setup lang="ts">
defineProps<{
  title: string;
}>();

const headingId = useId();
</script>

<template>
  <div class="footer-column">
    <h2 :id="headingId" class="footer-column__title">
      <span class="footer-column__star" aria-hidden="true">✦</span>
      <span>{{ title }}</span>
    </h2>

    <slot :heading-id="headingId" />
  </div>
</template>

<style scoped>
.footer-column {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 0.65rem;
  min-width: 0;
  overflow-wrap: anywhere;
}

.footer-column__title {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 1.8vw, 1.625rem);
  font-style: italic;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: var(--tracking-display);
  color: var(--color-moonlight);
  text-shadow: 0 0 12px rgb(224 114 229 / 35%);
}

.footer-column__star {
  font-family: system-ui, sans-serif;
  font-style: normal;
  font-size: 0.72em;
  line-height: 1;
  color: var(--color-gold-50);
  text-shadow: 0 0 8px var(--color-pink-400);
}
</style>
