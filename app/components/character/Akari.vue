<script setup lang="ts">
import DialogueBubble from "./DialogueBubble.vue";
</script>

<template>
  <aside class="akari" aria-label="Akari, guide du portfolio">
    <DialogueBubble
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
  align-items: flex-end;
  gap: 0.75rem;
  width: 100%;
  /* Laisser de la place à la bulle et à la navigation sur les écrans bas. */
  max-width: clamp(17rem, 72dvh - 14rem, 32rem);
}

.akari-character {
  width: 118%;
  max-width: none;
  height: auto;
  max-height: max(15rem, 100dvh - 19rem);
  object-fit: contain;
  object-position: 25% bottom;
  filter:
    drop-shadow(0 0 12px rgb(224 114 229 / 20%))
    drop-shadow(0 0.375rem 0.375rem rgb(11 10 31 / 55%));
  pointer-events: none;
  user-select: none;
}

@media (width < 75rem) {
  .akari {
    align-items: center;
    max-width: 20rem;
  }

  .akari-character {
    width: 100%;
    max-height: none;
  }
}

@media (40rem <= width < 75rem) and (orientation: landscape) {
  .akari {
    flex-direction: row-reverse;
    justify-content: center;
    align-items: flex-start;
    gap: 0;
    max-width: none;
  }

  .akari-character {
    width: clamp(14rem, 29vw, 21rem);
    max-height: max(16rem, 100dvh - 31.5rem);
    object-position: center bottom;
  }
}
</style>
