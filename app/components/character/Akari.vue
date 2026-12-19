<script setup lang="ts">
import DialogueBubble from "./DialogueBubble.vue";
</script>

<template>
  <aside class="akari" aria-label="Akari, guide du portfolio">
    <DialogueBubble
      class="akari-dialogue"
      title="Bienvenue !"
      message="Je suis Akari, ta guide dans l’univers de Diogo. Prêt·e à explorer ?"
    />

    <img
      class="akari-character"
      src="/illustrations/akari/akari-home.webp"
      alt=""
      width="1151"
      height="1367"
      decoding="async"
    />
  </aside>
</template>

<style scoped>
.akari {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  width: min(20rem, 77vw);
  min-height: 0;
}

.akari-dialogue {
  flex-shrink: 0;
  z-index: 1;
}

.akari-character {
  width: 100%;
  min-height: 0;
  object-fit: contain;
  object-position: center bottom;
  filter:
    drop-shadow(0 0 12px rgb(224 114 229 / 20%))
    drop-shadow(0 0.375rem 0.375rem rgb(11 10 31 / 55%));
  pointer-events: none;
  user-select: none;
}

@media (width >= 64rem) and (orientation: landscape) {
  .akari {
    container-type: size;
    align-items: flex-end;
    gap: 0;
    width: min(100%, 45dvh);
  }

  /* Les ailes dépassent à gauche. Seule l’image rétrécit sous la bulle. */
  .akari-character {
    width: 125%;
    max-width: none;
    max-height: 66dvh;
    object-position: 25% bottom;
  }
}

@media (40rem <= width < 64rem) and (orientation: landscape) {
  .akari {
    flex-direction: row-reverse;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
  }

  .akari-character {
    width: clamp(14rem, 29vw, 21rem);
  }
}
</style>
