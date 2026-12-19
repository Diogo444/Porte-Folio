<template>
  <NuxtLink
    to="/"
    class="navbar-brand"
    aria-label="Diogo Andrade — Accueil"
  >
    <img
      src="/branding/logo-da.svg"
      alt=""
      class="navbar-brand__logo"
      width="64"
      height="64"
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

@media (width > 1100px) {
  @container (width < 46rem) {
    .navbar-brand__identity {
      display: none;
    }
  }
}

@media (max-width: 640px) {
  .navbar-brand {
    gap: 0.625rem;
  }

  .navbar-brand__logo {
    width: 3rem;
    height: 3rem;
  }

  .navbar-brand__name {
    font-size: 1.125rem;
  }

  .navbar-brand__role {
    font-size: 0.8125rem;
  }
}
</style>
