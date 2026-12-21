<script setup lang="ts">
import LegalDocument from "~/components/legal/LegalDocument.vue";
import { legalInfo, siteIdentity } from "~/data/legal";

useSeo(
  "Mentions légales – Diogo Andrade",
  "Mentions légales du portfolio de Diogo Andrade : éditeur du site, directeur de publication, hébergement et propriété intellectuelle."
);

useSeoMeta({
  robots: "noindex, follow"
});
</script>

<template>
  <LegalDocument
    title="Mentions légales"
    description="Informations réglementaires relatives au site diogo-andrade.org"
    :updated-at="legalInfo.updatedAt"
  >
    <section aria-labelledby="editeur">
      <h2 id="editeur">1. Éditeur du site</h2>
      <p>
        Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance
        dans l’économie numérique (LCEN), le présent site accessible à l’adresse
        <strong>{{ siteIdentity.siteUrl }}</strong> est édité par :
      </p>
      <dl>
        <div>
          <dt>Nom et prénom</dt>
          <dd>{{ legalInfo.publisher.name }}</dd>
        </div>
        <div>
          <dt>Statut</dt>
          <dd>{{ legalInfo.publisher.status }}</dd>
        </div>
        <div>
          <dt>Localisation</dt>
          <dd>{{ legalInfo.publisher.location }}</dd>
        </div>
        <div>
          <dt>Adresse e-mail</dt>
          <dd>
            <a :href="`mailto:${legalInfo.publisher.email}`">{{ legalInfo.publisher.email }}</a>
          </dd>
        </div>
        <div>
          <dt>Directeur de publication</dt>
          <dd>{{ legalInfo.publicationDirector }}</dd>
        </div>
      </dl>
    </section>

    <section aria-labelledby="hebergeur">
      <h2 id="hebergeur">2. Hébergement</h2>
      <p>Le site est hébergé par :</p>
      <dl>
        <div>
          <dt>Hébergeur</dt>
          <dd>{{ legalInfo.host.name }}</dd>
        </div>
        <div>
          <dt>Adresse</dt>
          <dd>{{ legalInfo.host.address }}</dd>
        </div>
        <div>
          <dt>Contact</dt>
          <dd>{{ legalInfo.host.contact }}</dd>
        </div>
      </dl>
    </section>

    <section aria-labelledby="propriete-intellectuelle">
      <h2 id="propriete-intellectuelle">3. Propriété intellectuelle</h2>
      <p>
        Sauf mention contraire (logos de technologies ou marques citées appartenant à leurs
        propriétaires respectifs), l’ensemble des contenus présents sur ce portfolio — textes,
        illustrations, maquettes, captures d’écran de projets et code source présenté — est la
        propriété de {{ siteIdentity.name }}.
      </p>
      <p>
        Toute reproduction, représentation, modification ou diffusion, totale ou partielle, sans
        autorisation préalable est interdite, conformément au Code de la propriété intellectuelle.
      </p>
    </section>

    <section aria-labelledby="responsabilite">
      <h2 id="responsabilite">4. Responsabilité et liens externes</h2>
      <p>
        Ce portfolio propose des liens vers des sites et dépôts externes (GitHub, LinkedIn, projets
        en ligne). {{ siteIdentity.name }} s’efforce de fournir des informations exactes et à jour,
        mais ne saurait être tenu responsable du contenu ou des politiques des sites tiers.
      </p>
    </section>
  </LegalDocument>
</template>
