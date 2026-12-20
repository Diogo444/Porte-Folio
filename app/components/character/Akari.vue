<script setup lang="ts">
import DialogueBubble from "./DialogueBubble.vue";

defineProps<{ compact?: boolean }>();
</script>

<template>
  <aside
    class="akari"
    :class="{ 'akari--compact': compact }"
    :aria-hidden="compact || undefined"
    aria-label="Akari, guide du portfolio"
  >
    <DialogueBubble
      v-if="!compact"
      class="akari-dialogue"
      title="Bienvenue !"
      message="Je suis Akari, ta guide dans l’univers de Diogo. Prêt·e à explorer ?"
    />

    <img
      class="akari-character"
      :src="compact ? '/illustrations/akari/akari-compact-320.webp' : '/illustrations/akari/akari-home.webp'"
      :srcset="compact
        ? `/illustrations/akari/akari-compact-256.webp 256w,
           /illustrations/akari/akari-compact-320.webp 320w,
           /illustrations/akari/akari-compact-480.webp 480w,
           /illustrations/akari/akari-home-800.webp 800w`
        : `/illustrations/akari/akari-home-320.webp 320w,
           /illustrations/akari/akari-home-540.webp 540w,
           /illustrations/akari/akari-home-800.webp 800w,
           /illustrations/akari/akari-home.webp 1151w`"
      :sizes="compact
        ? '(min-width: 64rem) and (orientation: landscape) min(14rem, 21dvh), 9rem'
        : '(min-width: 64rem) and (orientation: landscape) min(31.25vw, 56.25vh), min(37.2vw, 23.1rem)'"
      alt=""
      width="1151"
      height="1367"
      fetchpriority="high"
      decoding="async"
    />
  </aside>
</template>

<style scoped>
.akari {
  container-type: inline-size;
  display: grid;
  grid-template-columns: 31% minmax(0, 1fr);
  align-items: center;
  width: min(100%, 62rem);
  min-height: 0;
  margin-block-start: 0.75rem;
}

.akari-dialogue {
  z-index: 1;
}

.akari-character {
  grid-area: 1 / 1;
  justify-self: end;
  width: 120%;
  max-width: none;
  min-height: 0;
  object-fit: contain;
  object-position: center bottom;
  filter:
    drop-shadow(0 0 12px rgb(224 114 229 / 20%))
    drop-shadow(0 0.375rem 0.375rem rgb(11 10 31 / 55%));
  pointer-events: none;
  user-select: none;
}

/* Le personnage longe le bouton du CV, la bulle reste sous les actions. */
@container (width >= 22rem) {
  .akari-character {
    margin-block-start: max(-14cqi, -7rem);
  }
}

@media (width >= 64rem) and (orientation: landscape) {
  .akari {
    container-type: size;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-end;
    width: min(100%, 45dvh);
    margin-block-start: 0;
  }

  .akari-dialogue {
    flex-shrink: 0;
  }

  .akari-character {
    margin-block-start: 0;
    width: 125%;
    max-height: 66dvh;
    object-position: 25% bottom;
  }
}

.akari--compact {
  container-type: normal;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: end center;
  width: 100%;
  margin-block-start: 0;
}

.akari--compact .akari-character {
  width: min(100%, 9rem);
  max-height: none;
  margin-block-start: 0;
  object-position: center bottom;
  justify-self: center;
}

@media (width >= 64rem) and (orientation: landscape) {
  .akari--compact .akari-character {
    width: min(100%, 14rem, 21dvh);
  }
}
</style>
