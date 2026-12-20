<script setup lang="ts">
import Akari from "~/components/character/Akari.vue";
import MagicalCrystal from "~/components/scenery/MagicalCrystal.vue";
import ProjectCard from "~/components/ui/ProjectCard.vue";
import { projects } from "~/data/projects";

useSeo(
  "Projets web et Android – Diogo Andrade",
  "Découvrez mes projets personnels : Ginku, Miam DV, CoursFinder et Qrela."
);
</script>

<template>
  <div class="projects-page">
    <section class="projects-hero" aria-labelledby="projects-title">
      <div class="projects-heading">
        <h1 id="projects-title" class="projects-title">
          <span class="projects-title__star" aria-hidden="true">✦</span>
          Mes projets
          <span class="projects-title__star" aria-hidden="true">✦</span>
        </h1>

        <p class="projects-description">
          Des applications web conçues pour répondre à des besoins concrets.
        </p>
      </div>

      <Akari compact class="projects-akari" />
      <MagicalCrystal compact class="projects-crystal" />
    </section>

    <div class="projects-grid">
      <ProjectCard
        v-for="project in projects"
        :key="project.title"
        :project="project"
      />
    </div>
  </div>
</template>

<style scoped>
.projects-page {
  display: grid;
  align-content: start;
  gap: clamp(0.875rem, 1vw, 1.125rem);
  width: 100%;
  max-width: calc(var(--layout-max-width) + 2 * var(--layout-padding));
  margin-inline: auto;
  padding: clamp(0.75rem, 1.25vw, 1.5rem) var(--layout-padding) clamp(1.5rem, 3vw, 3rem);
  font-family: var(--font-sans);
}

.projects-hero {
  display: grid;
  grid-template-areas:
    "heading heading"
    "akari crystal";
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  text-align: center;
}

.projects-heading {
  grid-area: heading;
  min-width: 0;
}

.projects-title {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: clamp(0.3rem, 1vw, 0.75rem);
  font-family: var(--font-display);
  font-size: clamp(2.75rem, 5vw, 6rem);
  font-style: italic;
  font-weight: 700;
  line-height: var(--leading-display);
  color: var(--color-moonlight);
  text-shadow:
    0 2px 3px rgb(180 97 247 / 75%),
    0 0 8px rgb(224 114 229 / 60%),
    0 0 24px rgb(224 114 229 / 45%);
}

.projects-title__star {
  flex-shrink: 0;
  font-size: 0.38em;
  font-style: normal;
  line-height: 1;
  color: var(--color-gold-50);
}

.projects-description {
  margin-top: 0.5rem;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1.5vw, 2rem);
  font-style: italic;
  font-weight: 600;
  line-height: 1.35;
  color: var(--color-pink-50);
  text-wrap: balance;
  text-shadow: 0 2px 6px var(--color-night-950);
}

.projects-akari {
  grid-area: akari;
  align-self: end;
}

.projects-crystal {
  grid-area: crystal;
}

.projects-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 1.6vw, 1.5rem);
}

@media (width >= 54rem) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (width >= 64rem) and (orientation: landscape) {
  .projects-hero {
    grid-template-areas:
      "akari heading ."
      "akari crystal .";
    grid-template-columns: minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr);
  }
}
</style>
