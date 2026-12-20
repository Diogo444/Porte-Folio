<script setup lang="ts">
import Akari from "~/components/character/Akari.vue";
import MagicalCrystal from "~/components/scenery/MagicalCrystal.vue";
import ProjectCard from "~/components/ui/ProjectCard.vue";
import { projects } from "~/data/projects";

const description =
  "Découvrez Ginku pour les transports à Besançon, Miam DV pour les menus accessibles, CoursFinder pour la recherche de cours et Qrela pour créer des QR codes.";

const url = useSeo(
  "Projets web et Android – Diogo Andrade",
  description
);

useHead({
  script: [{
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Mes projets – Diogo Andrade",
      description,
      url,
      inLanguage: "fr-FR",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            url: new URL(project.to, url).href
          }
        }))
      }
    })
  }]
});
</script>

<template>
  <div class="projects-page">
    <section class="projects-hero" aria-labelledby="projects-title">
      <div class="projects-heading">
        <h1 id="projects-title" class="projects-title">
          <span class="projects-title__star" aria-hidden="true">✦</span>
          <span class="projects-title__text">Mes projets</span>
          <span class="projects-title__star" aria-hidden="true">✦</span>
        </h1>

        <p class="projects-description">
          Des applications web conçues pour répondre à des besoins concrets.
        </p>
      </div>

      <Akari compact class="projects-akari" />
      <MagicalCrystal compact class="projects-crystal" />
    </section>

    <ul class="projects-grid" role="list">
      <li v-for="(project, index) in projects" :key="project.slug">
        <ProjectCard :project="project" :eager="index === 0" />
      </li>
    </ul>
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
  --heading-fade-inline: 0.75rem;
  --heading-fade-block: 1.75rem;
  grid-area: heading;
  position: relative;
  isolation: isolate;
  min-width: 0;
}

/* Préserver le contraste du titre devant les zones lumineuses du décor fixe. */
.projects-heading::before {
  position: absolute;
  inset: calc(-1 * var(--heading-fade-block)) calc(-1 * var(--heading-fade-inline));
  z-index: -1;
  content: "";
  border-radius: 0.75rem;
  background: rgb(11 10 31 / 64%);
  mask-image:
    linear-gradient(90deg, transparent, black var(--heading-fade-inline), black calc(100% - var(--heading-fade-inline)), transparent),
    linear-gradient(transparent, black var(--heading-fade-block), black calc(100% - var(--heading-fade-block)), transparent);
  mask-composite: intersect;
  pointer-events: none;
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

.projects-title__text {
  min-width: 0;
  overflow-wrap: anywhere;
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
  align-self: end;
}

.projects-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 1.6vw, 1.5rem);
}

.projects-grid > li {
  display: grid;
  min-width: 0;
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

  .projects-heading {
    --heading-fade-inline: clamp(2rem, 4vw, 4rem);
    --heading-fade-block: 2.5rem;
  }

  .projects-crystal {
    align-self: center;
  }
}
</style>
