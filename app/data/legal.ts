import { email, profiles } from "./contact";

export type LegalLink = {
  label: string;
  to: string;
};

export const legalLinks: readonly LegalLink[] = [
  { label: "Mentions légales", to: "/mentions-legales" },
  { label: "Confidentialité", to: "/confidentialite" },
  { label: "Accessibilité", to: "/accessibilite" }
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
    status: "Particulier — Portfolio personnel (site non commercial)",
    location: siteIdentity.location,
    email: siteIdentity.email
  },
  publicationDirector: siteIdentity.name,
  host: {
    name: "À compléter (nom de l’hébergeur)",
    address: "À compléter (adresse postale de l’hébergeur)",
    contact: "À compléter (téléphone ou URL de contact de l’hébergeur)"
  }
} as const;
