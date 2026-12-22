<script setup lang="ts">
import { ChevronDown, ChevronUp } from "lucide-vue-next";
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
import type { Experience } from "~/data/experiences";

const colors = ["pink", "blue", "cyan", "gold"] as const;

defineProps<{ experiences: readonly Experience[] }>();

const timelineId = useId();
const viewport = useTemplateRef("viewport");
const list = useTemplateRef("list");
const canScrollUp = ref(false);
const canScrollDown = ref(false);
let observer: ResizeObserver;

function updateScroll() {
  const area = viewport.value;
  if (!area) return;

  const { scrollTop, scrollHeight, clientHeight } = area;
  canScrollUp.value = scrollTop > 1;
  canScrollDown.value = scrollTop + clientHeight < scrollHeight - 1;
  area.style.setProperty("--gem-rotation", `${scrollTop * 0.4}deg`);
}

function scrollPage(direction: -1 | 1) {
  const area = viewport.value;
  if (!area) return;
  // Conserver un peu de la carte précédente pour faciliter la reprise de lecture.
  area.scrollBy({ top: direction * area.clientHeight * 0.8 });
}

onMounted(() => {
  observer = new ResizeObserver(() => requestAnimationFrame(updateScroll));
  observer.observe(viewport.value!);
  observer.observe(list.value!);
});

onBeforeUnmount(() => observer.disconnect());
</script>

<template>
  <div class="timeline-viewer">
    <div
      :id="timelineId"
      ref="viewport"
      class="timeline-scroll"
      role="region"
      aria-label="Expériences professionnelles, zone défilante"
      tabindex="0"
      @scroll.passive="updateScroll"
    >
      <ol ref="list" class="timeline" role="list">
        <li v-for="(experience, index) in experiences" :key="experience.period">
          <span class="gem" aria-hidden="true" />
          <ProjectPanel class="experience-panel" :color="colors[index % colors.length]!" :stars="false">
            <div class="experience">
              <h2 class="experience__heading">
                <span class="experience__title">{{ experience.organization }} · {{ experience.contract }}</span>
                <span class="experience__period">{{ experience.period }}</span>
              </h2>
              <p>{{ experience.description }}</p>
            </div>
          </ProjectPanel>
        </li>
      </ol>
    </div>

    <div v-if="canScrollUp || canScrollDown" class="timeline-controls">
      <button
        type="button"
        :aria-controls="timelineId"
        :aria-disabled="!canScrollUp"
        aria-label="Afficher les expériences plus récentes"
        @click="canScrollUp && scrollPage(-1)"
      >
        <ChevronUp aria-hidden="true" />
      </button>
      <button
        type="button"
        :aria-controls="timelineId"
        :aria-disabled="!canScrollDown"
        aria-label="Afficher les expériences plus anciennes"
        @click="canScrollDown && scrollPage(1)"
      >
        <ChevronDown aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.timeline-viewer {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.5rem;
}

.timeline-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}

.timeline-controls button {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 2px solid var(--color-purple-50);
  border-radius: 50%;
  color: var(--color-moonlight);
  background: var(--color-purple-800);
  box-shadow: var(--navbar-active-glow);
}

.timeline-controls button[aria-disabled="true"] {
  cursor: default;
  background: var(--color-night-800);
  color: var(--color-blue-200);
  border-color: currentColor;
  box-shadow: none;
}

.timeline-controls button[aria-disabled="false"]:hover {
  background: var(--color-purple-600);
}

/* Doubler le contour clair du focus sur les zones lumineuses du décor. */
.timeline-controls button:focus-visible,
.timeline-scroll:focus-visible {
  box-shadow: 0 0 0 9px var(--color-night-950);
}

@media (forced-colors: active) {
  .timeline-controls button[aria-disabled="true"] {
    color: GrayText;
  }

  .timeline .experience-panel {
    border: 1px solid CanvasText;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .timeline-scroll {
    scroll-behavior: smooth;
  }
}

.timeline-scroll {
  container-type: inline-size;
  min-width: 0;
  max-height: 72svh;
  scroll-margin-block: 1rem;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--color-purple-200) var(--color-night-950);
  border-radius: 0.5rem;
}

.timeline-scroll::-webkit-scrollbar {
  width: 0.5rem;
}

