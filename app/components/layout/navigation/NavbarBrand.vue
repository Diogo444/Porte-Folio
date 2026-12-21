<template>
  <NuxtLink
    to="/"
    class="navbar-brand"
    prefetch-on="interaction"
  >
    <span class="sr-only">Accueil – </span>
    <img
      src="/branding/logo-da.svg"
      alt=""
      class="navbar-brand__logo"
      width="100"
      height="90"
    />

    <div class="navbar-brand__identity">
      <span class="navbar-brand__name">
        Diogo Andrade
      </span>

      <span class="navbar-brand__role">
        Développeur Front-end
      </span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.navbar-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.875rem;

  text-decoration: none;
  color: var(--color-text-primary);
}

.navbar-brand__logo {
  width: calc(var(--navbar-height) - 0.5rem);
  height: auto;
  object-fit: contain;
  flex-shrink: 0;

  filter: drop-shadow(
    0 0 8px var(--color-pink-600)
  );
}

.navbar-brand__identity {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.navbar-brand__name {
  font-family: var(--font-sans);
  font-size: 1.375rem;
  font-weight: 700;
}

.navbar-brand__role {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

@container (width < 69rem) {
  .navbar-brand {
    justify-self: start;
    gap: 0.675rem;
  }

  .navbar-brand__logo {
    width: clamp(2.625rem, min(9cqi, 6.5dvh), 5rem);
  }

  .navbar-brand__identity {
    padding-inline-start: 0.675rem;
    border-inline-start: 1px solid var(--navbar-border);
  }

  .navbar-brand__name {
    font-size: clamp(1rem, min(3.25cqi, 2.9dvh), 1.875rem);
  }

  .navbar-brand__role {
    font-size: clamp(0.75rem, min(2.25cqi, 2dvh), 1.25rem);
  }
}

@container (width < 17rem) {
  .navbar-brand__identity {
    display: none;
  }
}
</style>
