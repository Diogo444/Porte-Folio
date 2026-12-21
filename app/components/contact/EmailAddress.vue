<script setup lang="ts">
import { Check, Copy } from "lucide-vue-next";

const props = defineProps<{ email: string }>();
const address = useTemplateRef("address");
const feedback = ref<"copied" | "manual" | null>(null);
let timer: ReturnType<typeof setTimeout>;

async function copyAddress() {
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(props.email);
    feedback.value = "copied";
  } catch {
    // L’adresse reste copiable si le navigateur bloque le presse-papiers.
    if (address.value) window.getSelection()?.selectAllChildren(address.value);
    feedback.value = "manual";
  }

  timer = setTimeout(() => {
    feedback.value = null;
  }, feedback.value === "copied" ? 3000 : 7000);
}

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="email">
    <span ref="address" class="address">{{ email }}</span>
    <button
      type="button"
      aria-label="Copier l’adresse e-mail"
      title="Copier l’adresse e-mail"
      @click="copyAddress"
    >
      <Check v-if="feedback === 'copied'" aria-hidden="true" />
      <Copy v-else aria-hidden="true" :stroke-width="1.5" />
    </button>
    <span role="status" class="feedback">
      <template v-if="feedback === 'copied'">Adresse copiée !</template>
      <template v-else-if="feedback === 'manual'">Copie automatique impossible. Copie l’adresse manuellement.</template>
    </span>
  </div>
</template>

<style scoped>
.email {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  max-width: 100%;
  font-size: 1.17em;
  font-weight: 800;
}

.address {
  user-select: all;
}

button {
  display: grid;
  place-items: center;
  flex: none;
  width: max(44px, 1.25em);
  height: max(44px, 1.25em);
  margin-block: -0.3em;
  border-radius: 0.35em;
}

button:hover, button:focus-visible {
  background: var(--color-purple-600);
}

svg {
  width: max(1.375rem, 1em);
  height: auto;
}

.feedback {
  position: absolute;
  bottom: calc(100% + 0.5rem);
  font-size: max(1rem, 0.65em);
  font-weight: 700;
}

.feedback:not(:empty) {
  padding: 0.45em 0.8em;
  border-radius: 0.5rem;
  background: var(--color-night-950);
  box-shadow: 0 0 10px var(--color-purple-400);
}

@container (width < 24rem) {
  .email {
    font-size: 1em;
    gap: 0.25em;
    margin-top: 0.45em;
  }
}

@container (width < 19rem) {
  .email {
    flex-direction: column;
    gap: 0.5rem;
  }

  .feedback:not(:empty) {
    position: static;
  }
}
</style>
