<script setup lang="ts">
import { NuxtLink } from "#components";

withDefaults(defineProps<{
  variant?: "primary" | "secondary";
  to?: string;
  internal?: boolean;
  download?: boolean;
}>(), {
  variant: "primary"
});
</script>

<template>
  <component
    :is="to ? (internal ? NuxtLink : 'a') : 'button'"
    :to="to && internal ? to : undefined"
    :href="to && !internal ? to : undefined"
    :download="download ? '' : undefined"
    :prefetch-on="to && internal ? 'interaction' : undefined"
    :type="to ? undefined : 'button'"
    class="magic-button"
    :class="`magic-button--${variant}`"
  >
    <slot />
  </component>
</template>

<style scoped>
.magic-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.7em;
  min-height: max(2.75rem, 2.6em);
  min-width: 0;
  max-width: 100%;
  padding: 0.5rem 1.5em;

  border: 2px solid var(--color-purple-50);
  border-radius: 999px;
  color: var(--color-moonlight);
  font-family: var(--font-sans);
  font-size: max(1rem, 0.9em);
  font-weight: 700;
  line-height: 1.25;
  text-align: center;
  overflow-wrap: anywhere;
  text-decoration: none;
  text-shadow: 0 1px 4px var(--color-purple-950);
}

.magic-button :deep(svg) {
  flex-shrink: 0;
}

.magic-button--primary {
  font-size: inherit;
  font-weight: 650;
  border-color: var(--magic-button-primary-border, var(--color-pink-50));
  --reflection: linear-gradient(90deg, transparent, white, transparent);
  background:
    var(--reflection) center top / 58% 2px no-repeat,
    var(--reflection) center bottom / 58% 2px no-repeat,
    var(--magic-button-primary-gradient, linear-gradient(110deg, #ed78e9, #8334b1 34%, #56319d 80%, #864ab5));
  box-shadow: var(--magic-button-primary-shadow,
    inset 0 0 12px rgb(252 226 252 / 55%),
    0 0 10px rgb(224 114 229 / 70%),
    0 0 24px rgb(170 69 179 / 48%)
  );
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
  filter: var(--magic-button-hover-filter, brightness(1.12) drop-shadow(0 0 6px var(--color-purple-400)));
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
</style>
