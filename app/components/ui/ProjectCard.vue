<script setup lang="ts">
import { ArrowRight } from "lucide-vue-next";
import MagicButton from "~/components/ui/MagicButton.vue";
import type { Project } from "~/data/projects";

defineProps<{
  project: Project;
  eager?: boolean;
}>();

const previewSizes = "(min-width: 90rem) 21rem, (min-width: 65rem) 22vw, (min-width: 32rem) calc(47vw - 2rem), calc(100vw - 5rem)";
</script>

<template>
  <article class="project-card" :class="`project-card--${project.color}`">
    <div class="project-card__frame" aria-hidden="true" />
    <span class="project-card__star project-card__star--top" aria-hidden="true">✦</span>
    <span class="project-card__star project-card__star--bottom" aria-hidden="true">✦</span>

    <div class="project-card__content">
      <div class="project-card__preview">
        <img
          v-bind="project.image"
          :loading="eager ? 'eager' : 'lazy'"
          :sizes="eager ? previewSizes : `auto, ${previewSizes}`"
          decoding="async"
        />
      </div>

      <div class="project-card__details">
        <h2 class="project-card__title">{{ project.title }}</h2>
        <p>{{ project.description }}</p>
        <p class="project-card__technologies">
          {{ project.technologies.join(" · ") }}
        </p>
        <MagicButton
          class="project-card__action"
          :to="project.to"
          :aria-label="`Découvrir le projet ${project.title}`"
        >
          <span>Découvrir le projet</span>
          <ArrowRight :size="19" aria-hidden="true" />
        </MagicButton>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  position: relative;
  isolation: isolate;
  container-type: inline-size;
  display: grid;
  min-width: 0;
  color: var(--color-moonlight);
}

.project-card--pink {
  --light: #ff91ed;
  --glass: #54195e;
  --accent: var(--color-pink-200);
  --button-color: var(--color-pink-800);
}

.project-card--blue {
  --light: #ada0ff;
  --glass: #302270;
  --accent: var(--color-blue-50);
  --button-color: var(--color-blue-800);
}

.project-card--cyan {
  --light: #86f4f4;
  --glass: #0e405d;
  --accent: var(--color-cyan-200);
  --button-color: var(--color-cyan-800);
}

.project-card--gold {
  --light: #ffda92;
  --glass: #59332f;
  --accent: var(--color-gold-200);
  --button-color: var(--color-gold-800);
}

.project-card__frame {
  --cut: clamp(1rem, 4cqi, 2rem);
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  filter: drop-shadow(0 0 8px color-mix(in srgb, var(--light) 70%, transparent));
}

/* La bordure biseautée conserve ses proportions quand le contenu s’agrandit. */
.project-card__frame::before,
.project-card__frame::after {
  position: absolute;
  content: "";
  clip-path: polygon(
    var(--cut) 0, calc(100% - var(--cut)) 0,
    100% var(--cut), 100% calc(100% - var(--cut)),
    calc(100% - var(--cut)) 100%, var(--cut) 100%,
    0 calc(100% - var(--cut)), 0 var(--cut)
  );
}

.project-card__frame::before {
  inset: 0;
  background: linear-gradient(135deg, var(--light), white 22%, var(--light) 43%, white 75%, var(--light));
}

.project-card__frame::after {
  inset: 2px;
  background:
    radial-gradient(ellipse at 50% 50%, transparent 45%, color-mix(in srgb, var(--light) 24%, transparent)),
    linear-gradient(140deg, var(--glass), color-mix(in srgb, var(--glass) 55%, var(--color-night-950)));
  box-shadow: inset 0 0 20px color-mix(in srgb, var(--light) 55%, transparent);
}

.project-card__star {
  position: absolute;
  color: var(--color-gold-50);
  font-size: clamp(1.125rem, 3.8cqi, 1.75rem);
  line-height: 1;
  text-shadow: 0 0 8px var(--light), 0 0 13px var(--color-gold-400);
  pointer-events: none;
}

.project-card__star--top {
  inset-block-start: 0.45rem;
  inset-inline-start: clamp(1rem, 4cqi, 2rem);
}

.project-card__star--bottom {
  inset-block-end: 0.45rem;
  inset-inline-end: clamp(1rem, 4cqi, 2rem);
}

.project-card__content {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: clamp(0.875rem, 3cqi, 1.75rem);
  padding: clamp(1.5rem, 3.8cqi, 1.75rem);
}

.project-card__preview {
  aspect-ratio: 16 / 10;
  width: 100%;
  overflow: hidden;
  border: 2px solid var(--light);
  border-radius: 0.75rem;
  background: var(--color-night-950);
  box-shadow: 0 0 0 2px var(--glass), 0 0 10px var(--light);
}

.project-card__preview img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.project-card__details {
  display: grid;
  justify-items: start;
  gap: 0.35rem;
  min-width: 0;
  font-size: clamp(1rem, 3cqi, 1.25rem);
  line-height: 1.3;
  text-shadow: 0 1px 3px var(--color-night-950);
  overflow-wrap: anywhere;
}

.project-card__title {
  font: 700 clamp(1.9rem, 5.5cqi, 2.5rem) / 1.1 var(--font-display);
}

.project-card__technologies {
  color: var(--accent);
  font-weight: 650;
}

.project-card .project-card__action {
  margin-block-start: 0.35rem;
  padding-inline: 0.9em;
  border-color: var(--accent);
  background:
    linear-gradient(90deg, transparent, white, transparent) center top / 58% 2px no-repeat,
    linear-gradient(90deg, transparent, white, transparent) center bottom / 58% 2px no-repeat,
    linear-gradient(110deg, var(--button-color), var(--glass), var(--button-color));
  box-shadow: inset 0 0 10px var(--light), 0 0 10px var(--light);
  font-size: clamp(1rem, 2.8cqi, 1.125rem);
}

.project-card .project-card__action:is(:hover, :focus-visible) {
  border-color: white;
  filter: brightness(1.15);
}

.project-card__action span {
  min-width: 0;
  overflow-wrap: anywhere;
}

@container (width >= 30rem) {
  .project-card__content {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  }
}
</style>
