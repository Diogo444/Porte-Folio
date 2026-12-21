<script setup lang="ts">
import LegalDocument from "~/components/legal/LegalDocument.vue";
import { legalInfo, siteIdentity } from "~/data/legal";

const url = useSeo(
  "Politique de confidentialité – Diogo Andrade",
  "Politique de confidentialité de diogo-andrade.org : hébergement Cloudflare, données de contact, stockage local, sécurité et droits RGPD."
);

useHead({
  script: [{
    key: "privacy-breadcrumbs",
    type: "application/ld+json",
    textContent: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: new URL("/", url).href },
        { "@type": "ListItem", position: 2, name: "Politique de confidentialité", item: url }
      ]
    })
  }]
});
</script>

<template>
  <LegalDocument
    title="Politique de confidentialité"
    description="Comment le site diogo-andrade.org traite et protège vos informations"
    :updated-at="legalInfo.updatedAt"
  >
    <section aria-labelledby="introduction">
      <h2 id="introduction">Introduction</h2>
      <p>
        La présente politique de confidentialité décrit comment le site <strong>diogo-andrade.org</strong>
        traite et protège les informations des visiteurs. Elle s’applique au portfolio et à ses pages,
        mais pas aux sites externes accessibles depuis les liens présents sur le site.
      </p>
    </section>

    <section aria-labelledby="responsable-traitement">
      <h2 id="responsable-traitement">Responsable du traitement</h2>
      <dl>
        <div>
          <dt>Nom</dt>
          <dd>{{ siteIdentity.name }}</dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a :href="`mailto:${siteIdentity.email}`">{{ siteIdentity.email }}</a>
          </dd>
        </div>
        <div>
          <dt>Site web</dt>
          <dd>{{ siteIdentity.siteUrl }}</dd>
        </div>
      </dl>
      <p>
        Pour toute question relative à la protection de vos données personnelles, vous pouvez me contacter
        à l’adresse e-mail indiquée ci-dessus.
      </p>
    </section>

    <section aria-labelledby="donnees-traitees">
      <h2 id="donnees-traitees">Données traitées</h2>
      <p>
        Ce site ne comporte ni compte utilisateur, ni formulaire de contact, ni espace de paiement,
        ni outil de mesure d’audience.
      </p>

      <h3>Données de contact</h3>
      <p>
        Si vous choisissez de me contacter par e-mail, vous me fournissez volontairement votre adresse
        e-mail et les informations contenues dans votre message. Ces données sont utilisées uniquement
        pour répondre à votre demande.
      </p>

      <h3>Journaux techniques d’hébergement</h3>
      <p>
        Le site est hébergé avec <strong>Cloudflare Workers</strong>. Lorsqu’une page ou une ressource est demandée,
        Cloudflare peut traiter des données techniques telles que l’adresse IP, la date et l’heure de la requête,
        l’URL demandée, le site référent, le type de navigateur et des informations utiles à la détection d’abus.
      </p>
      <p>
        Ce traitement sert à distribuer le site, prévenir les attaques, diagnostiquer les erreurs et maintenir
        le service disponible. Il repose sur mon intérêt légitime à exploiter un site fiable et sécurisé.
        Cloudflare agit comme prestataire technique et traite ces informations conformément à ses propres
        engagements contractuels et à sa
        <a :href="legalInfo.host.privacyUrl" target="_blank" rel="noopener noreferrer">
          politique de confidentialité<span class="sr-only"> (nouvel onglet)</span>
        </a>.
      </p>
    </section>

    <section aria-labelledby="stockage-local">
      <h2 id="stockage-local">Stockage local</h2>
      <p>
        Des préférences techniques d’affichage peuvent être mémorisées localement dans votre navigateur
        (<code>localStorage</code>) afin d’améliorer le confort de navigation. Ces informations restent
        sur votre appareil et ne sont pas transmises à des tiers.
      </p>
    </section>

    <section aria-labelledby="vos-droits">
      <h2 id="vos-droits">Vos droits</h2>
      <p>Conformément au RGPD, vous disposez des droits suivants concernant vos données personnelles :</p>
      <ul>
        <li><strong>Droit d’accès</strong> : demander à connaître les données vous concernant.</li>
        <li><strong>Droit de rectification</strong> : demander la correction de données inexactes.</li>
        <li><strong>Droit à l’effacement</strong> : demander la suppression de vos données.</li>
        <li><strong>Droit à la limitation</strong> : demander la suspension temporaire de certains traitements.</li>
        <li><strong>Droit d’opposition</strong> : vous opposer au traitement de vos données.</li>
        <li><strong>Droit à la portabilité</strong> : recevoir les données concernées dans un format lisible, lorsque ce droit s’applique.</li>
        <li><strong>Droit de retirer votre consentement</strong> : à tout moment et sans effet rétroactif.</li>
      </ul>
      <p>
        Pour exercer ces droits, contactez-moi à l’adresse :
        <a :href="`mailto:${siteIdentity.email}`">{{ siteIdentity.email }}</a>.
      </p>
      <p>
        Si vous estimez que vos droits ne sont pas respectés, vous pouvez également adresser une réclamation à la
        <a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">
          CNIL<span class="sr-only"> (nouvel onglet)</span>
        </a>.
      </p>
    </section>

    <section aria-labelledby="securite-conservation">
      <h2 id="securite-conservation">Sécurité et conservation</h2>
      <p>
        Le site est distribué en HTTPS et bénéficie des mécanismes de sécurité de Cloudflare. Les messages reçus
        par e-mail sont conservés uniquement pendant la durée nécessaire au traitement de l’échange et à son suivi.
        Les préférences locales restent dans votre navigateur jusqu’à leur modification ou leur suppression.
        La durée de conservation applicable aux journaux techniques de Cloudflare dépend de la configuration
        de ce service et de sa politique de conservation.
      </p>
    </section>

    <section aria-labelledby="contact-confidentialite">
      <h2 id="contact-confidentialite">Contact</h2>
      <p>Pour toute question concernant cette politique de confidentialité :</p>
      <ul>
        <li>
          <strong>E-mail :</strong>
          <a :href="`mailto:${siteIdentity.email}`">{{ siteIdentity.email }}</a>
        </li>
        <li>
          <strong>Page de contact :</strong>
          <NuxtLink to="/contact" prefetch-on="interaction">diogo-andrade.org/contact</NuxtLink>
        </li>
      </ul>
    </section>
  </LegalDocument>
</template>
