<script setup lang="ts">
import { ArrowRight } from "lucide-vue-next";
import MagicButton from "~/components/ui/MagicButton.vue";
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
import type { Project } from "~/data/projects";

defineProps<{
  project: Project;
  eager?: boolean;
}>();

const previewSizes = "(min-width: 90rem) 21rem, (min-width: 65rem) 22vw, (min-width: 32rem) calc(47vw - 2rem), calc(100vw - 5rem)";
</script>

<template>
  <ProjectPanel as="article" class="project-card" :color="project.color">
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
          internal
          :aria-label="`Découvrir le projet ${project.title}`"
        >
          <span>Découvrir le projet</span>
          <ArrowRight :size="19" aria-hidden="true" />
        </MagicButton>
      </div>
    </div>
  </ProjectPanel>
</template>

<style scoped>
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
  font-size: clamp(1rem, 2.8cqi, 1.125rem);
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
