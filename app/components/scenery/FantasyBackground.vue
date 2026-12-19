<template>
  <picture
    class="fantasy-background"
    aria-hidden="true"
  >
    <source
      media="(max-width: 767px)"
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
.fantasy-background {
  position: absolute;
  inset: 0;

  z-index: var(--z-background);

  display: block;
  overflow: hidden;
  pointer-events: none;

  background-color: var(--color-background);
}

.fantasy-background img {
  display: block;
  width: 100%;
  height: 100%;

  object-fit: cover;
  object-position: center top;
}
</style>