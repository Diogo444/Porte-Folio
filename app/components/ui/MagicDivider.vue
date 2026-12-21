<template>
  <div class="divider" aria-hidden="true">
    <slot>✦</slot>
  </div>
</template>

<style scoped>
.divider {
  display: flex;
  align-items: center;
  gap: 0.4em;
  margin-inline: 5%;
  font-size: 2em;
  line-height: 0.7;
  filter: drop-shadow(0 0 0.15em var(--color-pink-400));
}

.divider::before,
.divider::after {
  content: "";
  flex: 1;
  height: 0.15em;
  background:
    radial-gradient(circle closest-side, currentColor 80%, transparent) right / 0.15em 100% no-repeat,
    linear-gradient(90deg, transparent, currentColor) left center / calc(100% - 0.4em) 2px no-repeat;
}

.divider::after {
  transform: scaleX(-1);
}
</style>
