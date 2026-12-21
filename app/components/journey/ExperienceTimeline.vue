<script setup lang="ts">
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
import type { Experience } from "~/data/experiences";

const colors = ["pink", "blue", "cyan", "gold"] as const;

defineProps<{ experiences: readonly Experience[] }>();

function rotateGems(event: Event) {
  const scroller = event.currentTarget as HTMLElement;
  scroller.style.setProperty("--gem-rotation", `${scroller.scrollTop * 0.4}deg`);
}
</script>

<template>
  <div
    class="timeline-scroll"
    role="region"
    aria-label="Expériences professionnelles"
    tabindex="0"
    @scroll.passive="rotateGems"
  >
    <ol class="timeline" role="list">
      <li v-for="(experience, index) in experiences" :key="experience.period">
        <span class="gem" aria-hidden="true" />
        <ProjectPanel class="experience-panel" :color="colors[index % colors.length]!" :stars="false">
          <div class="experience">
            <div class="experience__heading">
              <h2>{{ experience.organization }} · {{ experience.contract }}</h2>
              <p>{{ experience.period }}</p>
            </div>
            <p class="experience__role">{{ experience.role }} · {{ experience.city }}</p>
            <p>{{ experience.description }}</p>
          </div>
        </ProjectPanel>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.timeline-scroll {
  container-type: inline-size;
  min-width: 0;
  max-height: 72svh;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-color: var(--color-purple-200) var(--color-night-800);
  border-radius: 0.5rem;
}

.timeline-scroll:not(:focus-visible) {
  mask-image: linear-gradient(transparent, black 1rem, black calc(100% - 1rem), transparent);
}

@media (width >= 64rem) and (orientation: landscape) {
  /* Seule la fiche de présentation détermine la hauteur de la ligne. */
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

.timeline .experience-panel {
  --panel-fill: color-mix(in srgb, var(--glass) 88%, var(--light));
}

.experience {
  display: grid;
  align-content: center;
  gap: 0.3em;
  padding: 0.85em 5cqi 1.15em;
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
  column-gap: 1em;
  font-family: var(--font-display);
}

h2 {
  font-size: 1.9em;
  font-weight: 700;
  line-height: 1.05;
}

.experience__heading p {
  font-style: italic;
  font-size: 1.3em;
  line-height: 1.15;
}

.experience__role {
  color: var(--accent);
  font-weight: 750;
}

@container (width < 32rem) {
  .experience {
    padding: 1em max(1.25rem, 6cqi);
  }

  .experience__heading {
    flex-direction: column;
    align-items: start;
  }

  h2 {
    font-size: 1.6em;
  }

  .experience__heading p {
    font-size: 1.25em;
  }
}

/* Avec un texte très agrandi, réserver la largeur disponible au contenu. */
@container (width < 17rem) {
  .timeline {
    --panel-cut: 0.6rem;
    padding-inline: 0.25rem;
  }

  .experience {
    padding: 0.75em 6cqi;
  }

  h2, .experience__heading p {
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
