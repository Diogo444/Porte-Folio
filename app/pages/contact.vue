<script setup lang="ts">
import ContactPanel from "~/components/contact/ContactPanel.vue";
import PageHeading from "~/components/layout/PageHeading.vue";
import { email, profiles } from "~/data/contact";

const title = "Contacter Diogo Andrade – Développeur front-end";
const description =
  "Un projet web ou une opportunité ? Contactez Diogo Andrade, développeur front-end à Besançon, par e-mail ou retrouvez-le sur LinkedIn et GitHub.";
const url = useSeo(title, description);

useHead({
  script: [{
    key: "contact-structured-data",
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: title,
      description,
      url,
      inLanguage: "fr-FR",
      mainEntity: {
        "@type": "Person",
        name: "Diogo Andrade",
        jobTitle: "Développeur front-end",
        url: new URL("/", url).href,
        email,
        sameAs: Object.values(profiles)
      }
    })
  }]
});
</script>

<template>
  <div class="contact-page">
    <PageHeading
      class="contact-heading"
      title="Me contacter"
      description="Un projet, une question ou une opportunité ?"
    />
    <img
      class="contact-akari"
      src="/illustrations/akari/akari-contact.webp"
      srcset="
        /illustrations/akari/akari-contact-432.webp 432w,
        /illustrations/akari/akari-contact-648.webp 648w,
        /illustrations/akari/akari-contact-864.webp 864w,
        /illustrations/akari/akari-contact-1152.webp 1152w,
        /illustrations/akari/akari-contact.webp 1536w
      "
      sizes="
        (min-width: 64rem) and (orientation: landscape) min(43.2vw, 78dvh, 96rem),
        (min-width: 34rem) and (orientation: landscape) calc(94vw - clamp(min(22rem, 62vw), 55vw, 29rem) - 0.65rem),
        min(94vw - 1.88rem, 27rem)
      "
      width="1536"
      height="1024"
      alt=""
      fetchpriority="high"
      decoding="async"
    >
    <ContactPanel class="contact-details" />
  </div>
</template>

<style scoped>
.contact-page {
  container-type: inline-size;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  align-content: center;
  padding: 1rem var(--layout-padding);
  font-family: var(--font-sans);
}

.contact-heading {
  --collection-title-size: clamp(2.25rem, 11vw, 5rem);
  text-align: center;
  min-width: 0;
}

.contact-heading :deep(.collection-title) {
  align-items: center;
  gap: 0.32em;
  line-height: 0.95;
  letter-spacing: var(--tracking-display);
}

.contact-heading :deep(.collection-title__star) {
  font-size: 0.55em;
}

.contact-heading :deep(.collection-description) {
  margin-top: 0.15em;
  font: 600 clamp(1.125rem, 2vw, 4rem) / 1.25 var(--font-sans);
  color: var(--color-moonlight);
}

.contact-akari {
  width: min(94%, 27rem);
  margin-top: 0.75rem;
  align-self: end;
  pointer-events: none;
  user-select: none;
}

.contact-details {
  width: min(100%, 37.5rem);
}

/* Garder deux lignes équilibrées pendant le chargement de Nunito Sans. */
@container (width < 27rem) {
  .contact-heading :deep(.collection-description) {
    max-width: 18em;
    margin-inline: auto;
  }
}

@container (width < 16rem) {
  .contact-heading {
    --collection-title-size: min(2rem, 21cqi);
  }

  .contact-heading :deep(.collection-title__star) {
    display: none;
  }
}

@media (34rem <= width < 64rem) and (orientation: landscape) {
  .contact-page {
    grid-template-columns: minmax(0, 1fr) clamp(min(22rem, 62vw), 55vw, 29rem);
    align-items: center;
    gap: 0.65rem;
    padding: 0.6rem var(--layout-padding) 1rem;
  }

  .contact-heading {
    --collection-title-size: clamp(2.25rem, 9dvh, 4rem);
    grid-column: 1 / -1;
  }

  .contact-akari {
    align-self: center;
    width: 100%;
    margin-top: 0;
  }

  /* Laisser toute la largeur à la carte quand le texte est agrandi. */
  @container (width < 26rem) {
    .contact-akari {
      grid-column: 1 / -1;
      width: 40vw;
    }

    .contact-details {
      grid-column: 1 / -1;
    }
  }
}

@media (width >= 64rem) and (orientation: landscape) {
  .contact-page {
    grid-template-columns: 46.4% minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    row-gap: 2.4dvh;
    /* Le garde-corps du décor se situe à 80 % de la hauteur de l’écran. */
    padding: 1dvh 0 max(1rem, min(20dvh - 3rem, 100dvh - 35rem));
    align-items: start;
  }

  .contact-heading {
    --collection-title-size: clamp(4rem, min(6.25vw, 11dvh), 13rem);
    grid-column: 1 / -1;
    max-width: 74%;
  }

  .contact-heading :deep(.collection-description) {
    margin-top: 0;
  }

  .contact-akari {
    justify-self: end;
    width: min(93%, 78dvh, 96rem);
    margin-top: 0;
    translate: 4% 2%;
  }

  .contact-details {
    place-self: center start;
    margin-bottom: 4.5dvh;
    width: clamp(28rem, min(38vw, 63.5dvh), 75rem);
    max-width: 96%;
  }
}

@media (forced-colors: active) {
  .contact-page {
    background: Canvas;
  }
}
</style>
