<script setup lang="ts">
withDefaults(defineProps<{
  variant?: "primary" | "secondary";
  to?: string;
}>(), {
  variant: "primary"
});
</script>

<template>
  <component
    :is="to ? 'a' : 'button'"
    :href="to"
    :type="to ? undefined : 'button'"
    class="magic-button"
    :class="`magic-button--${variant}`"
  >
    <slot />
  </component>
</template>

<style scoped>
.magic-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.875rem;
  min-height: 3.25rem;
  max-width: 100%;
  padding: 0.625rem 1.875rem;

  border: 2px solid var(--color-purple-50);
  border-radius: 999px;
  color: var(--color-moonlight);
  font-family: var(--font-sans);
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.25;
  text-align: center;
  text-decoration: none;
  text-shadow: 0 1px 4px var(--color-purple-950);
}

.magic-button :deep(svg) {
  flex-shrink: 0;
}

.magic-button--primary {
  font-size: 1.25rem;
  font-weight: 650;
  border-color: var(--color-pink-50);
  background: linear-gradient(
    110deg, #ed78e9, #8334b1 34%, #56319d 80%, #864ab5
  );
  box-shadow:
    inset 0 0 12px rgb(252 226 252 / 55%),
    0 0 10px rgb(224 114 229 / 70%),
    0 0 24px rgb(170 69 179 / 48%);
}

/* Reflets sur les bords du bouton principal. */
.magic-button--primary::before,
.magic-button--primary::after {
  content: "";
  position: absolute;
  left: 16%;
  width: 58%;
  height: 2px;
  background: linear-gradient(90deg, transparent, white, transparent);
  filter: drop-shadow(0 0 3px #ff5cd7) drop-shadow(0 0 5px #ff5cd7);
  pointer-events: none;
}

.magic-button--primary::before {
  top: -2px;
}

.magic-button--primary::after {
  bottom: -2px;
}

.magic-button--secondary {
  background: rgb(38 20 53 / 55%);
  box-shadow:
    inset 0 0 12px rgb(197 155 227 / 40%),
    0 0 10px rgb(148 96 183 / 35%);
}

.magic-button:focus-visible {
  outline: 3px solid var(--color-moonlight);
  outline-offset: 4px;
}

.magic-button:is(:hover, :focus-visible) {
  border-color: white;
  filter: brightness(1.12) drop-shadow(0 0 6px var(--color-purple-400));
}

@media (prefers-reduced-motion: no-preference) {
  .magic-button {
    transition: transform 180ms ease, filter 180ms ease;
  }

  .magic-button:hover {
    transform: translateY(-2px);
  }

  .magic-button:active {
    transform: translateY(0);
  }
}

@media (max-width: 40rem), (max-height: 36rem) {
  .magic-button {
    gap: 0.5rem;
    min-height: 2.75rem;
    padding: 0.5rem 1rem;
    font-size: 1rem;
  }
}
</style>
