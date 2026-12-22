import { email, profiles } from "./contact";

export type LegalLink = {
  label: string;
  to: string;
};

export const legalLinks: readonly LegalLink[] = [
  { label: "Mentions légales", to: "/mentions-legales/" },
  { label: "Politique de confidentialité", to: "/politique-de-confidentialite/" },
  { label: "Accessibilité", to: "/accessibilite/" }
];

export const siteIdentity = {
  name: "Diogo Andrade",
  role: "Développeur front-end",
  location: "Besançon, France",
  tagline: "J’imagine un Web qui n’oublie personne.",
  siteUrl: "https://diogo-andrade.org",
  email,
  profiles
} as const;

export const legalInfo = {
  updatedAt: "21 décembre 2026",
  publisher: {
    name: siteIdentity.name,
    status: "Particulier (site personnel à caractère non commercial)",
    location: siteIdentity.location,
    email: siteIdentity.email,
    url: siteIdentity.siteUrl
  },
  publicationDirector: siteIdentity.name,
  host: {
    service: "Cloudflare Workers et Cloudflare Workers Static Assets",
    company: "Cloudflare, Inc.",
    address: "101 Townsend St, San Francisco, CA 94107, États-Unis",
    website: "https://workers.cloudflare.com",
    websiteLabel: "workers.cloudflare.com",
    privacyUrl: "https://www.cloudflare.com/privacypolicy/"
  }
} as const;
