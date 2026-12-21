<script setup lang="ts">
import { CodeXml, Database, FileCheck2, Keyboard, PersonStanding, Server } from "lucide-vue-next";
import {
  siAngular, siCaddy, siDocker, siGithubactions,
  siNestjs, siNodedotjs, siTypescript, siVuedotjs
} from "simple-icons";
import CollectionPage from "~/components/layout/CollectionPage.vue";
import MysqlIcon from "~/components/skills/MysqlIcon.vue";
import NvdaIcon from "~/components/skills/NvdaIcon.vue";
import SkillCard from "~/components/skills/SkillCard.vue";

const title = "Compétences en développement web – Diogo Andrade";
const description =
  "Interfaces Angular et Vue.js, accessibilité au clavier et avec NVDA, API Node.js et déploiement avec Docker et GitHub Actions.";
const url = useSeo(title, description);

const groups = [
  {
    title: "Interfaces web",
    description: "Je crée des interfaces adaptées au mobile et au bureau.",
    color: "pink",
    icon: CodeXml,
    skills: [
      { label: "Angular", logo: siAngular, color: "#ff607c" },
      { label: "Vue.js", logo: siVuedotjs, color: "#42d392" },
      { label: "TypeScript", logo: siTypescript, color: "#48baff" }
    ]
  },
  {
    title: "Accessibilité",
    description: "Je teste la navigation au clavier et la lecture avec NVDA.",
    color: "blue",
    icon: PersonStanding,
    skills: [
      { label: "Clavier", icon: Keyboard },
      { label: "NVDA", icon: NvdaIcon },
      { label: "RGAA", icon: FileCheck2 }
    ]
  },
  {
    title: "API et données",
    description: "Je relie mes applications à une base de données via une API.",
    color: "cyan",
    icon: Database,
    skills: [
      { label: "Node.js", logo: siNodedotjs, color: "#a6e826" },
      { label: "NestJS", logo: siNestjs, color: "#ff315d" },
      { label: "MySQL", icon: MysqlIcon }
    ]
  },
  {
    title: "Déploiement",
    description: "J’automatise la mise en ligne de mes projets.",
    color: "gold",
    icon: Server,
    skills: [
      { label: "Docker", logo: siDocker, color: "#36bcff" },
      { label: "GitHub Actions", logo: siGithubactions, color: "#36bcff" },
      { label: "Caddy", logo: siCaddy, color: "#72ef80" }
    ]
  }
] as const;

useHead({
  script: [{
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url,
      inLanguage: "fr-FR",
      author: {
        "@type": "Person",
        name: "Diogo Andrade",
        url: new URL("/", url).href,
        knowsAbout: groups.flatMap(group => [
          group.title,
          ...group.skills.map(skill => skill.label)
        ])
      }
    })
  }]
});
</script>

<template>
  <CollectionPage
    class="skills-page"
    title="Mes compétences"
    description="Du premier écran à la mise en ligne"
  >
    <li v-for="group in groups" :key="group.title">
      <SkillCard v-bind="group" />
    </li>
  </CollectionPage>
</template>

<style scoped>
.skills-page {
  --collection-title-size: clamp(2rem, min(10vw, 3vw + 1.5rem), 4.75rem);
  max-width: calc(78rem + 2 * var(--layout-padding));
}
</style>