.timeline-scroll::-webkit-scrollbar-thumb {
  border: 1px solid var(--color-night-950);
  border-radius: 999px;
  background: var(--color-purple-200);
}

.timeline-scroll:not(:focus-visible) {
  mask-image: linear-gradient(transparent, black 1rem, black calc(100% - 1rem), transparent);
}

@media (width >= 64rem) and (orientation: landscape) {
  /* Suivre la hauteur du profil sans dépasser l’écran quand le texte grandit. */
  .timeline-viewer {
    max-height: calc(100svh - 2rem);
    grid-template-columns: minmax(0, 1fr) 2.75rem;
    margin-right: calc(0.5rem - var(--layout-padding));
  }

  .timeline-controls {
    flex-direction: column;
  }

  .timeline-scroll {
    contain: size;
    max-height: none;
  }
}

.timeline {
  --rail: clamp(2.5rem, 4.5vw, 4.75rem);
  --panel-cut: clamp(1rem, 3cqi, 1.25rem);
  position: relative;
  display: grid;
  gap: clamp(1rem, 1.25vw, 1.375rem);
  padding-block: 1rem;
  padding-right: 1rem;
}

.timeline::before {
  position: absolute;
  content: "";
  inset-block: 0;
  left: calc(var(--rail) / 2);
  width: 3px;
  translate: -50%;
  background: linear-gradient(transparent, white 6%, white 88%, transparent 98%);
  filter: drop-shadow(0 0 3px var(--color-pink-400));
}

li {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding-left: var(--rail);
}

li::before,
.gem {
  position: absolute;
  top: 50%;
  left: calc(var(--rail) / 2);
  width: calc(var(--rail) / 2);
}

li::before {
  content: "";
  background: var(--color-pink-50);
  height: 1px;
  box-shadow: 0 0 5px var(--color-pink-400);
}

.gem {
  translate: -50% -50%;
  aspect-ratio: 40 / 56;
  pointer-events: none;
}

.gem::before,
.gem::after {
  position: absolute;
  inset: 0;
  background: url("~/assets/illustrations/losange.svg") center / contain no-repeat;
  filter: drop-shadow(0 0 6px var(--color-pink-400));
}

.gem::before {
  content: "";
}

@media (prefers-reduced-motion: no-preference) {
  .gem {
    transform-style: preserve-3d;
    transform: perspective(12rem) rotateY(var(--gem-rotation, 0deg));
  }

  /* La seconde face maintient le losange visible pendant les quarts de tour. */
  .gem::after {
    content: "";
    transform: rotateY(90deg);
  }
}

/* Garder le fond sombre quand le texte approche des bords lumineux. */
@container (width >= 24rem) {
  .timeline .experience-panel {
    --panel-fill: color-mix(in srgb, var(--glass) 88%, var(--light));
  }
}

.experience {
  display: grid;
  align-content: center;
  gap: 0.3em;
  padding: 0.65em 5cqi 0.8em;
  font-size: clamp(1rem, 2.65cqi, 1.1875rem);
  line-height: 1.4;
  font-weight: 600;
  text-shadow: 0 1px 3px var(--color-night-950);
  overflow-wrap: anywhere;
}

.experience__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  column-gap: 0.75em;
  font-family: var(--font-display);
  font-weight: 600;
}

.experience__title {
  font-size: 1.9em;
  font-weight: 700;
  line-height: 1.05;
}

.experience__period {
  font-style: italic;
  font-size: 1.25em;
  line-height: 1.15;
}

@container (width < 30rem) {
  .experience {
    padding: 1em max(1.25rem, 6cqi);
  }

  .experience__heading {
    flex-direction: column;
    align-items: start;
  }

  .experience__title {
    font-size: 1.6em;
  }
}

/* Avec un texte très agrandi, réserver la largeur disponible au contenu. */
@container (width < 17rem) {
  .timeline {
    --panel-cut: 0.6rem;
    padding-inline: 0.25rem;
  }

  .experience {
    padding: 0.75em max(16px, 6cqi);
  }

  .experience__title, .experience__period {
    font-size: 1.125em;
  }

  .timeline::before, li::before, .gem {
    display: none;
  }

  li {
    padding-left: 0;
  }
}
</style>
