<script setup lang="ts">
import LegalDocument from "~/components/legal/LegalDocument.vue";
import { legalInfo, siteIdentity } from "~/data/legal";

useSeo(
  "Accessibilité numérique – Diogo Andrade",
  "Engagement d’accessibilité numérique du portfolio de Diogo Andrade : navigation clavier, lecteur d’écran NVDA, contrastes et contact."
);
</script>

<template>
  <LegalDocument
    title="Accessibilité"
    description="Notre engagement pour un Web qui n’oublie personne"
    :updated-at="legalInfo.updatedAt"
  >
    <section aria-labelledby="demarche-a11y">
      <h2 id="demarche-a11y">1. Démarche d’accessibilité</h2>
      <p>
        L’accessibilité numérique est au cœur de la conception de ce portfolio. Malvoyant et
        sensible aux usages des technologies d’assistance, j’ai conçu chaque page pour rester
        compréhensible et utilisable sans souris, au zoom et avec un lecteur d’écran.
      </p>
    </section>

    <section aria-labelledby="fonctionnalites-a11y">
      <h2 id="fonctionnalites-a11y">2. Dispositifs mis en place</h2>
      <ul>
        <li>Lien d’évitement « Aller au contenu principal » dès le début de chaque page.</li>
        <li>Structure sémantique (repères <code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>) et hiérarchie de titres cohérente.</li>
        <li>Annonce des changements de page aux lecteurs d’écran et gestion du focus après navigation.</li>
        <li>Navigation complète au clavier avec indicateurs de focus visibles (<code>:focus-visible</code>).</li>
        <li>Respect des préférences système : réduction des animations (<code>prefers-reduced-motion</code>) et mode contrastes élevés (<code>forced-colors</code>).</li>
        <li>Vérification manuelle avec le lecteur d’écran NVDA et à fort agrandissement typographique.</li>
      </ul>
    </section>

    <section aria-labelledby="statut-a11y">
      <h2 id="statut-a11y">3. État et amélioration continue</h2>
      <p>
        Ce portfolio est un site personnel développé en amélioration continue en s’appuyant sur les
        bonnes pratiques du RGAA et des WCAG. Aucun audit formel par un tiers n’ayant été réalisé à
        ce jour, il n’est pas revendiqué comme certifié « totalement conforme ».
      </p>
    </section>

    <section aria-labelledby="signaler-probleme">
      <h2 id="signaler-probleme">4. Signaler un obstacle</h2>
      <p>
        Si vous rencontrez une difficulté d’accès à un contenu ou une fonctionnalité de ce site,
        merci de me le signaler par e-mail à
        <a :href="`mailto:${siteIdentity.email}`">{{ siteIdentity.email }}</a> ou via la
        <NuxtLink to="/contact/" prefetch-on="interaction">page Contact</NuxtLink>.
        Je m’engage à vous répondre rapidement et à corriger le problème identifié.
      </p>
    </section>
  </LegalDocument>
</template>
