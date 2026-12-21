<script setup lang="ts">
import FooterBrand from "./footer/FooterBrand.vue";
import FooterContact from "./footer/FooterContact.vue";
import FooterLegalBar from "./footer/FooterLegalBar.vue";
import FooterLinks from "./footer/FooterLinks.vue";

defineProps<{
  grounded?: boolean;
}>();
</script>

<template>
  <footer class="app-footer" :class="{ 'app-footer--grounded': grounded }">
    <span class="app-footer__star" aria-hidden="true">✦</span>

    <div class="app-footer__container">
      <div class="app-footer__grid">
        <FooterBrand class="app-footer__brand" />
        <FooterLinks />
        <FooterContact />
      </div>

      <FooterLegalBar />
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  position: relative;
  container-type: inline-size;
  z-index: var(--z-content);
  margin-top: clamp(2.5rem, 5vw, 4.5rem);
  font-family: var(--font-sans);
  color: var(--color-text-primary);
  background:
    radial-gradient(ellipse 75% 120% at 50% 0%, rgb(148 96 183 / 16%), transparent 70%),
    linear-gradient(
      180deg,
      rgb(21 20 57 / 18%) 0%,
      rgb(17 15 47 / 62%) 30%,
      rgb(11 10 31 / 84%) 100%
    );
  backdrop-filter: blur(12px) saturate(1.15);
  box-shadow: 0 -12px 32px rgb(11 10 31 / 28%);
}

.app-footer--grounded {
  margin-top: 0;
}

.app-footer::before {
  content: "";
  position: absolute;
  inset-inline: 0;
  top: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgb(197 155 227 / 42%) 18%,
    rgb(250 243 252 / 78%) 50%,
    rgb(197 155 227 / 42%) 82%,
    transparent
  );
  pointer-events: none;
}

.app-footer__star {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -52%);
  font-family: system-ui, sans-serif;
  font-size: 1.125rem;
  line-height: 1;
  color: var(--color-gold-50);
  text-shadow:
    0 0 8px var(--color-pink-400),
    0 0 18px rgb(224 114 229 / 65%);
  pointer-events: none;
}

.app-footer__container {
  display: grid;
  gap: clamp(1.5rem, 2.5vw, 2rem);
  max-width: var(--layout-max-width);
  margin-inline: auto;
  padding:
    clamp(1.75rem, 3.5vw, 2.625rem)
    var(--layout-padding)
    clamp(1.125rem, 2vw, 1.5rem);
}

.app-footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(1.5rem, 3.5vw, 3rem);
}

@container (width < 56rem) {
  .app-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .app-footer__brand {
    grid-column: 1 / -1;
  }
}

@container (width < 36rem) {
  .app-footer__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
  }
}

@media (forced-colors: active) {
  .app-footer {
    background: Canvas;
    backdrop-filter: none;
    box-shadow: none;
    border-top: 1px solid CanvasText;
  }

  .app-footer::before,
  .app-footer__star {
    display: none;
  }
}
</style>
