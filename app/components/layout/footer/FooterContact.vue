<script setup lang="ts">
import { ExternalLink, Mail } from "lucide-vue-next";
import { siGithub } from "simple-icons";
import FooterColumn from "./FooterColumn.vue";
import TechnologyIcon from "~/components/ui/TechnologyIcon.vue";
import { siteIdentity } from "~/data/legal";
</script>

<template>
  <FooterColumn title="Contact & réseaux">
    <ul class="footer-contact" role="list">
      <li>
        <a
          :href="`mailto:${siteIdentity.email}`"
          class="footer-contact__link"
        >
          <Mail :size="18" aria-hidden="true" />
          <span class="footer-contact__email">{{ siteIdentity.email }}</span>
        </a>
      </li>

      <li v-for="(href, name) in siteIdentity.profiles" :key="name">
        <NuxtLink
          :to="href"
          external
          target="_blank"
          rel="noopener noreferrer"
          class="footer-contact__link"
        >
          <TechnologyIcon v-if="name === 'GitHub'" :icon="siGithub" :size="18" />
          <span v-else class="footer-contact__linkedin" aria-hidden="true">in</span>
          <span>{{ name }}<span class="sr-only"> (nouvel onglet)</span></span>
          <ExternalLink :size="15" class="footer-contact__external" aria-hidden="true" />
        </NuxtLink>
      </li>
    </ul>
  </FooterColumn>
</template>

<style scoped>
.footer-contact {
  display: grid;
  gap: 0.25rem;
  list-style: none;
}

.footer-contact__link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 2.75rem;
  max-width: 100%;
  padding: 0.35rem 0.65rem;
  margin-inline-start: -0.65rem;
  border: 1px solid transparent;
  border-radius: 0.65rem;
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition:
    color var(--navbar-transition),
    background var(--navbar-transition),
    border-color var(--navbar-transition);
}

.footer-contact__link :deep(svg) {
  flex-shrink: 0;
  color: var(--color-purple-200);
  transition: color var(--navbar-transition);
}

.footer-contact__link:hover {
  color: var(--color-moonlight);
  background: rgb(148 96 183 / 18%);
  border-color: rgb(197 155 227 / 38%);
}

.footer-contact__link:hover :deep(svg) {
  color: var(--color-cyan-200);
}

.footer-contact__email {
  min-width: 0;
}

.footer-contact__external {
  opacity: 0.8;
}

.footer-contact__linkedin {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 0.2rem;
  background: #0a66c2;
  color: white;
  font: 800 0.75rem / 1 Arial, sans-serif;
}

@media (prefers-reduced-motion: reduce) {
  .footer-contact__link,
  .footer-contact__link :deep(svg) {
    transition: none;
  }
}
</style>
