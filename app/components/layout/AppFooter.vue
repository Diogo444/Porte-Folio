<template>
  <footer class="app-footer">
    <p>
      © {{ new Date().getFullYear() }} Diogo Andrade
    </p>
  </footer>
</template>

<style scoped>
.app-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.75rem 1rem;

  background: var(--color-night-950);
  color: var(--color-text-secondary);

  border-top: 1px solid var(--navbar-border);

  font-size: 0.875rem;
  text-align: center;
}
</style>
