<script setup lang="ts">
import AppNavbar from "~/components/layout/AppNavbar.vue";
import AppFooter from "~/components/layout/AppFooter.vue";
import FantasyBackground from "~/components/scenery/FantasyBackground.vue";

const route = useRoute();
const main = useTemplateRef("main");
const fixedBackgroundPages = new Set([
  "competences",
  "projets",
  "projects-slug",
  "parcours",
  "mentions-legales",
  "politique-de-confidentialite",
  "accessibilite"
]);
const groundedFooterPages = new Set(["index", "contact"]);

watch(() => route.path, () => {
  if (!route.hash) main.value?.focus({ preventScroll: true });
}, { flush: "post" });
</script>

<template>
  <div class="app-layout">
    <FantasyBackground
      :fixed="fixedBackgroundPages.has(String(route.name))"
      fetch-priority="low"
      :loading="route.name === 'index' || route.name === 'contact' ? 'eager' : 'lazy'"
    />
    <a href="#main-content" class="skip-link">
      Aller au contenu principal
    </a>

    <AppNavbar />

    <main ref="main" id="main-content" tabindex="-1">
      <slot />
    </main>

    <AppFooter :grounded="groundedFooterPages.has(String(route.name))" />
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

main:focus {
  outline: none;
}
</style>
