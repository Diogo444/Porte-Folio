<script setup lang="ts">
import SectionPage from "~/components/layout/SectionPage.vue";

if (import.meta.server) setResponseStatus(404);

useSeoMeta({
  title: "Page introuvable – Diogo Andrade",
  robots: "noindex"
});
</script>

<template>
  <SectionPage title="Page introuvable">
    <p>Cette adresse ne correspond à aucune page du portfolio.</p>
  </SectionPage>
</template>
