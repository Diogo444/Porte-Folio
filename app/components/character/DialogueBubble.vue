<script setup lang="ts">
defineProps<{
  title: string;
  message: string;
}>();

const gradientId = useId();
</script>

<template>
  <div class="dialogue-bubble">
    <svg
      class="dialogue-frame"
      viewBox="0 0 260 164"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient :id="gradientId" x2="65%" y2="100%">
          <stop stop-color="var(--color-purple-800)" stop-opacity="0.9" />
          <stop offset="1" stop-color="var(--color-night-800)" stop-opacity="0.94" />
        </linearGradient>
      </defs>
      <g
        :fill="`url(#${gradientId})`"
        stroke="currentColor"
        stroke-width="1.75"
      >
        <path
          class="tail-bottom"
          d="M170 138 C94 153 3 133 2 76 C1 29 62 3 131 2
             C204 1 257 26 258 68 Q260 112 196 132
             Q189 153 164 162 Q175 149 170 138Z"
        />
        <path
          class="tail-left"
          d="M21 88 C-16 5 251 -51 258 68 C263 146 84 167 30 106
             Q14 107 2 95 Q16 96 21 88Z"
        />
      </g>
    </svg>

    <p class="dialogue-title">
      {{ title }} <span aria-hidden="true">✦</span>
    </p>
    <p>{{ message }}</p>
  </div>
</template>

<style scoped>
.dialogue-bubble {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 16rem;
  padding: 1.125rem 1.5rem 1.25rem;
  text-align: center;
  text-wrap: balance;
  overflow-wrap: anywhere;
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.4;
  color: var(--color-text-primary);
}

.dialogue-frame {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: calc(100% + 1.25rem);
  color: var(--color-purple-50);
  filter: drop-shadow(0 0 5px rgb(224 114 229 / 65%));
  pointer-events: none;
}

.dialogue-title {
  margin-bottom: 0.25rem;
  font-family: var(--font-display);
  font-size: 1.625em;
  font-style: italic;
  font-weight: 700;
  line-height: 1.2;
  text-shadow: 0 0 8px var(--color-pink-600);
}

.dialogue-title span {
  color: var(--color-gold-200);
  text-shadow: 0 0 8px var(--color-gold-400);
}

.tail-left {
  display: none;
}

@media (width >= 64rem) and (orientation: landscape) {
  .dialogue-bubble {
    max-width: clamp(14rem, 27dvh, 17rem);
    padding: 1.125em 1.4em 1.25em;
    font-size: clamp(0.875rem, 1.7dvh, 1.0625rem);
  }
}

@media (width < 64rem), (orientation: portrait) {
  .dialogue-bubble {
    width: min(100%, clamp(14.5em, 34cqi, 16em));
    max-width: none;
    padding: 0.95em 1.4em 1.15em;
    font-size: clamp(0.75rem, 2.1cqi, 1.25rem);
    line-height: 1.22;
  }

  .dialogue-frame {
    height: 116%;
  }

  .dialogue-title {
    font-size: 1.45em;
    margin-bottom: 0.1em;
  }

  .tail-bottom {
    display: none;
  }

  .tail-left {
    display: block;
  }
}

/* Si le texte agrandi manque de place dans l'ovale, garder un cadre souple. */
@container (width < 15rem) {
  .dialogue-bubble {
    padding: 1rem 0.75rem;
    background: var(--color-night-800);
    border: 2px solid var(--color-purple-50);
    border-radius: 1.5rem;
  }

  .dialogue-frame,
  .dialogue-title span {
    display: none;
  }

  .dialogue-title {
    font-size: 1.375rem;
  }
}
</style>
