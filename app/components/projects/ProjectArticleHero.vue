<script setup lang="ts">
import { Download, ExternalLink, Github } from "lucide-vue-next";
import type { Component } from "vue";
import MagicButton from "~/components/ui/MagicButton.vue";
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
import type { Project } from "~/data/projects";
import type { ArticleLink, ProjectArticle } from "~/data/project-articles";

const props = defineProps<{
  project: Project;
  article: ProjectArticle;
}>();

const image = computed(() => props.article.image ?? props.project.image);
const icons = {
  application: ExternalLink,
  source: Github,
  download: Download
} satisfies Record<ArticleLink["kind"], Component>;
</script>

<template>
  <ProjectPanel as="header" :color="project.color" deep>
    <div class="article-hero">
      <div class="article-hero__details">
        <h1 id="project-title" class="article-hero__title">
          {{ project.title }}
          <span class="article-hero__subtitle">{{ article.subtitle }}</span>
        </h1>
        <p>{{ article.introduction }}</p>
        <p class="article-hero__technologies">{{ article.technologies.join(" · ") }}</p>

        <div class="article-hero__actions">
          <template v-for="link in article.links" :key="link.href">
            <a v-if="link.variant === 'text'" :href="link.href" class="article-hero__text-link">
              {{ link.label }}
              <component :is="icons[link.kind]" :size="16" aria-hidden="true" />
            </a>
            <MagicButton v-else :to="link.href" :variant="link.variant" class="article-hero__button">
              <component :is="icons[link.kind]" :size="18" aria-hidden="true" />
              <span>{{ link.label }}</span>
            </MagicButton>
          </template>
        </div>
      </div>

      <div class="article-hero__preview">
        <img
          v-bind="image"
          sizes="(min-width: 75rem) min(29vw, 29rem), (min-width: 64rem) 32vw, calc(100vw - 5rem)"
          fetchpriority="high"
          decoding="async"
        />
      </div>
    </div>
  </ProjectPanel>
</template>

<style scoped>
.article-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: clamp(1rem, 2.5cqi, 1.5rem);
  padding: clamp(1.25rem, 2cqi, 1.5rem) clamp(1.5rem, 3.8cqi, 2.5rem);
}

.article-hero__details {
  display: grid;
  gap: 0.35rem;
  min-width: 0;
  font-size: clamp(1rem, 1.7cqi, 1.125rem);
  line-height: 1.35;
  overflow-wrap: anywhere;
  text-shadow: 0 1px 3px var(--color-night-950);
}

.article-hero__title {
  font: 700 clamp(2.6rem, 5.8cqi, 4rem) / 1.04 var(--font-display);
  text-shadow: 0 0 0.75rem var(--glass), 0 0 0.55rem var(--light);
}

.article-hero__subtitle {
  display: block;
  margin-block-start: 0.25rem;
  font: italic 600 clamp(1.25rem, 2.3cqi, 1.5rem) / 1.2 var(--font-display);
  color: var(--accent);
  text-shadow: 0 1px 3px var(--color-night-950);
}

.article-hero__technologies {
  color: var(--accent);
  font-weight: 650;
}

.article-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-block-start: 0.35rem;
}

.article-hero__button {
  padding-inline: 0.8em;
  font-size: 1rem;
}

.article-hero__button span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.article-hero__text-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  color: var(--accent);
  font-size: 1rem;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.article-hero__text-link svg {
  flex-shrink: 0;
}

.article-hero__preview {
  aspect-ratio: 16 / 10;
  min-width: 0;
  overflow: hidden;
  border: 2px solid var(--accent);
  border-radius: 0.75rem;
  background: var(--color-night-950);
  box-shadow: 0 0 0 2px var(--glass), 0 0 10px var(--light);
}

.article-hero__preview img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

@container (width >= 43rem) {
  .article-hero {
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  }
}
</style>
