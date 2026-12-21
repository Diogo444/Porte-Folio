<script setup lang="ts">
import type { Component } from "vue";
import type { SimpleIcon } from "simple-icons";
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
import TechnologyIcon from "~/components/ui/TechnologyIcon.vue";
import type { Project } from "~/data/projects";

type Skill = { label: string } & (
  | { logo: SimpleIcon; color: string }
  | { icon: Component }
);

defineProps<{
  title: string;
  description: string;
  color: Project["color"];
  icon: Component;
  skills: readonly Skill[];
}>();
</script>

<template>
  <ProjectPanel as="section" :color>
    <div class="skill-card">
      <h2>
        <component :is="icon" aria-hidden="true" :stroke-width="1.5" />
        {{ title }}
      </h2>
      <p>{{ description }}</p>
      <ul role="list">
        <li v-for="skill in skills" :key="skill.label">
          <TechnologyIcon v-if="'logo' in skill" :icon="skill.logo" :color="skill.color" />
          <component v-else :is="skill.icon" aria-hidden="true" :stroke-width="1.5" />
          <span>{{ skill.label }}</span>
        </li>
      </ul>
    </div>
  </ProjectPanel>
</template>

<style scoped>
.skill-card {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 0.45em;
  padding: clamp(1.5rem, 4.5cqi, 2rem) clamp(1.125rem, 7cqi, 3rem);
  font-size: clamp(1rem, 3.12cqi, 1.375rem);
  line-height: 1.35;
  font-weight: 600;
  overflow-wrap: anywhere;
  text-shadow: 0 1px 3px var(--color-night-950);
}

h2, li {
  display: flex;
  align-items: center;
  gap: 0.55em;
}

h2 {
  font: 700 clamp(1.55rem, 7.3cqi, 3rem) / 1.1 var(--font-display);
}

svg {
  flex: none;
  width: 2.3em;
  height: 2.3em;
}

h2 svg {
  width: 1.2em;
  height: 1.2em;
}

h2 .lucide-person-standing {
  padding: 0.1em;
  border: 0.065em solid currentColor;
  border-radius: 50%;
  stroke-width: 2;
}

ul {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5em;
  font-weight: 700;
  line-height: 1.2;
}

li span {
  max-width: 9ch;
}

@container (width < 34rem) {
  ul {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: start;
    font-size: clamp(0.875rem, 4cqi, 1.125rem);
  }

  li {
    flex-direction: column;
    text-align: center;
  }

  li span {
    max-width: none;
  }
}

/* Les libellés restent lisibles lorsque la taille du texte augmente. */
@container (width < 18rem) {
  .skill-card {
    padding-inline: 6cqi;
  }

  h2 {
    flex-direction: column;
    text-align: center;
    font-size: 1.125rem;
  }

  ul {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
}
</style>
