<script setup lang="ts">
import crystalSvg from "~/assets/illustrations/cristal-magique.svg?raw";

defineProps<{ compact?: boolean }>();
</script>

<template>
  <div class="magical-crystal" :class="{ 'magical-crystal--compact': compact }" aria-hidden="true">
    <div class="crystal-art" v-html="crystalSvg" />
  </div>
</template>

<style scoped>
.magical-crystal {
  width: min(37vw, 17.5rem);
  /* Rapprocher la pointe de la bulle et le socle des deux premières cartes. */
  margin-block: clamp(-4.25rem, 2rem - 13vw, 0rem) max(-2vw, -1rem);
  pointer-events: none;
  user-select: none;
}

.crystal-art {
  display: grid;
  isolation: isolate;
}

.crystal-art :deep(svg),
.crystal-art::before,
.crystal-art::after {
  grid-area: 1 / 1;
}

/* Le centre du socle est à y = 315 dans le viewBox de 370 unités. */
.crystal-art::before {
  content: "";
  justify-self: center;
  width: 186%;
  background:
    radial-gradient(ellipse 21% 3% at 50% 85%, #1b0e47 35%, transparent),
    radial-gradient(ellipse 31% 7% at 50% 85%, transparent 93%, #c788ff 96%, transparent),
    radial-gradient(ellipse 40% 8% at 50% 85%, #935af6 18%, #5334a6 56%, transparent),
    radial-gradient(ellipse 50% 20% at 50% 80%, #844dd4 10%, rgb(65 47 127 / 75%) 45%, transparent);
}

.crystal-art::after {
  content: "";
  align-self: end;
  height: 24%;
  translate: 0 50%;
  background:
    radial-gradient(ellipse 48% 12% at 50% 18%, #ffb5ff99, transparent),
    radial-gradient(ellipse 5% 62% at 50% 35%, #ee9affaa, transparent),
    radial-gradient(ellipse 45% 55% at 50% 30%, #a578ed77, transparent);
  mix-blend-mode: screen;
}

.crystal-art :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
}

.crystal-art :deep(.orbit-light) {
  display: none;
}

@media (prefers-reduced-motion: no-preference) {
  html:not([data-reduce-motion="true"]) .crystal-art :deep(#cristal) {
    animation: crystal-float 5s ease-in-out infinite;
  }

  html:not([data-reduce-motion="true"]) .crystal-art :deep(#aura) {
    animation: crystal-aura 5s ease-in-out infinite;
  }

  html:not([data-reduce-motion="true"]) .crystal-art :deep(.orbit-light) {
    display: inline;
    filter: drop-shadow(0 0 3px #fff4ff);
    animation: crystal-orbit 12s linear infinite;
  }

  /* Le second demi-tour passe devant les facettes. */
  html:not([data-reduce-motion="true"]) .crystal-art :deep(.orbit-light-front) {
    animation-delay: -6s;
  }
}

@media (width < 64rem), (orientation: portrait) {
  /* Laisser la pointe monter sous la bulle sans décaler la grille. */
  .crystal-art {
    translate: 0 5%;
  }
}

@media (width >= 64rem) and (orientation: landscape) {
  .magical-crystal {
    /* La ligne de grille détermine la hauteur disponible pour le cristal. */
    width: 100%;
    margin-block: 0;
    container-type: size;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    place-items: end center;
    min-height: 12rem;
  }

  .crystal-art {
    width: min(39.5dvh, 31vw, 100cqh * 400 / 370);
  }
}

.magical-crystal--compact {
  container-type: normal;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  width: 100%;
  min-height: 0;
  margin-block: 0;
}

.magical-crystal--compact .crystal-art {
  width: min(10.5rem, 90%);
  translate: 0 12%;
}

.magical-crystal--compact .crystal-art::before {
  width: 118%;
  background:
    radial-gradient(ellipse 42% 13% at 50% 77%, transparent 92%, #fff0ef 95%, #ffb6f5 98%, transparent),
    radial-gradient(ellipse 48% 18% at 50% 77%, rgb(224 114 229 / 35%), transparent);
  filter: drop-shadow(0 0 6px var(--color-pink-400));
}

@media (width >= 64rem) and (orientation: landscape) {
  .magical-crystal--compact .crystal-art {
    width: min(8rem, 14dvh);
    translate: none;
  }

  .magical-crystal--compact .crystal-art::before {
    width: 270%;
  }
}

/* La version compacte termine son animation après cinq secondes. */
@media (prefers-reduced-motion: no-preference) {
  html:not([data-reduce-motion="true"]) .magical-crystal--compact .crystal-art :deep(:is(#cristal, #aura, .orbit-light)) {
    animation-duration: 5s;
    animation-iteration-count: 1;
  }

  html:not([data-reduce-motion="true"]) .magical-crystal--compact .crystal-art :deep(.orbit-light-front) {
    animation-delay: -2.5s;
  }
}
</style>
