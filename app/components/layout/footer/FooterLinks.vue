<script setup lang="ts">
import { House } from "lucide-vue-next";
import FooterColumn from "./FooterColumn.vue";
import { sections } from "~/data/navigation";

const route = useRoute();
const currentPath = computed(() => route.path.replace(/\/+$/, "") + "/");
const links = [{ label: "Accueil", to: "/", icon: House }, ...sections];

function isProjectArticle(to: string) {
  return to === "/projets/" && route.name === "projects-slug";
}
</script>

<template>
  <FooterColumn v-slot="{ headingId }" title="Explorer">
    <nav :aria-labelledby="headingId">
      <ul class="footer-links" role="list">
        <li v-for="link in links" :key="link.to">
          <NuxtLink
            :to="link.to"
            prefetch-on="interaction"
            class="footer-links__item"
            :class="{ 'footer-links__item--active': isProjectArticle(link.to) }"
            :aria-current="isProjectArticle(link.to)
              ? 'location'
              : currentPath === link.to ? 'page' : undefined"
            exact-active-class="footer-links__item--active"
          >
            <component :is="link.icon" :size="18" aria-hidden="true" />
            <span>{{ link.label }}</span>
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </FooterColumn>
</template>

<style scoped>
.footer-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr));
  gap: 0.25rem 0.75rem;
  list-style: none;
}

.footer-links__item {
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  gap: 0.55rem;
  min-height: 2.75rem;
  padding: 0.35rem 0.65rem;
  margin-inline-start: -0.65rem;
  border: 1px solid transparent;
  border-radius: 0.65rem;
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    color var(--navbar-transition),
    background var(--navbar-transition),
    border-color var(--navbar-transition);
}

.footer-links__item :deep(svg) {
  flex-shrink: 0;
  color: var(--color-purple-200);
  transition: color var(--navbar-transition);
}

.footer-links__item:hover {
  color: var(--color-moonlight);
  background: rgb(148 96 183 / 18%);
  border-color: rgb(197 155 227 / 38%);
}

.footer-links__item:hover :deep(svg) {
  color: var(--color-pink-200);
}

.footer-links__item--active {
  color: var(--color-moonlight);
  background: rgb(95 47 128 / 32%);
  border-color: rgb(233 205 250 / 42%);
}

.footer-links__item--active :deep(svg) {
  color: var(--color-pink-200);
}

@media (prefers-reduced-motion: reduce) {
  .footer-links__item,
  .footer-links__item :deep(svg) {
    transition: none;
  }
}
</style>
