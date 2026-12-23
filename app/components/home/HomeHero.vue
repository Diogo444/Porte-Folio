<script setup lang="ts">
import { ArrowRight, FileText, Sparkle } from "lucide-vue-next";
import MagicButton from "~/components/ui/MagicButton.vue";
import HomeTechnologies from "./HomeTechnologies.vue";
</script>

<template>
  <section class="home-hero" aria-labelledby="hero-title">
    <p class="hero-eyebrow">
      <span class="hero-star" aria-hidden="true">✦</span>
      Bienvenue dans mon univers
      <span class="hero-star" aria-hidden="true">✦</span>
    </p>

    <div class="hero-title-container">
      <svg
        class="hero-ornament hero-ornament--top"
        viewBox="0 0 160 32"
        aria-hidden="true"
      >
        <path
          d="M1 18 Q80 -7 135 16 Q82 -2 1 18Z"
          fill="currentColor"
        />
        <path
          d="M135 4 Q136 15 146 16 Q136 17 135 28 Q134 17 124 16 Q134 15 135 4Z"
          fill="var(--color-gold-50)"
        />
      </svg>

      <h1 id="hero-title" class="hero-title">Diogo Andrade</h1>

      <svg
        class="hero-ornament hero-ornament--bottom"
        viewBox="0 0 100 30"
        aria-hidden="true"
      >
        <path
          d="M2 28 Q5 5 35 3 L64 2 L35 6 Q6 7 2 28Z"
          fill="currentColor"
        />
        <circle cx="2" cy="28" r="1.5" fill="currentColor" />
      </svg>
    </div>

    <p class="hero-slogan">
      J’imagine un Web qui n’oublie personne.
    </p>

    <p class="hero-description">
      Développeur front-end à Besançon, passionné par la création
      d’expériences numériques accessibles, interactives et humaines.
    </p>

    <HomeTechnologies />

    <div class="hero-actions">
      <MagicButton variant="primary" to="#explorer">
        <Sparkle :size="24" aria-hidden="true" />
        <span>Explorer mon univers</span>
        <ArrowRight :size="20" aria-hidden="true" />
      </MagicButton>

      <MagicButton
        variant="secondary"
        to="/assets/CV/CV-Andrade-Diogo-HTML.pdf"
        download
      >
        <FileText :size="24" aria-hidden="true" />
        <span>Télécharger mon CV <span class="sr-only">(PDF)</span></span>
      </MagicButton>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* Une échelle commune, limitée par la largeur du bloc et la hauteur de l’écran. */
  --hero-scale: min(2.4cqi, 2.125dvh);

  container-type: inline-size;
  width: 100%;

  font-family: var(--font-sans);
  text-align: center;
  text-wrap: balance;
}

.hero-eyebrow {
  display: flex;
  align-items: center;
  max-width: 100%;
  overflow-wrap: anywhere;
  gap: 0.875em;
  margin-bottom: clamp(0.125rem, 2dvh - 0.8rem, 0.5rem);

  font-size: clamp(0.8125rem, 0.8 * var(--hero-scale), 1.125rem);
  line-height: 1.5;
  font-weight: 600;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

.hero-star {
  font-size: 1.5rem;
  line-height: 1;
  letter-spacing: normal;
  color: var(--color-moonlight);
  text-shadow:
    0 0 8px var(--color-pink-400),
    0 0 18px var(--color-pink-400);
}

.hero-title-container {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  max-width: 100%;
}

.hero-title-container > * {
  grid-area: 1 / 1;
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 4.8 * var(--hero-scale), 8rem);
  font-weight: 700;
  line-height: var(--leading-display);
  letter-spacing: var(--tracking-display);
  color: var(--color-moonlight);
  text-shadow:
    0 2px 3px rgb(180 97 247 / 75%),
    0 0 8px rgb(224 114 229 / 60%),
    0 0 24px rgb(224 114 229 / 45%),
    0 0 48px rgb(148 96 183 / 30%);
}

.hero-ornament {
  pointer-events: none;
  color: var(--color-purple-50);
  filter: drop-shadow(0 0 5px var(--color-pink-400));
}

.hero-ornament--top {
  width: 26%;
  place-self: start end;
  margin-inline-end: 15%;
}

.hero-ornament--bottom {
  width: 16%;
  place-self: end start;
  translate: -15% 10%;
}

.hero-slogan {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.8 * var(--hero-scale), 3rem);
  font-weight: 600;
  font-style: italic;
  line-height: 1.1;
  color: var(--color-pink-200);
  text-shadow:
    0 1px 3px var(--color-night-950),
    0 0 12px rgb(224 114 229 / 30%);
}

.hero-description {
  font-size: clamp(1rem, 0.97 * var(--hero-scale), 1.5rem);
  max-width: 31em;
  margin-top: 0.5rem;

  font-weight: 500;
  line-height: 1.25;
  color: var(--color-text-primary);
  text-shadow: 0 2px 6px var(--color-night-950);
}

.hero-actions {
  display: flex;
  max-width: 100%;
  font-size: clamp(1rem, var(--hero-scale), 1.5rem);
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.2em;
  margin-top: clamp(0.75rem, 6dvh - 1.85rem, 2rem);
}

@media (width < 64rem), (orientation: portrait) {
  .hero-eyebrow {
    gap: 0.75em;
    font-size: clamp(0.875rem, 2.2cqi, 1.125rem);
    letter-spacing: 0.2em;
    margin-bottom: 0.3em;
  }

  .hero-star {
    font-size: 1.25em;
  }

  .hero-ornament--top {
    contain: size;
    aspect-ratio: 5 / 1;
  }

  .hero-ornament--bottom {
    contain: size;
    aspect-ratio: 10 / 3;
  }

  .hero-title {
    font-size: clamp(2.125rem, 11.6cqi, 6rem);
  }

  .hero-slogan {
    font-size: clamp(1.125rem, 4.9cqi, 2.375rem);
    margin-top: 0.15em;
  }

  .hero-description {
    max-width: 25em;
    font-size: clamp(0.875rem, 3cqi, 1.5rem);
    margin-top: 0.55em;
  }

  .hero-actions {
    align-items: center;
    flex-direction: column;
    gap: 0.55em;
    margin-top: 0.85em;
    font-size: clamp(0.9375rem, 3cqi, 1.625rem);
  }

  .hero-actions :deep(.magic-button) {
    padding-inline: min(1.25em, 5cqi);
  }

  .hero-actions :deep(svg) {
    width: 1.25em;
    height: auto;
  }

  .hero-actions :deep(.magic-button--secondary) {
    padding-inline: 0.75em;
  }
}
</style>
