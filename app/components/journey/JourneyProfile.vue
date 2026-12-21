<script setup lang="ts">
import { Download, GraduationCap } from "lucide-vue-next";
import MagicButton from "~/components/ui/MagicButton.vue";
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
</script>

<template>
  <ProjectPanel class="profile-panel" color="blue" stars="corners" deep>
    <div class="profile">
      <h2>À propos de moi</h2>
      <p>
        Je suis Diogo, développeur front-end à Besançon. Malvoyant, je teste mes
        interfaces au clavier et avec un lecteur d’écran.
      </p>

      <div class="divider" aria-hidden="true">✦</div>

      <h2>
        <GraduationCap aria-hidden="true" :stroke-width="1.5" />
        Formation
      </h2>
      <ul role="list">
        <li>
          <strong>BTS CIEL · Informatique et réseaux</strong><br>
          Lycée Jules Haag · Depuis 2025
        </li>
        <li><strong>Bac pro Systèmes numériques · 2025</strong></li>
      </ul>

      <MagicButton class="cv" to="/assets/CV/CV-Andrade-Diogo-HTML.pdf" download>
        <Download aria-hidden="true" />
        <span>Télécharger mon CV<span class="sr-only"> (PDF)</span></span>
      </MagicButton>
    </div>
  </ProjectPanel>
</template>

<style scoped>
.profile-panel {
  --panel-star-size: clamp(1.125rem, 6cqi, 1.75rem);
  --panel-cut: clamp(1rem, 5cqi, 1.5rem);
}

.profile {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: space-between;
  gap: 0.35em;
  padding: 1.1em min(10cqi, 2.5em) 1.55em;
  font-size: clamp(1rem, 4.25cqi, 1.25rem);
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
  text-shadow: 0 1px 3px var(--color-night-950);
}

h2 {
  display: flex;
  align-items: center;
  gap: 0.4em;
  font: italic 700 2.4em / 1 var(--font-display);
  text-shadow: 0 0 0.3em var(--color-purple-400);
}

svg {
  flex: none;
  width: 1.25em;
  height: auto;
  filter: drop-shadow(0 0 0.1em var(--color-purple-400));
}

.divider {
  display: flex;
  align-items: center;
  gap: 0.4em;
  margin-inline: 5%;
  font-size: 2em;
  line-height: 0.7;
  filter: drop-shadow(0 0 0.15em var(--color-pink-400));
}

.divider::before,
.divider::after {
  content: "";
  flex: 1;
  height: 0.15em;
  background:
    radial-gradient(circle closest-side, currentColor 80%, transparent) right / 0.15em 100% no-repeat,
    linear-gradient(90deg, transparent, currentColor) left center / calc(100% - 0.4em) 2px no-repeat;
}

.divider::after {
  transform: scaleX(-1);
}

strong {
  font-weight: 750;
}

li + li {
  margin-top: 0.65em;
}

.profile .cv {
  --magic-button-primary-gradient: linear-gradient(110deg, #9339b7, #51217a 50%, #962cb2);
  --magic-button-primary-shadow: inset 0 0 14px #f4a1ff, 0 0 14px var(--color-pink-600);
  --magic-button-primary-border: var(--color-pink-50);
  justify-self: center;
  margin-top: 0.65em;
  padding-inline: 1em;
  border-radius: 0.5em;
  min-height: 2em;
  font: italic 700 1.52em / 1.15 var(--font-display);
}

@container (width < 26rem) {
  .profile {
    padding: 1.6em 7cqi;
    gap: 0.5em;
  }

  h2 {
    font-size: clamp(1.5rem, 9cqi, 2.1rem);
  }

  .profile .cv {
    font-size: clamp(1.25rem, 6.5cqi, 1.6rem);
    padding-inline: 1em;
    gap: 0.55em;
  }
}

@container (width < 18rem) {
  h2, .profile .cv {
    flex-direction: column;
    text-align: center;
    font-size: 1.125em;
  }
}
</style>
