<template>
  <picture
    class="fantasy-background"
    aria-hidden="true"
  >
    <source
      media="(orientation: portrait), (width < 64rem)"
      srcset="/illustrations/backgrounds/home-mobile.webp"
      type="image/webp"
    />

    <img
      src="/illustrations/backgrounds/home-desktop.webp"
      alt=""
      fetchpriority="high"
      loading="eager"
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
  height: 76%;
  object-fit: cover;
  object-position: 50% 75%;
}

/* Contraste derrière le texte et prolongement du sol sous Akari. */
.fantasy-background::before {
  content: "";
  background: linear-gradient(transparent, rgb(11 10 31 / 65%) 12% 35%, transparent 48%);
}

.fantasy-background::after {
  content: "";
  place-self: end center;
  width: 100%;
  height: 44%;
  background: url("/illustrations/backgrounds/home-mobile.webp")
    center bottom / max(100%, 43rem) 380% no-repeat;
  mask-image: linear-gradient(transparent, black 28%);
}

@media (width >= 64rem) and (orientation: landscape) {
  .fantasy-background img {
    height: 100%;
    object-position: 68% top;
  }

  .fantasy-background::before {
    background:
      radial-gradient(ellipse 31% 24% at 50% 82%, rgb(91 54 166 / 78%), transparent),
      radial-gradient(ellipse 40% 55% at 50% 49%, rgb(246 170 255 / 10%), transparent);
  }

  .fantasy-background::after {
    width: 68%;
    height: 20%;
    background-size: 110% 580%;
    background-position: 50% 88%;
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
</style>
