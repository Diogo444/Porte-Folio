<script setup lang="ts">
import { House } from "lucide-vue-next";
import { sections } from "~/data/navigation";

defineEmits<{ navigate: [] }>();

const route = useRoute();
const currentPath = computed(() => route.path.replace(/\/+$/, "") + "/");
const links = [{ label: "Accueil", to: "/", icon: House }, ...sections];
</script>

<template>
  <nav aria-label="Navigation principale">
    <ul class="navbar-links">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          prefetch-on="interaction"
          class="navbar-link"
          :class="{ 'navbar-link--active': link.to === '/projets/' && route.name === 'projects-slug' }"
          :aria-current="link.to === '/projets/' && route.name === 'projects-slug'
            ? 'location'
            : currentPath === link.to ? 'page' : undefined"
          @click="$emit('navigate')"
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

@container (width < 69rem) {
  .navbar-links {
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
  }

  .navbar-link {
    display: flex;
    justify-content: flex-start;
    padding-inline: 0.6em;
    white-space: normal;
    overflow-wrap: anywhere;
  }
}

@media (prefers-reduced-motion: reduce) {
  .navbar-link {
    transition: none;
  }
}
</style>
