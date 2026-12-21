<script setup lang="ts">
import { ArrowUp } from "lucide-vue-next";
import { legalLinks, siteIdentity } from "~/data/legal";

const route = useRoute();
const currentPath = computed(() => route.path.replace(/\/+$/, "") || "/");
const currentYear = new Date().getFullYear();

function scrollToTop() {
  if (!import.meta.client) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  document.getElementById("main-content")?.focus({ preventScroll: true });
}
</script>

<template>
  <div class="footer-legal">
    <p class="footer-legal__copyright">
      © {{ currentYear }} {{ siteIdentity.name }} · Tous droits réservés
    </p>

    <nav aria-label="Informations légales" class="footer-legal__nav">
      <ul class="footer-legal__list" role="list">
        <li v-for="item in legalLinks" :key="item.to">
          <NuxtLink
            :to="item.to"
            prefetch-on="interaction"
            class="footer-legal__link"
            :aria-current="currentPath === item.to ? 'page' : undefined"
            exact-active-class="footer-legal__link--active"
          >
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <button
      type="button"
      class="footer-legal__top"
      @click="scrollToTop"
    >
      <ArrowUp :size="16" aria-hidden="true" />
      <span>Haut de page</span>
    </button>
  </div>
</template>

<style scoped>
.footer-legal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.625rem 1rem;
  padding-top: 1.125rem;
  border-top: 1px solid rgb(197 155 227 / 22%);
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.footer-legal__copyright {
  color: var(--color-text-secondary);
}

.footer-legal__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.5rem;
  list-style: none;
}

.footer-legal__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding-inline: 0.55rem;
  border-radius: 0.5rem;
  color: var(--color-text-secondary);
  text-decoration: underline;
  text-decoration-color: rgb(197 155 227 / 45%);
  text-underline-offset: 0.25em;
  transition: color var(--navbar-transition), text-decoration-color var(--navbar-transition);
}

.footer-legal__link:hover,
.footer-legal__link--active {
  color: var(--color-moonlight);
  text-decoration-color: var(--color-pink-200);
}

.footer-legal__top {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0.35rem 0.85rem;
  border: 1px solid rgb(197 155 227 / 32%);
  border-radius: 999px;
  background: rgb(21 20 57 / 55%);
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  font-weight: 600;
  transition:
    color var(--navbar-transition),
    border-color var(--navbar-transition),
    background var(--navbar-transition),
    transform var(--navbar-transition);
}

.footer-legal__top:hover {
  color: var(--color-moonlight);
  border-color: var(--color-purple-50);
  background: rgb(95 47 128 / 40%);
  transform: translateY(-1px);
}

@container (width >= 46rem) {
  .footer-legal__top {
    margin-inline-start: auto;
  }
}

@container (width < 46rem) {
  .footer-legal {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .footer-legal__link {
    margin-inline-start: -0.55rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .footer-legal__link,
  .footer-legal__top {
    transition: none;
  }

  .footer-legal__top:hover {
    transform: none;
  }
}
</style>
