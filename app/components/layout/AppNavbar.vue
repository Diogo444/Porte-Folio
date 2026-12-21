<script setup lang="ts">
import { Menu, X } from "lucide-vue-next";
import NavbarBrand from "./navigation/NavbarBrand.vue";
import NavbarLinks from "./navigation/NavbarLinks.vue";

const isOpen = ref(false);
const toggle = useTemplateRef("toggle");
const header = useTemplateRef("header");

function closeMenu() {
  if (!isOpen.value) return;
  isOpen.value = false;
  toggle.value?.focus();
}

function closeOutside(event: Event) {
  if (event.target instanceof Node && !header.value?.contains(event.target)) {
    isOpen.value = false;
  }
}

watchEffect((onCleanup) => {
  if (!isOpen.value) return;
  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("focusin", closeOutside);
  onCleanup(() => {
    document.removeEventListener("pointerdown", closeOutside);
    document.removeEventListener("focusin", closeOutside);
  });
});
</script>

<template>
  <header ref="header" class="navbar" @keydown.esc="closeMenu">
    <div class="navbar__container">
      <NavbarBrand @click="isOpen = false" />
      <button
        ref="toggle"
        type="button"
        class="navbar__toggle"
        aria-controls="primary-navigation"
        :aria-expanded="isOpen"
        :aria-label="isOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="isOpen = !isOpen"
      >
        <component :is="isOpen ? X : Menu" :size="28" aria-hidden="true" />
      </button>
      <NavbarLinks id="primary-navigation" class="navbar__links" @navigate="closeMenu" />
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: relative;
  container-type: inline-size;
  z-index: var(--z-navigation);
  background: var(--navbar-background);
  border-bottom: 1px solid var(--navbar-border);
  backdrop-filter: blur(8px);
}

.navbar__container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(1.5rem, 6vw, 7rem);
  min-height: var(--navbar-height);
  max-width: var(--layout-max-width);
  margin-inline: auto;
  padding: 0.25rem var(--layout-padding);
}

.navbar__toggle {
  display: none;
}

@container (width < 69rem) {
  .navbar__container {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 0.5rem;
    min-height: clamp(3.25rem, min(10cqi, 7.65dvh), 5.75rem);
    max-width: 48rem;
  }

  .navbar__toggle {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 0.75rem;
    color: var(--color-moonlight);
    filter: drop-shadow(0 0 5px var(--color-purple-400));
    cursor: pointer;
  }

  .navbar__toggle :deep(svg) {
    width: clamp(1.75rem, 5cqi, 2.75rem);
    height: auto;
  }

  .navbar__toggle:focus-visible {
    outline-offset: 0;
  }

  .navbar__toggle:is(:hover, [aria-expanded="true"]) {
    background: var(--navbar-active-gradient);
  }

  .navbar__toggle[aria-expanded="false"] + .navbar__links {
    display: none;
  }

  /* Le panneau se déplie sous la barre sans déplacer le décor. */
  .navbar__links {
    position: absolute;
    inset-inline: 0;
    top: 100%;
    max-height: calc(100dvh - var(--navbar-height));
    overflow: auto;
    padding: 0.75rem max(var(--layout-padding), (100% - 45rem) / 2);
    background: linear-gradient(160deg, var(--color-night-800), #221943);
    border-block: 1px solid var(--navbar-border);
    box-shadow: 0 1rem 2rem rgb(11 10 31 / 55%);
  }
}
</style>
