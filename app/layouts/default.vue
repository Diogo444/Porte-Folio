<script setup lang="ts">
import AppNavbar from "~/components/layout/AppNavbar.vue";
import AppFooter from "~/components/layout/AppFooter.vue";
</script>

<template>
  <div class="app-layout">
    <a href="#main-content" class="skip-link">
      Aller au contenu principal
    </a>

    <AppNavbar />

    <main id="main-content" tabindex="-1">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

main {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}
</style>