<script setup lang="ts">
import { ExternalLink, Mail, Send } from "lucide-vue-next";
import { siGithub } from "simple-icons";
import MagicButton from "~/components/ui/MagicButton.vue";
import MagicDivider from "~/components/ui/MagicDivider.vue";
import ProjectPanel from "~/components/ui/ProjectPanel.vue";
import TechnologyIcon from "~/components/ui/TechnologyIcon.vue";
import { email, profiles } from "~/data/contact";
</script>

<template>
  <ProjectPanel class="contact-panel" color="blue" stars="corners">
    <div class="contact-card">
      <Mail class="envelope" :stroke-width="1.25" aria-hidden="true" />
      <p class="email">{{ email }}</p>

      <MagicButton class="send" :to="`mailto:${email}`">
        <Send :stroke-width="1.5" aria-hidden="true" />
        <span>M’envoyer un e-mail</span>
      </MagicButton>

      <MagicDivider class="separator">
        <img src="~/assets/illustrations/losange.svg" width="40" height="56" alt="">
      </MagicDivider>

      <h2>Retrouve-moi aussi sur</h2>
      <div class="profiles">
        <MagicButton
          v-for="(href, name) in profiles"
          :key="name"
          variant="secondary"
          class="profile-link"
          :to="href"
          target="_blank"
          rel="noopener noreferrer"
        >
          <TechnologyIcon v-if="name === 'GitHub'" :icon="siGithub" />
          <span v-else class="linkedin" aria-hidden="true">in</span>
          <span>{{ name }}<span class="sr-only"> (nouvel onglet)</span></span>
          <ExternalLink :stroke-width="1.6" aria-hidden="true" />
        </MagicButton>
      </div>
    </div>
  </ProjectPanel>
</template>

<style scoped>
.contact-panel.project-panel {
  --glass: #221d5c;
  --light: #b68bff;
  --panel-star-size: clamp(1.5rem, 6cqi, 2.5rem);
}

.contact-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  align-content: center;
  padding: 3cqi 5cqi 7.5cqi;
  text-align: center;
  overflow-wrap: anywhere;
  font-size: clamp(1rem, 4.5cqi, 1.875rem);
  line-height: 1.25;
  text-shadow: 0 1px 3px var(--color-night-950);
}

.envelope {
  width: 16cqi;
  scale: 1.2 1;
  height: 13cqi;
  filter: drop-shadow(0 0 0.25em var(--color-purple-400));
}

.email {
  font-size: 1.17em;
  font-weight: 800;
}

.contact-card .send {
  --magic-button-primary-gradient: linear-gradient(110deg, #8423a3, #481771, #8524aa);
  --magic-button-primary-shadow: inset 0 0 16px #ec89ff, 0 0 14px var(--color-pink-600);
  --magic-button-primary-border: var(--color-pink-50);
  margin-top: 4cqi;
  width: 92%;
  min-height: max(2.75rem, 10.5cqi);
  padding: 0.2em 0.5em;
  gap: 0.55em;
  font: italic 700 1.3em / 1.1 var(--font-display);
  border-radius: 0.5em;
}

.send svg {
  width: 1.1em;
  height: auto;
}

.contact-card .separator {
  width: 84%;
  gap: 0.25em;
  margin-block: 2.5cqi 0;
  font-size: 1.5em;
}

.separator img {
  width: 5.2cqi;
  height: auto;
}

h2 {
  font: italic 700 1.6em / 1.2 var(--font-display);
  letter-spacing: var(--tracking-display);
  text-shadow: 0 0 0.35em var(--color-purple-400);
}

.profiles {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6em;
  margin-top: 3cqi;
}

.profiles .profile-link {
  min-height: max(2.75rem, 10cqi);
  padding: 0.25em 0.75em;
  border-radius: 0.55em;
  border-color: var(--color-purple-50);
  background: var(--color-night-800);
  font-size: 1em;
}

.profile-link svg {
  width: 1.5em;
  height: auto;
}

.profile-link .lucide-external-link {
  width: 1em;
}

.linkedin {
  flex: none;
  padding-top: 0.1em;
  width: 1.25em;
  height: 1.25em;
  border-radius: 0.15em;
  background: #0a66c2;
  font: 800 1.2em / 1 Arial, sans-serif;
  color: white;
}

@container (width < 24rem) {
  .contact-card {
    padding-block: 1.5rem 2rem;
  }

  .email {
    font-size: 1em;
  }

  .contact-card .send {
    width: 100%;
    margin-top: 1rem;
  }

  .contact-card .separator {
    margin-block: 0.75rem 0.25rem;
  }

  .profiles {
    grid-template-columns: minmax(0, 1fr);
  }
}

@container (width < 14rem) {
  .profiles .profile-link {
    gap: 0.35em;
    padding-inline: 0.25em;
  }

  .profile-link .lucide-external-link {
    display: none;
  }

  .contact-card .send {
    flex-direction: column;
  }
}
</style>
