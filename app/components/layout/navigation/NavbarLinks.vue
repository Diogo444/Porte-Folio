<script setup lang="ts">
import {
  House,
  Layers,
  CodeXml,
  UserRound,
  Mail
} from "lucide-vue-next";

const links = [
  { label: "Accueil", to: "/", icon: House },
  { label: "Projets", to: "/projets", icon: Layers },
  {
    label: "Compétences",
    to: "/competences",
    icon: CodeXml
  },
  { label: "Parcours", to: "/parcours", icon: UserRound },
  { label: "Contact", to: "/contact", icon: Mail }
];
</script>

<template>
  <nav aria-label="Navigation principale">
    <ul class="navbar-links">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="navbar-link"
          exact-active-class="navbar-link--active"
        >
          <component
            :is="link.icon"
            :size="22"
            aria-hidden="true"
          />

          <span>{{ link.label }}</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar-links {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  list-style: none;
}

.navbar-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;

  min-height: 44px;
  padding: 0.5rem 1rem;

  border: 1px solid transparent;
  border-radius: 0.75rem;

  font-size: 1rem;
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;

  color: var(--color-text-primary);

  transition:
    background var(--navbar-transition),
    border-color var(--navbar-transition),
    box-shadow var(--navbar-transition);
}

.navbar-link:hover {
  background: rgb(148 96 183 / 20%);
  border-color: var(--color-purple-400);
}

.navbar-link--active {
  background: var(--navbar-active-gradient);
  border-color: var(--color-purple-50);
  box-shadow: var(--navbar-active-glow);
}

@container (width < 67rem) {
  .navbar-links {
    gap: 0.25rem;
  }

  .navbar-link {
    padding-inline: 0.375rem;
  }
}

@container (width < 54rem) {
  .navbar-link :deep(svg) {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .navbar-link {
    transition: none;
  }
}
</style>
