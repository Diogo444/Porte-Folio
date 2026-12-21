<script setup lang="ts">
import type { SimpleIcon } from "simple-icons";

withDefaults(defineProps<{
  icon: SimpleIcon;
  size?: number | string;
  color?: string;
}>(), {
  size: 24,
  color: "currentColor"
});
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    :fill="color"
    aria-hidden="true"
  >
    <path :d="icon.path" />
  </svg>
</template>
