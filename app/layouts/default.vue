<script setup lang="ts">
import AppNavbar from "~/components/layout/AppNavbar.vue";
import AppFooter from "~/components/layout/AppFooter.vue";
import FantasyBackground from "~/components/scenery/FantasyBackground.vue";

const route = useRoute();
const main = useTemplateRef("main");

watch(() => route.path, () => {
  if (!route.hash) main.value?.focus({ preventScroll: true });
}, { flush: "post" });
</script>

<template>
  <div class="app-layout">
    <FantasyBackground :fixed="route.name === 'projets'" />
    <a href="#main-content" class="skip-link">
      Aller au contenu principal
    </a>

    <AppNavbar />

    <main ref="main" id="main-content" tabindex="-1">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.app-layout {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-rows: auto 1fr auto;
  grid-template-columns: minmax(0, 1fr);
  min-height: 100dvh;
}

main {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

main:has(.home-page) + .app-footer {
  padding: 0.5rem;
  border: 0;
  background: linear-gradient(transparent, rgb(11 10 31 / 65%));
  color: var(--color-moonlight);
  text-shadow: 0 1px 4px var(--color-night-950);
  font-size: 0.8125rem;
}
</style>
