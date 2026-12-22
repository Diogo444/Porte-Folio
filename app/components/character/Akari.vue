<script setup lang="ts">
import DialogueBubble from "./DialogueBubble.vue";

const props = defineProps<{
  compact?: boolean;
  standing?: boolean;
}>();

const image = computed(() => {
  if (props.standing) {
    return {
      src: "/illustrations/akari/akari-debout.webp",
      srcset: "/illustrations/akari/akari-debout-320.webp 320w, /illustrations/akari/akari-debout-640.webp 640w, /illustrations/akari/akari-debout.webp 1024w",
      sizes: "(min-width: 75rem) and (orientation: landscape) min(26vw, 29rem), (min-width: 48rem) 11.7rem, 9rem",
      width: 1024,
      height: 1536
    };
  }

  if (props.compact) {
    return {
      src: "/illustrations/akari/akari-compact-320.webp",
      srcset: "/illustrations/akari/akari-compact-256.webp 256w, /illustrations/akari/akari-compact-320.webp 320w, /illustrations/akari/akari-compact-480.webp 480w, /illustrations/akari/akari-home-800.webp 800w",
      sizes: "(min-width: 64rem) and (orientation: landscape) min(14rem, 21dvh), 9rem",
      width: 1151,
      height: 1367
    };
  }

  return {
    src: "/illustrations/akari/akari-home.webp",
    srcset: "/illustrations/akari/akari-home-320.webp 320w, /illustrations/akari/akari-home-540.webp 540w, /illustrations/akari/akari-home-800.webp 800w, /illustrations/akari/akari-home.webp 1151w",
    sizes: "(min-width: 64rem) and (orientation: landscape) min(31.25vw, 56.25vh), min(37.2vw, 23.1rem)",
    width: 1151,
    height: 1367
  };
});
</script>

<template>
  <aside
    class="akari"
    :class="{ 'akari--compact': compact, 'akari--standing': standing }"
    :aria-hidden="compact || standing || undefined"
    aria-label="Akari, guide du portfolio"
  >
    <DialogueBubble
      v-if="!compact && !standing"
      class="akari-dialogue"
      title="Bienvenue !"
      message="Je suis Akari, ta guide dans l’univers de Diogo. Prêt·e à explorer ?"
    />

    <img
      class="akari-character"
      v-bind="image"
      alt=""
      :fetchpriority="standing || compact ? 'low' : 'high'"
      :loading="standing || compact ? 'lazy' : 'eager'"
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

.akari--compact,
.akari--standing {
  container-type: normal;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: end center;
  width: 100%;
  margin-block-start: 0;
}

.akari--compact .akari-character,
.akari--standing .akari-character {
  width: min(100%, 9rem);
  max-height: none;
  margin-block-start: 0;
  object-position: center bottom;
  justify-self: center;
}

.akari--standing .akari-character {
  width: 100%;
}

@media (width >= 64rem) and (orientation: landscape) {
  .akari--compact .akari-character {
    width: min(100%, 14rem, 21dvh);
  }

  .akari--standing .akari-character {
    max-height: 76dvh;
  }
}
</style>
