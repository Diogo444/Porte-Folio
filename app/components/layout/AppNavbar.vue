<script setup lang="ts">
import NavbarBrand from "./navigation/NavbarBrand.vue";
import NavbarLinks from "./navigation/NavbarLinks.vue";
</script>

<template>
  <header class="navbar">
    <div class="navbar__container">
      <NavbarBrand />

      <div class="navbar__desktop">
        <NavbarLinks />
      </div>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  container-type: inline-size;
  z-index: var(--z-navigation);

  background: var(--navbar-background);
  border-bottom: 1px solid var(--navbar-border);

  backdrop-filter: blur(8px);
}

.navbar__container {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 1.5rem;
  min-height: var(--navbar-height);

  max-width: var(--layout-max-width);
  margin-inline: auto;
  padding: 0.25rem var(--layout-padding);
}

@media (max-width: 1100px) {
  .navbar__desktop {
    display: none;
  }
}

@container (width >= 75rem) {
  .navbar__container {
    justify-content: center;
    gap: clamp(2rem, 6vw, 7rem);
  }
}

@container (width < 67rem) {
  .navbar__container {
    gap: 1rem;
    padding-inline: 1rem;
  }
}
</style>
