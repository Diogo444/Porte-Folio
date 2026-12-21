<script setup lang="ts">
import LegalDocument from "~/components/legal/LegalDocument.vue";
import { legalInfo, siteIdentity } from "~/data/legal";

useSeo(
  "Politique de confidentialité – Diogo Andrade",
  "Politique de confidentialité et gestion des données personnelles sur le portfolio de Diogo Andrade (RGPD)."
);

useSeoMeta({
  robots: "noindex, follow"
});
</script>

<template>
  <LegalDocument
    title="Confidentialité"
    description="Protection des données personnelles et respect de votre vie privée"
    :updated-at="legalInfo.updatedAt"
  >
    <section aria-labelledby="collecte-donnees">
      <h2 id="collecte-donnees">1. Données collectées</h2>
      <p>
        Ce portfolio est un site vitrine statique. Aucun formulaire d’inscription, compte
        utilisateur ou base de données ne collecte automatiquement vos informations personnelles
        lors de votre visite.
      </p>
      <p>
        Les seules données personnelles susceptibles d’être traitées sont celles que vous choisissez
        de transmettre volontairement en envoyant un e-mail à
        <a :href="`mailto:${siteIdentity.email}`">{{ siteIdentity.email }}</a> (adresse e-mail,
        nom et contenu de votre message).
      </p>
    </section>

    <section aria-labelledby="finalite-conservation">
      <h2 id="finalite-conservation">2. Finalité et durée de conservation</h2>
      <p>
        Vos échanges par courrier électronique sont utilisés uniquement pour répondre à vos demandes
        professionnelles (projets, opportunités, retours d’accessibilité) et ne sont jamais cédés
        ni vendus à des tiers. Ils sont conservés uniquement pendant la durée nécessaire au suivi
        de la correspondance.
      </p>
    </section>

    <section aria-labelledby="cookies-stockage">
      <h2 id="cookies-stockage">3. Cookies et stockage local</h2>
      <p>
        Ce site n’utilise pas de cookies publicitaires ni de pistage commercial. Des préférences
        techniques d’affichage peuvent être mémorisées localement dans votre navigateur
        (<code>localStorage</code>) afin d’améliorer votre confort de navigation et restent
        entièrement sous votre contrôle.
      </p>
    </section>

    <section aria-labelledby="droits-rgpd">
      <h2 id="droits-rgpd">4. Vos droits (RGPD)</h2>
      <p>
        Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi
        Informatique et Libertés, vous disposez des droits d’accès, de rectification, d’effacement,
        de limitation et d’opposition concernant les données vous concernant.
      </p>
      <p>
        Pour exercer ces droits, écrivez à
        <a :href="`mailto:${siteIdentity.email}`">{{ siteIdentity.email }}</a>. Vous disposez
        également du droit d’introduire une réclamation auprès de la
        <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
          CNIL<span class="sr-only"> (nouvel onglet)</span>
        </a>.
      </p>
    </section>
  </LegalDocument>
</template>
