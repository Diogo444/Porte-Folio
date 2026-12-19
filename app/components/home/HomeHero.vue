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

    <HomeTechnologies id="explorer" tabindex="-1" />

    <div class="hero-actions">
      <MagicButton variant="primary" to="#explorer">
        <Sparkle :size="24" aria-hidden="true" />
        Explorer mon univers
        <ArrowRight :size="20" aria-hidden="true" />
      </MagicButton>

      <MagicButton
        variant="secondary"
        to="/assets/CV/CV-Andrade-Diogo-HTML.pdf"
      >
        <FileText :size="24" aria-hidden="true" />
        Mon CV
      </MagicButton>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 52rem;
  margin-inline: auto;

  font-family: var(--font-sans);
  text-align: center;
  text-wrap: balance;
}

.hero-eyebrow {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  margin-bottom: 0.375rem;

  font-size: 1rem;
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
  position: relative;
  max-width: 100%;
}

.hero-title {
  font-family: var(--font-display);
  font-size: var(--text-display);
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
  position: absolute;
  pointer-events: none;
  color: var(--color-purple-50);
  filter: drop-shadow(0 0 5px var(--color-pink-400));
}

.hero-ornament--top {
  width: 26%;
  top: 1%;
  right: 15%;
}

.hero-ornament--bottom {
  width: 16%;
  bottom: -3%;
  left: -2.5%;
}

.hero-slogan {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.25vw, 2.375rem);
  font-weight: 600;
  font-style: italic;
  line-height: 1.1;
  color: var(--color-pink-200);
  text-shadow:
    0 1px 3px var(--color-night-950),
    0 0 12px rgb(224 114 229 / 30%);
}

.hero-description {
  max-width: 38rem;
  margin-top: 0.5rem;

  font-size: clamp(var(--text-body), 1.18vw, 1.25rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-text-primary);
  text-shadow: 0 2px 6px var(--color-night-950);
}

#explorer:focus {
  outline: 2px solid var(--color-focus);
  outline-offset: 0.375rem;
  border-radius: 0.5rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1.375rem;
}

@media (max-width: 40rem), (max-height: 36rem) {
  .hero-actions {
    gap: 0.875rem;
    margin-top: 1rem;
  }
}

@media (max-width: 27rem) {
  .hero-actions {
    flex-direction: column;
    width: min(100%, 18rem);
  }
}

@media (max-width: 1100px) {
  .home-hero {
    position: relative;
    isolation: isolate;
    max-width: none;
  }

  /* La lune et les cascades passent derrière le texte sur les écrans étroits. */
  .home-hero::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: -3rem calc(-1 * var(--layout-padding)) -5rem;
    background: linear-gradient(
      transparent,
      rgb(11 10 31 / 65%) 25% 75%,
      transparent
    );
    pointer-events: none;
  }
}

@media (max-height: 36rem) {
  .home-hero::before {
    bottom: -2rem;
  }
}

@media (max-width: 767px) {
  .hero-eyebrow {
    gap: 0.375rem;
    font-size: 0.8125rem;
    letter-spacing: 0.1em;
  }

  .hero-title {
    font-size: clamp(2.5rem, 12vw, 4rem);
  }

  .hero-slogan {
    margin-top: 0.5rem;
  }

  .hero-description {
    font-size: 1rem;
    line-height: 1.5;
  }
}

@media (max-height: 26rem) and (orientation: landscape) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-slogan,
  .hero-description {
    margin-top: 0.25rem;
  }

  .hero-description {
    line-height: 1.25;
  }

  .hero-actions {
    margin-top: 0.625rem;
  }
}
</style>
