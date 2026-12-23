<script setup lang="ts">
defineProps<{ title: string; description: string; titleId?: string }>();
</script>

<template>
  <div class="collection-heading">
    <h1 :id="titleId" class="collection-title">
      <span class="collection-title__star" aria-hidden="true">✦</span>
      <span class="collection-title__text">{{ title }}</span>
      <span class="collection-title__star" aria-hidden="true">✦</span>
    </h1>

    <p class="collection-description">
      {{ description }}
    </p>
  </div>
</template>

<style scoped>
.collection-heading {
  --heading-fade-inline: 0.75rem;
  --heading-fade-block: 1.75rem;
  position: relative;
  isolation: isolate;
  min-width: 0;
}

/* Préserver le contraste du titre devant les zones lumineuses du décor fixe. */
.collection-heading::before {
  position: absolute;
  inset:
    calc(-1 * var(--heading-fade-block))
    calc(-1 * min(var(--heading-fade-inline), var(--layout-padding)));
  z-index: -1;
  content: "";
  border-radius: 0.75rem;
  background: rgb(11 10 31 / 64%);
  mask-image:
    linear-gradient(90deg, transparent, black var(--heading-fade-inline), black calc(100% - var(--heading-fade-inline)), transparent),
    linear-gradient(transparent, black var(--heading-fade-block), black calc(100% - var(--heading-fade-block)), transparent);
  mask-composite: intersect;
  pointer-events: none;
}

.collection-title {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: clamp(0.3rem, 1vw, 0.75rem);
  font-family: var(--font-display);
  font-size: var(--collection-title-size, clamp(2.75rem, 5vw, 6rem));
  font-style: italic;
  font-weight: 700;
  line-height: var(--leading-display);
  color: var(--color-moonlight);
  text-shadow:
    0 2px 3px rgb(180 97 247 / 75%),
    0 0 8px rgb(224 114 229 / 60%),
    0 0 24px rgb(224 114 229 / 45%);
}

.collection-title__star {
  font-family: system-ui, sans-serif;
  flex-shrink: 0;
  font-size: 0.38em;
  font-style: normal;
  line-height: 1;
  color: var(--color-gold-50);
}

.collection-title__text {
  min-width: 0;
  overflow-wrap: anywhere;
}

.collection-description {
  margin-top: 0.5rem;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1.5vw, 2rem);
  font-style: italic;
  font-weight: 600;
  line-height: 1.35;
  color: var(--color-pink-50);
  text-wrap: balance;
  text-shadow: 0 2px 6px var(--color-night-950);
}

@media (width >= 64rem) and (orientation: landscape) {
  .collection-heading {
    --heading-fade-inline: clamp(2rem, 4vw, 4rem);
    --heading-fade-block: 2.5rem;
  }
}
</style>
