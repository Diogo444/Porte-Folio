<script setup lang="ts">
import { FileText } from "lucide-vue-next";
import { siteIdentity } from "~/data/legal";
</script>

<template>
  <div class="footer-brand">
    <NuxtLink
      to="/"
      prefetch-on="interaction"
      class="footer-brand__identity"
    >
      <span class="sr-only">Accueil – </span>
      <img
        src="/branding/logo-da.svg"
        alt=""
        class="footer-brand__logo"
        width="100"
        height="90"
        loading="lazy"
        decoding="async"
      />

      <div class="footer-brand__text">
        <span class="footer-brand__name">{{ siteIdentity.name }}</span>
        <span class="footer-brand__role">
          {{ siteIdentity.role }} · {{ siteIdentity.location }}
        </span>
      </div>
    </NuxtLink>

    <p class="footer-brand__tagline">
      «&nbsp;{{ siteIdentity.tagline }}&nbsp;»
    </p>

    <NuxtLink
      to="/assets/CV/CV-Andrade-Diogo-HTML.pdf"
      external
      target="_blank"
      rel="noopener noreferrer"
      class="footer-brand__cv"
    >
      <FileText :size="18" aria-hidden="true" />
      <span>Consulter mon CV<span class="sr-only"> (PDF, nouvel onglet)</span></span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.footer-brand {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  align-content: start;
  gap: 0.75rem;
  min-width: 0;
  overflow-wrap: anywhere;
}

.footer-brand__identity {
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.75rem;
  color: var(--color-moonlight);
  text-decoration: none;
  border-radius: 0.75rem;
}

.footer-brand__logo {
  width: 2.75rem;
  height: auto;
  flex-shrink: 0;
  object-fit: contain;
  filter: drop-shadow(0 0 8px var(--color-pink-600));
  transition: filter var(--navbar-transition), transform var(--navbar-transition);
}

.footer-brand__identity:hover .footer-brand__logo {
  filter: drop-shadow(0 0 12px var(--color-pink-400));
  transform: scale(1.04);
}

.footer-brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
  min-width: 0;
}

.footer-brand__name {
  font-family: var(--font-sans);
  font-size: 1.1875rem;
  font-weight: 700;
  color: var(--color-moonlight);
}

.footer-brand__role {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.footer-brand__tagline {
  max-width: 36ch;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 1.5vw, 1.3125rem);
  font-style: italic;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-pink-200);
  text-shadow: 0 1px 4px var(--color-night-950);
}

.footer-brand__cv {
  display: inline-flex;
  min-width: 0;
  max-width: 100%;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.4rem 0.95rem;
  border: 1px solid rgb(197 155 227 / 42%);
  border-radius: 999px;
  background: rgb(38 20 53 / 48%);
  color: var(--color-moonlight);
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: inset 0 0 10px rgb(197 155 227 / 18%);
  transition:
    background var(--navbar-transition),
    border-color var(--navbar-transition),
    box-shadow var(--navbar-transition),
    transform var(--navbar-transition);
}

.footer-brand__cv:hover {
  background: rgb(95 47 128 / 45%);
  border-color: var(--color-purple-50);
  box-shadow:
    inset 0 0 12px rgb(224 114 229 / 28%),
    0 0 12px rgb(197 155 227 / 28%);
  transform: translateY(-1px);
}

@media (prefers-reduced-motion: reduce) {
  .footer-brand__logo,
  .footer-brand__cv {
    transition: none;
  }

  .footer-brand__identity:hover .footer-brand__logo,
  .footer-brand__cv:hover {
    transform: none;
  }
}
</style>
