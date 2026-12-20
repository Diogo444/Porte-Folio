import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  devtools: {
    enabled: false,
  },

  css: ["~/assets/css/main.css"],

  features: {
    inlineStyles: true,
  },

  vite: {
    plugins: [tailwindcss()],
  },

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

    "/projets/ginku/**": {
      headers: {
        "Cache-Control": "public, max-age=604800, stale-while-revalidate=86400",
      },
    },

    "/projets/qrela/**": {
      headers: {
        "Cache-Control": "public, max-age=604800, stale-while-revalidate=86400",
      },
    },

    "/branding/**": {
      headers: {
        "Cache-Control": "public, max-age=86400",
      },
    },

    "/_nuxt/builds/latest.json": {
      headers: { "Cache-Control": "no-cache" },
    },
  },

  // Identité et référencement
  app: {
    head: {
      htmlAttrs: {
        lang: "fr-FR",
      },

      meta: [
        { name: "author", content: "Diogo Andrade" },
        { name: "application-name", content: "Diogo Andrade" },
        { name: "apple-mobile-web-app-title", content: "Diogo Andrade" },
        { name: "color-scheme", content: "dark" },
        { name: "theme-color", content: "#151439" },
      ],

      link: [
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "icon", href: "/branding/logo-da.svg", type: "image/svg+xml" },
        { rel: "apple-touch-icon", href: "/assets/img/apple-touch-icon.png" },
      ],
    },
  },
});
