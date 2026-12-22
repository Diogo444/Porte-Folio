<script setup lang="ts">
import { ArrowLeft } from "lucide-vue-next";
import Akari from "~/components/character/Akari.vue";
import ProjectArticleHero from "~/components/projects/ProjectArticleHero.vue";
import ProjectArticleBody from "~/components/projects/ProjectArticleBody.vue";
import { projects } from "~/data/projects";
import { projectArticles } from "~/data/project-articles";

definePageMeta({
  key: route => route.path,
  validate: route => projects.some(project => project.slug === route.params.slug)
});

const route = useRoute();
const project = projects.find(item => item.slug === route.params.slug);

if (!project) {
  throw createError({ statusCode: 404, statusMessage: "Projet introuvable" });
}

const article = projectArticles[project.slug];
const loaders = {
  ginku: () => import("~/components/projects/articles/GinkuArticle.vue"),
  "miam-dv": () => import("~/components/projects/articles/MiamDvArticle.vue"),
  coursfinder: () => import("~/components/projects/articles/CoursFinderArticle.vue"),
  qrela: () => import("~/components/projects/articles/QrelaArticle.vue")
};

const content = await loaders[project.slug]();
const ArticleContent = content.default;
const sections = Object.values(content.sections);
const image = article.image ?? project.image;
const url = useSeo(article.seoTitle, article.seoDescription, { type: "article", image });
const author = { "@type": "Person", name: "Diogo Andrade", url: new URL("/", url).href };

useHead({
  script: [{
    key: "project-article-structured-data",
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          headline: `${project.title} — ${article.subtitle}`,
          description: article.seoDescription,
          image: new URL(image.src, url).href,
          url,
          inLanguage: "fr-FR",
          author,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          about: {
            "@type": "CreativeWork",
            name: project.title,
            url: article.links[0]?.href
          }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Accueil", item: new URL("/", url).href },
            { "@type": "ListItem", position: 2, name: "Projets", item: new URL("/projets/", url).href },
            { "@type": "ListItem", position: 3, name: project.title, item: url }
          ]
        }
      ]
    })
  }]
});
</script>

<template>
  <article class="project-article-page" aria-labelledby="project-title">
    <NuxtLink to="/projets/" prefetch-on="interaction" class="project-article-page__back">
      <ArrowLeft :size="18" aria-hidden="true" />
      Tous les projets
    </NuxtLink>
    <ProjectArticleHero
      class="project-article-page__hero"
      :project="project"
      :article="article"
    />

    <div class="project-article-page__guide" aria-hidden="true">
      <Akari standing />
    </div>

    <ProjectArticleBody
      class="project-article-page__body"
      :color="project.color"
      :sections="sections"
    >
      <component :is="ArticleContent" />
    </ProjectArticleBody>
  </article>
</template>

<style scoped>
.project-article-page {
  display: grid;
  grid-template-areas:
    "back"
    "hero"
    "body";
  grid-template-columns: minmax(0, 1fr);
  justify-items: stretch;
  align-content: start;
  gap: clamp(0.875rem, 1.4vw, 1.25rem);
  width: 100%;
  max-width: calc(var(--layout-max-width) + 2 * var(--layout-padding));
  margin-inline: auto;
  padding: clamp(0.75rem, 1.25vw, 1.5rem) var(--layout-padding) clamp(1.5rem, 3vw, 3rem);
  font-family: var(--font-sans);
}

.project-article-page__hero {
  grid-area: hero;
}

.project-article-page__back {
  grid-area: back;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding-inline: 0.875rem;
  border-radius: 2rem;
  background: rgb(21 20 57 / 92%);
  color: var(--color-moonlight);
  text-decoration: underline;
  text-underline-offset: 0.2em;
  text-shadow: 0 1px 4px var(--color-night-950);
}

.project-article-page__guide {
  grid-area: hero;
  align-self: start;
  justify-self: start;
  z-index: 1;
  width: 5rem;
  height: 7.5rem;
  margin: 1rem 1.5rem 0;
  overflow: hidden;
  pointer-events: none;
}

.project-article-page__guide :deep(.akari) {
  width: 180%;
  translate: -20% 0;
}

.project-article-page__body {
  grid-area: body;
  min-width: 0;
}

@media (width < 23rem) {
  .project-article-page__guide {
    display: none;
  }
}

@media (width < 75rem), (orientation: portrait) {
  .project-article-page__guide {
    display: none;
  }
}

@media (48rem <= width < 75rem), (width >= 48rem) and (orientation: portrait) {
  .project-article-page__guide {
    width: 6.5rem;
    height: 8.5rem;
    margin-inline-start: clamp(1.5rem, 3.8vw, 2.5rem);
  }
}

@media (width >= 75rem) and (orientation: landscape) {
  .project-article-page__back {
    display: none;
  }

  .project-article-page {
    grid-template-areas:
      "guide hero"
      "guide body";
    grid-template-columns: minmax(0, 22%) minmax(0, 1fr);
    gap: clamp(0.875rem, 1.4vw, 1.25rem);
    align-items: start;
  }

  .project-article-page__guide {
    grid-area: guide;
    position: sticky;
    top: 1rem;
    align-self: start;
    justify-self: end;
    width: min(133%, 100% + max(var(--layout-padding), (100vw - var(--layout-max-width)) / 2));
    height: auto;
    margin: 0;
    overflow: visible;
  }

  .project-article-page__guide :deep(.akari) {
    width: 100%;
    translate: none;
  }
}

@media (width >= 75rem) and (height >= 44rem) and (orientation: landscape) {
  .project-article-page {
    padding-block-end: 1.5rem;
  }

  .project-article-page__guide {
    position: static;
    /* Garder Akari au même niveau quelle que soit la hauteur de la présentation. */
    margin-block-start: clamp(8rem, 41dvh - 15.5rem, 14.5rem);
  }
}
</style>
