import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  devtools: {
    enabled: false,
  },

  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  modules: ["@nuxt/scripts"],

  // Génération statique
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/"],
    },
    compressPublicAssets: true,
  },

  // Sécurité et cache
  routeRules: {
    "/**": {
      headers: {
        "Content-Security-Policy": [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'",
          "frame-ancestors 'none'",
          "form-action 'self'",
          "img-src 'self' data: https:",
          "font-src 'self'",
          "style-src 'self' 'unsafe-inline'",
          "script-src 'self' 'unsafe-inline'",
          "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
        ].join("; "),

        "Permissions-Policy":
          "camera=(), microphone=(), geolocation=()",

        "Referrer-Policy":
          "strict-origin-when-cross-origin",

        "Strict-Transport-Security":
          "max-age=31536000",

        "X-Content-Type-Options": "nosniff",

        "X-Frame-Options": "DENY",
      },
    },

    "/_nuxt/**": {
      headers: {
        "Cache-Control":
          "public, max-age=31536000, immutable",
      },
    },

    "/assets/**": {
      headers: {
        "Cache-Control":
          "public, max-age=604800, stale-while-revalidate=86400",
      },
    },

    "/illustrations/**": {
      headers: {
        "Cache-Control":
          "public, max-age=604800, stale-while-revalidate=86400",
      },
    },

    "/branding/**": {
      headers: {
        "Cache-Control": "public, max-age=86400",
      },
    },

    "/projets/**": {
      headers: {
        "Cache-Control":
          "public, max-age=604800, stale-while-revalidate=86400",
      },
    },
  },

  // Identité et référencement
  app: {
    head: {
      htmlAttrs: {
        lang: "fr-FR",
      },

      title: "Diogo Andrade – Développeur Front-end",

      meta: [
        {
          name: "description",
          content:
            "Portfolio de Diogo Andrade, développeur front-end spécialisé en Angular, Vue.js, accessibilité numérique, API NestJS/Node et déploiement Docker.",
        },
        {
          name: "robots",
          content: "index,follow",
        },
        {
          name: "author",
          content: "Diogo Andrade",
        },
        {
          name: "application-name",
          content: "Diogo Andrade",
        },
        {
          name: "apple-mobile-web-app-title",
          content: "Diogo Andrade",
        },
        {
          name: "color-scheme",
          content: "dark",
        },
        {
          name: "theme-color",
          content: "#151439",
        },

        // Open Graph
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:site_name",
          content: "Diogo Andrade",
        },
        {
          property: "og:locale",
          content: "fr_FR",
        },
        {
          property: "og:image",
          content:
            "https://diogo-andrade.org/branding/logo-da.webp",
        },

        // Twitter
        {
          name: "twitter:card",
          content: "summary",
        },
        {
          name: "twitter:image",
          content:
            "https://diogo-andrade.org/branding/logo-da.webp",
        },
      ],

      link: [
        {
          rel: "manifest",
          href: "/site.webmanifest",
        },
        {
          rel: "icon",
          href: "/favicon.ico",
          sizes: "any",
        },
        {
          rel: "apple-touch-icon",
          href: "/assets/img/apple-touch-icon.png",
        },
      ],
    },
  },
});