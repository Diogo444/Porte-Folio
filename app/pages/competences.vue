<script setup lang="ts">
import SectionPage from "~/components/layout/SectionPage.vue";

useSeo(
  "Compétences en développement web – Diogo Andrade",
  "Mes compétences en développement front-end avec Angular, Vue.js et TypeScript, en accessibilité numérique et en intégration d’API Node.js."
);
</script>

<template>
  <SectionPage title="Mes compétences">
    <p>
      Je développe des interfaces avec Angular, Vue.js et TypeScript.
      Je prête une attention particulière à la navigation au clavier,
      à la lisibilité et à l’adaptation aux petits écrans.
    </p>
    <p>
      Pour relier ces interfaces aux données, je travaille aussi avec
      Node.js et NestJS. J’ai notamment utilisé Angular et Node.js
      pour développer une application de traçabilité.
    </p>
    <NuxtLink to="/projets" prefetch-on="interaction">Découvrir mes projets</NuxtLink>
  </SectionPage>
</template>
