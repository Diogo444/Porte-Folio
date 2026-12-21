<script setup lang="ts">
import type { Project } from "~/data/projects";

withDefaults(defineProps<{
  color: Project["color"];
  as?: "div" | "article" | "header" | "section";
  stars?: boolean | "corners";
  deep?: boolean;
}>(), {
  as: "div",
  stars: true
});
</script>

<template>
  <component :is="as" class="project-panel" :class="[`project-panel--${color}`, { 'project-panel--deep': deep }]">
    <div class="project-panel__frame" aria-hidden="true" />
    <template v-if="stars">
      <span class="project-panel__stars project-panel__stars--top" aria-hidden="true">
        ✦<span v-if="stars === 'corners'">✦</span>
      </span>
      <span class="project-panel__stars project-panel__stars--bottom" aria-hidden="true">
        ✦<span v-if="stars === 'corners'">✦</span>
      </span>
    </template>
    <slot />
  </component>
</template>

<style scoped>
.project-panel {
  position: relative;
  isolation: isolate;
  container-type: inline-size;
  display: grid;
  min-width: 0;
  color: var(--color-moonlight);
  --panel-fill: var(--glass);
  --magic-button-primary-border: var(--accent);
  --magic-button-primary-gradient: linear-gradient(110deg, var(--button-color), var(--glass), var(--button-color));
  --magic-button-primary-shadow: inset 0 0 10px var(--light), 0 0 10px var(--light);
  --magic-button-hover-filter: brightness(1.15);
}

.project-panel--deep {
  --panel-fill: color-mix(in srgb, var(--glass) 58%, var(--color-night-950));
}

.project-panel--pink {
  --light: #ff91ed;
  --glass: #54195e;
  --accent: var(--color-pink-200);
  --button-color: var(--color-pink-800);
}

.project-panel--blue {
  --light: #ada0ff;
  --glass: #302270;
  --accent: var(--color-blue-50);
  --button-color: var(--color-blue-800);
}

.project-panel--cyan {
  --light: #86f4f4;
  --glass: #0e405d;
  --accent: var(--color-cyan-200);
  --button-color: var(--color-cyan-800);
}

.project-panel--gold {
  --light: #ffda92;
  --glass: #59332f;
  --accent: var(--color-gold-200);
  --button-color: var(--color-gold-800);
}

.project-panel__frame {
  --cut: var(--panel-cut, clamp(1rem, 4cqi, 2rem));
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  filter: drop-shadow(0 0 8px color-mix(in srgb, var(--light) 70%, transparent));
}

/* La bordure biseautée conserve ses proportions quand le contenu s’agrandit. */
.project-panel__frame::before,
.project-panel__frame::after {
  position: absolute;
  content: "";
  clip-path: polygon(
    var(--cut) 0, calc(100% - var(--cut)) 0,
    100% var(--cut), 100% calc(100% - var(--cut)),
    calc(100% - var(--cut)) 100%, var(--cut) 100%,
    0 calc(100% - var(--cut)), 0 var(--cut)
  );
}

.project-panel__frame::before {
  inset: 0;
  background: linear-gradient(135deg, var(--light), white 22%, var(--light) 43%, white 75%, var(--light));
}

.project-panel__frame::after {
  inset: 2px;
  background:
    radial-gradient(ellipse at 50% 50%, transparent 45%, color-mix(in srgb, var(--light) 24%, transparent)),
    linear-gradient(140deg, var(--panel-fill), color-mix(in srgb, var(--panel-fill) 55%, var(--color-night-950)));
  box-shadow: inset 0 0 20px color-mix(in srgb, var(--light) 55%, transparent);
}

.project-panel__stars {
  position: absolute;
  inset-inline: clamp(1rem, 4cqi, 2rem);
  display: flex;
  justify-content: space-between;
  color: var(--color-gold-50);
  font-size: var(--panel-star-size, clamp(1.125rem, 3.8cqi, 1.75rem));
  line-height: 1;
  text-shadow: 0 0 8px var(--light), 0 0 13px var(--color-gold-400);
  pointer-events: none;
}

.project-panel__stars--top {
  inset-block-start: 0.45rem;
}

.project-panel__stars--bottom {
  inset-block-end: 0.45rem;
  flex-direction: row-reverse;
}
</style>
