<script setup lang="ts">
import { Menu, X } from "lucide-vue-next";
import NavbarBrand from "./navigation/NavbarBrand.vue";
import NavbarLinks from "./navigation/NavbarLinks.vue";

const isOpen = ref(false);
const toggle = useTemplateRef("toggle");
const header = useTemplateRef("header");
const mobileMenu = useTemplateRef("mobileMenu");

function openMenu() {
  if (!mobileMenu.value || !header.value) return;
  mobileMenu.value.style.top = `${header.value.getBoundingClientRect().top}px`;
  mobileMenu.value.showModal();
  isOpen.value = true;
}

function closeMenu() {
  mobileMenu.value?.close();
  isOpen.value = false;
}

let resizeObserver: ResizeObserver | undefined;

onMounted(() => {
  resizeObserver = new ResizeObserver(() => {
    // Suivre le breakpoint CSS, y compris si la taille de police change.
    if (isOpen.value && toggle.value?.getClientRects().length === 0) {
      closeMenu();
    }
  });
  if (header.value) resizeObserver.observe(header.value);
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  closeMenu();
});
</script>

<template>
  <header ref="header" class="navbar">
    <div class="navbar__container">
      <NavbarBrand />
      <button
        ref="toggle"
        type="button"
        class="navbar__toggle"
        aria-controls="mobile-navigation-dialog"
        aria-haspopup="dialog"
        :aria-expanded="isOpen"
        aria-label="Ouvrir le menu"
        @click="openMenu"
      >
        <Menu :size="28" aria-hidden="true" />
      </button>
      <NavbarLinks id="primary-navigation" class="navbar__links" @navigate="closeMenu" />
    </div>

    <dialog
      id="mobile-navigation-dialog"
      ref="mobileMenu"
      class="navbar__dialog"
      aria-label="Menu de navigation"
      aria-modal="true"
      @close="isOpen = false"
      @click.self="closeMenu"
    >
      <div class="navbar__container">
        <NavbarBrand @click="closeMenu" />
        <button
          type="button"
          class="navbar__toggle navbar__close"
          aria-label="Fermer le menu"
          autofocus
          @click="closeMenu"
        >
          <X :size="28" aria-hidden="true" />
        </button>
      </div>
      <NavbarLinks class="navbar__mobile-links" @navigate="closeMenu" />
    </dialog>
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

.navbar__dialog {
  position: fixed;
  inset: 0 0 auto;
  width: 100%;
  max-width: none;
  max-height: 100dvh;
  margin: 0;
  padding: 0;
  overflow: auto;
  color: var(--color-text-primary);
  background: linear-gradient(160deg, var(--color-night-800), #221943);
  border: 0;
  border-bottom: 1px solid var(--navbar-border);
  box-shadow: 0 1rem 2rem rgb(11 10 31 / 55%);
}

.navbar__dialog::backdrop {
  background: transparent;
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

  .navbar__toggle:hover,
  .navbar__close {
    background: var(--navbar-active-gradient);
  }

  .navbar__links {
    display: none;
  }

  .navbar__mobile-links {
    padding: 0.75rem max(var(--layout-padding), (100% - 45rem) / 2);
    border-top: 1px solid var(--navbar-border);
  }
}
</style>
