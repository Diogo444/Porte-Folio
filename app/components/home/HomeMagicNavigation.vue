<script setup lang="ts">
import MagicalCrystal from "~/components/scenery/MagicalCrystal.vue";
import MagicCard from "~/components/ui/MagicCard.vue";
import { sections } from "~/data/navigation";
</script>

<template>
  <nav
    id="explorer"
    class="magic-navigation"
    aria-label="Explorer mon univers"
    tabindex="-1"
  >
    <div class="navigation-grid">
      <MagicalCrystal class="navigation-crystal" />
      <MagicCard
        v-for="section in sections"
        :key="section.to"
        class="navigation-card"
        :to="section.to"
        :icon="section.icon"
        v-bind="section.card"
      />
    </div>
  </nav>
</template>

<style scoped>
.magic-navigation {
  container-type: inline-size;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: min(96%, 48rem);
  scroll-margin-block: 1rem;
}

.navigation-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  gap: 0.25rem;
}

.magic-navigation:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 0.375rem;
  border-radius: 1rem;
}

.navigation-crystal {
  grid-column: 1 / -1;
  align-self: stretch;
}

.navigation-card {
  align-self: stretch;
  min-height: min(32cqi, 15.5rem);
  max-width: none;
}

@container (width >= 18rem) {
  .navigation-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (width >= 64rem) and (orientation: landscape) {
  .magic-navigation {
    width: min(100%, 62rem, max(32rem, 90dvh));
  }

  .navigation-crystal {
    padding-block-end: 3.5dvh;
  }

  @container (width >= 32rem) {
    .navigation-grid {
      grid-template-columns: 39% 22% 39%;
      grid-template-rows: 0.92fr 1.08fr;
      gap: 0;
    }

    /* Les cartes occupent les cases libres dans l’ordre de lecture. */
    .navigation-crystal {
      grid-column: 2;
      grid-row: 1 / 3;
    }

    .navigation-card {
      align-self: start;
      min-height: min(18dvh, 13rem);
      max-width: 18rem;
      width: max(12rem, 76%);
      z-index: 1;
    }

    .navigation-card:nth-of-type(-n + 2) {
      align-self: end;
    }

    .navigation-card:nth-of-type(1),
    .navigation-card:nth-of-type(4) {
      justify-self: end;
    }

    .navigation-card:nth-of-type(2),
    .navigation-card:nth-of-type(3) {
      justify-self: start;
    }
  }
}
</style>
