<script setup lang="ts">
import LegalDocument from "~/components/legal/LegalDocument.vue";
import { legalInfo, siteIdentity } from "~/data/legal";

const url = useSeo(
  "Mentions légales – Diogo Andrade",
  "Mentions légales du site diogo-andrade.org : éditeur, hébergement, propriété intellectuelle, conditions d’utilisation et contact."
);

useHead({
  script: [{
    key: "legal-breadcrumbs",
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: new URL("/", url).href },
        { "@type": "ListItem", position: 2, name: "Mentions légales", item: url }
      ]
    })
  }]
});
</script>

<template>
  <LegalDocument
    title="Mentions légales"
    description="Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique."
  >
    <section aria-labelledby="editeur">
      <h2 id="editeur">Éditeur du site</h2>
      <p>Le présent site <strong>diogo-andrade.org</strong> est édité par :</p>
      <dl>
        <div>
          <dt>Nom</dt>
          <dd>{{ legalInfo.publisher.name }}</dd>
        </div>
        <div>
          <dt>Statut</dt>
          <dd>{{ legalInfo.publisher.status }}</dd>
        </div>
        <div>
          <dt>Adresse e-mail</dt>
          <dd>
            <a :href="`mailto:${legalInfo.publisher.email}`">{{ legalInfo.publisher.email }}</a>
          </dd>
        </div>
        <div>
          <dt>Site web</dt>
          <dd>{{ legalInfo.publisher.url }}</dd>
        </div>
      </dl>
      <p>
        Ce site est un portfolio personnel présentant mes compétences et réalisations en développement web.
        Il n’a pas vocation à exercer une activité commerciale directe.
      </p>
    </section>

    <section aria-labelledby="directeur-publication">
      <h2 id="directeur-publication">Directeur de la publication</h2>
      <p>
        Le directeur de la publication du site est <strong>{{ legalInfo.publicationDirector }}</strong>.
      </p>
      <p>
        En cette qualité, il est responsable du contenu publié sur le site et peut être contacté
        à l’adresse e-mail :
        <a :href="`mailto:${siteIdentity.email}`">{{ siteIdentity.email }}</a>.
      </p>
    </section>

    <section aria-labelledby="hebergement">
      <h2 id="hebergement">Hébergement</h2>
      <p>Le site diogo-andrade.org est hébergé par :</p>
      <dl>
        <div>
          <dt>Service</dt>
          <dd>{{ legalInfo.host.service }}</dd>
        </div>
        <div>
          <dt>Société</dt>
          <dd>{{ legalInfo.host.company }}</dd>
        </div>
        <div>
          <dt>Adresse</dt>
          <dd>{{ legalInfo.host.address }}</dd>
        </div>
        <div>
          <dt>Site web</dt>
          <dd>
            <a :href="legalInfo.host.website" target="_blank" rel="noopener noreferrer">
              {{ legalInfo.host.websiteLabel }}<span class="sr-only"> (nouvel onglet)</span>
            </a>
          </dd>
        </div>
      </dl>
      <p>
        Cloudflare distribue les pages et les ressources statiques du site depuis son réseau mondial.
        Des informations techniques liées aux requêtes peuvent être traitées pour assurer la diffusion,
        la sécurité et la disponibilité du service.
      </p>
    </section>

    <section aria-labelledby="propriete-intellectuelle">
      <h2 id="propriete-intellectuelle">Propriété intellectuelle</h2>
      <p>
        L’ensemble du contenu de ce site (textes, images, graphismes, logo, icônes, code source, etc.)
        est la propriété exclusive de {{ siteIdentity.name }}, sauf mention contraire explicite.
      </p>
      <h3>Droits d’auteur</h3>
      <p>
        Toute reproduction, représentation, modification, publication ou adaptation des éléments du site
        est interdite sans autorisation écrite préalable, sauf citation courte, usage privé ou partage via
        les fonctionnalités prévues.
      </p>
      <h3>Ressources tierces</h3>
      <ul>
        <li><strong>Nuxt</strong> : framework Vue sous licence MIT.</li>
        <li><strong>Lucide</strong> : icônes sous licence ISC.</li>
        <li><strong>Simple Icons</strong> : icônes de marques sous licence CC0 1.0.</li>
        <li><strong>Cormorant Garamond &amp; Nunito Sans</strong> : polices sous licence SIL Open Font License, hébergées localement.</li>
      </ul>
    </section>

    <section aria-labelledby="conditions-utilisation">
      <h2 id="conditions-utilisation">Conditions d’utilisation</h2>
      <p>
        L’utilisation du site diogo-andrade.org implique l’acceptation pleine et entière des conditions
        générales d’utilisation décrites ci-après.
      </p>
      <p>
        Le site est accessible gratuitement à tout utilisateur disposant d’un accès à Internet. Je m’efforce
        de maintenir le site disponible, mais ne peux garantir une disponibilité permanente.
      </p>
    </section>

    <section aria-labelledby="donnees-personnelles">
      <h2 id="donnees-personnelles">Protection des données personnelles</h2>
      <p>
        La collecte et le traitement des données personnelles sont régis par la
        <NuxtLink to="/politique-de-confidentialite" prefetch-on="interaction">
          Politique de confidentialité
        </NuxtLink>,
        conformément au Règlement Général sur la Protection des Données (RGPD).
      </p>
    </section>

    <section aria-labelledby="contact-mentions">
      <h2 id="contact-mentions">Contact</h2>
      <p>Pour toute question concernant ces mentions légales ou le site en général :</p>
      <ul>
        <li>
          <strong>E-mail :</strong>
          <a :href="`mailto:${siteIdentity.email}`">{{ siteIdentity.email }}</a>
        </li>
        <li>
          <strong>Page de contact :</strong>
          <NuxtLink to="/contact" prefetch-on="interaction">diogo-andrade.org/contact</NuxtLink>
        </li>
        <li>
          <strong>LinkedIn :</strong>
          <a :href="siteIdentity.profiles.LinkedIn" target="_blank" rel="noopener noreferrer">
            {{ siteIdentity.name }}<span class="sr-only"> (nouvel onglet)</span>
          </a>
        </li>
      </ul>
    </section>
  </LegalDocument>
</template>
