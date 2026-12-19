<script setup lang="ts">
import { ArrowRight } from "lucide-vue-next";
import type { Component } from "vue";

defineProps<{
  title: string;
  description: string;
  to: string;
  icon: Component;
  color: "pink" | "blue" | "cyan" | "gold";
}>();

const id = useId();
</script>

<template>
  <NuxtLink
    :to="to"
    class="magic-card"
    :class="`magic-card--${color}`"
    :aria-labelledby="`${id}-title`"
    :aria-describedby="`${id}-description`"
  >
    <svg
      class="magic-card__shape"
      viewBox="0 0 260 190"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient :id="`${id}-glass`" r="55%">
          <stop offset="0" stop-color="var(--glass)" stop-opacity=".96" />
          <stop offset=".65" stop-color="var(--glass)" stop-opacity=".82" />
          <stop offset="1" stop-color="currentColor" stop-opacity=".65" />
        </radialGradient>
        <linearGradient :id="`${id}-edge`" x2="1" y2="1">
          <stop stop-color="currentColor" />
          <stop offset=".3" stop-color="white" />
          <stop offset=".55" stop-color="currentColor" />
          <stop offset=".8" stop-color="white" />
          <stop offset="1" stop-color="currentColor" />
        </linearGradient>
        <path :id="`${id}-star`" d="M0 -11 Q1 -1 11 0 Q1 1 0 11 Q-1 1 -11 0 Q-1 -1 0 -11Z" />
      </defs>

      <path
        d="M121 7 225 55 252 96 234 151 142 183 26 152 8 96 27 53Z"
        :fill="`url(#${id}-glass)`"
        :stroke="`url(#${id}-edge)`"
        stroke-width="2"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
      <path
        d="M121 14 219 59 244 96 227 146 142 175 33 147 16 96 34 56Z"
        fill="none" stroke="currentColor" stroke-opacity=".55"
      />
      <path
        d="M121 7 225 55 219 59Z M225 55 252 96 242 87Z
           M252 96 234 151 220 153Z M142 183 26 152 33 147Z
           M26 152 8 96 21 112Z M8 96 27 53 42 48Z"
        fill="currentColor" fill-opacity=".72"
      />
      <g class="magic-card__stars">
        <use :href="`#${id}-star`" x="121" y="7" />
        <use :href="`#${id}-star`" x="8" y="96" />
        <use :href="`#${id}-star`" x="252" y="96" />
        <use :href="`#${id}-star`" x="142" y="183" />
      </g>
    </svg>

    <span class="magic-card__content">
      <component :is="icon" class="magic-card__icon" :stroke-width="1.7" aria-hidden="true" />
      <span :id="`${id}-title`" class="magic-card__title">{{ title }}</span>
      <span :id="`${id}-description`">{{ description }}</span>
      <ArrowRight class="magic-card__arrow" aria-hidden="true" />
    </span>
  </NuxtLink>
</template>

<style scoped>
.magic-card {
  container-type: inline-size;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  max-width: 18rem;
  min-height: min(18dvh, 13rem);
  color: var(--color-moonlight);
  text-align: center;
  text-decoration: none;
  border-radius: 1.5rem;
}

.magic-card--pink {
  --light: #ff91ed;
  --glass: #54195e;
}

.magic-card--blue {
  --light: #98bcff;
  --glass: #222668;
}

.magic-card--cyan {
  --light: #86f4f4;
  --glass: #0e405d;
}

.magic-card--gold {
  --light: #ffda92;
  --glass: #59332f;
}

/* La forme suit la hauteur du texte, y compris au zoom. */
.magic-card__shape,
.magic-card__content {
  grid-area: 1 / 1;
}

.magic-card__shape {
  contain: size;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  color: var(--light);
  filter: drop-shadow(0 0 7px color-mix(in srgb, currentColor 50%, transparent));
}

.magic-card__stars {
  fill: var(--color-gold-50);
  filter: drop-shadow(0 0 3px currentColor);
}

.magic-card__content {
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15em;
  padding: 0.8em 12% 1.5em;
  font: 600 clamp(0.8125rem, 6cqi, 1rem) / 1.18 var(--font-sans);
  text-shadow: 0 1px 4px var(--color-night-950);
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.magic-card__icon {
  width: clamp(1.5rem, 4dvh, 2.6em);
  height: auto;
  color: color-mix(in srgb, var(--light), white 50%);
  filter: drop-shadow(0 0 4px var(--light));
}

.magic-card__title {
  font: 700 1.55em / 1.05 var(--font-display);
}

.magic-card__arrow {
  display: none;
}

@media (width < 64rem), (orientation: portrait) {
  .magic-card__content {
    padding: 1.1em 10%;
    font-size: clamp(0.75rem, 6cqi, 1.375rem);
    gap: 0.2em;
  }

  .magic-card__title {
    font: 700 1.36em / 1.1 var(--font-sans);
  }

  .magic-card__icon {
    width: 2em;
  }

  .magic-card__arrow {
    display: block;
    width: 1.45em;
    height: auto;
  }
}

.magic-card:focus-visible {
  outline: 3px solid var(--color-moonlight);
  outline-offset: 3px;
}

.magic-card:is(:hover, :focus-visible) .magic-card__shape {
  filter: brightness(1.15) drop-shadow(0 0 10px var(--light));
}

@media (prefers-reduced-motion: no-preference) {
  .magic-card {
    transition: transform 200ms ease;
  }

  .magic-card:hover {
    transform: translateY(-0.2rem);
  }

  .magic-card:active {
    transform: scale(0.98);
  }
}
</style>
