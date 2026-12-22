<script setup lang="ts">
defineProps<{
  fixed?: boolean;
  fetchPriority: "high" | "low";
  loading: "eager" | "lazy";
}>();
</script>

<template>
  <picture
    class="fantasy-background"
    :class="{ 'fantasy-background--fixed': fixed }"
    aria-hidden="true"
  >
    <source
      media="(orientation: portrait), (width < 64rem)"
      srcset="/illustrations/backgrounds/home-mobile.webp"
      width="941"
      height="1672"
      type="image/webp"
    />

    <img
      src="/illustrations/backgrounds/home-desktop.webp"
      width="1672"
      height="941"
      alt=""
      :fetchpriority="fetchPriority"
      :loading="loading"
      decoding="async"
    />
  </picture>
</template>

<style scoped>
/* Seul le décor couvre toute la grille du layout, navigation comprise. */
.fantasy-background {
  position: absolute;
  inset: 0;
  z-index: -1;
  display: grid;
  grid-template: 100% / 100%;
  overflow: hidden;
  pointer-events: none;
}

.fantasy-background img,
.fantasy-background::before,
.fantasy-background::after {
  grid-area: 1 / 1;
}

.fantasy-background img {
  z-index: -1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  visibility: hidden;
}

.fantasy-background::before {
  content: "";
  background:
    radial-gradient(ellipse 26rem 18% at 50% 22%, rgb(11 10 31 / 68%) 48%, transparent);
}

@media (orientation: portrait), (width < 64rem) {
  /* Le ciel et la terrasse encadrent les cascades, dont la hauteur varie. */
  .fantasy-background {
    border-image: url("/illustrations/backgrounds/home-mobile.webp")
      500 0 670 fill / min(53vw, 31%) 0 46%;
  }
}

@media (width >= 64rem) and (orientation: landscape) {
  .fantasy-background img {
    visibility: visible;
    object-position: 68% top;
  }

  .fantasy-background::before {
    background:
      radial-gradient(ellipse 31% 24% at 50% 82%, rgb(91 54 166 / 78%), transparent),
      radial-gradient(ellipse 40% 55% at 50% 49%, rgb(246 170 255 / 10%), transparent);
  }

  .fantasy-background::after {
    content: "";
    place-self: end center;
    width: 68%;
    height: 20%;
    background: url("/illustrations/backgrounds/home-terrace.webp") center / 110% 100% no-repeat;
    mask-image: radial-gradient(ellipse 48% 75% at 50% 75%, black 50%, transparent);
  }
}

/* Au-delà du format de l’illustration (1672 × 941), conserver la lune
   et la terrasse en redimensionnant surtout les cascades. */
@media (width >= 64rem) and (aspect-ratio > 16/9) {
  .fantasy-background {
    border-image: url("/illustrations/backgrounds/home-desktop.webp")
      265 0 179 fill / min(15.85vw, 33dvh) 0 min(10.71vw, 22dvh);
  }

  .fantasy-background img {
    visibility: hidden;
  }
}

/* Le décor des pages longues suit le viewport sans étirer les illustrations. */
.fantasy-background--fixed {
  position: fixed;
  height: 100dvh;
  border-image: none;
}

.fantasy-background--fixed img {
  visibility: visible;
  object-position: center top;
}

.fantasy-background--fixed::before {
  background: radial-gradient(ellipse at 50% 30%, rgb(11 10 31 / 55%), transparent 75%);
}

.fantasy-background--fixed::after {
  content: none;
}
</style>
