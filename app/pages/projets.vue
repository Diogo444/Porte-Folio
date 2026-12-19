<script setup lang="ts">
import SectionPage from "~/components/layout/SectionPage.vue";

useSeo(
  "Projets web et Android – Diogo Andrade",
  "Découvrez Ginku pour les transports à Besançon, CoursFinder pour rechercher des cours et Qrela pour créer des QR codes."
);
</script>

<template>
  <SectionPage title="Mes projets">
    <p>
      <a href="https://github.com/Diogo444/Ginku">Ginku</a> permet de consulter
      les transports de Besançon sur le Web et sur Android.
    </p>
    <p>
      Avec <a href="https://github.com/Diogo444/CoursFinder">CoursFinder</a>,
      j’ai utilisé Elasticsearch pour retrouver une information dans mes documents de cours.
    </p>
    <p>
      <a href="https://github.com/Diogo444/Qrela">Qrela</a> permet de créer
      gratuitement un QR code sans ouvrir de compte.
    </p>
  </SectionPage>
</template>
