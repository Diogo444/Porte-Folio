export type Experience = {
  organization: string;
  contract: "CDD" | "Stage";
  role: string;
  city: string;
  period: string;
  description: string;
};

export const experiences: Experience[] = [
  {
    organization: "Wooplee SAS",
    contract: "CDD",
    role: "Développeur web / IA",
    city: "Besançon",
    period: "Du 13 au 31 juillet 2026",
    description:
      "Création d’un agent IA connecté à OpenAI et d’un serveur MCP pour administrer WordPress, avec gestion sécurisée des accès et développement d’un assistant dédié à la configuration de formulaires ACF."
  },
  {
    organization: "Wooplee SAS",
    contract: "Stage",
    role: "Développeur WordPress",
    city: "Besançon",
    period: "Du 18 mai au 3 juillet 2026",
    description:
      "Conception de widgets Elementor accessibles et personnalisables, intégrés dans un plugin WordPress interne afin de standardiser leur architecture et faciliter leur réutilisation sur différents projets."
  },
  {
    organization: "Amphenol FCI",
    contract: "Stage",
    role: "Développeur web full-stack",
    city: "Besançon",
    period: "Du 20 mai au 3 juillet 2025",
    description:
      "Développement d’une application de gestion de signatures e-mail avec Angular et Node.js, authentification via Active Directory/LDAP, personnalisation des signatures et gestion des administrateurs."
  },
  {
    organization: "Amphenol FCI",
    contract: "Stage",
    role: "Développeur web full-stack",
    city: "Besançon",
    period: "Du 2 décembre 2024 au 24 janvier 2025",
    description:
      "Développement d’une application de traçabilité avec Angular et Node.js, import de données Excel, API, moteur de recherche, affichage dynamique et export des résultats."
  },
  {
    organization: "IDEE Numérique",
    contract: "Stage",
    role: "Développeur web full-stack",
    city: "Besançon",
    period: "Du 29 avril au 24 mai 2024",
    description:
      "Développement et amélioration d’une application web sous Symfony avec authentification, administration, gestion de base de données et affichage dynamique des données."
  },
  {
    organization: "Club Arcade",
    contract: "Stage",
    role: "Développeur web",
    city: "Besançon",
    period: "Du 8 janvier au 2 février 2024",
    description:
      "Création de deux sites web pour Fight Academy et Startup Weekend avec HTML, CSS, JavaScript, PHP, Bootstrap et MariaDB."
  },
  {
    organization: "Lycées Pasteur, Condé et Simone Veil",
    contract: "Stage",
    role: "Technicien informatique et réseaux",
    city: "Besançon",
    period: "Du 29 mai au 26 juin 2023",
    description:
      "Maintenance et déploiement de postes Windows, assistance utilisateurs et création de scripts PowerShell et AutoIt pour automatiser des tâches d’administration."
  },
  {
    organization: "FABLAB",
    contract: "Stage",
    role: "Prototypage numérique",
    city: "Besançon",
    period: "Du 7 au 12 février 2022",
    description:
      "Conception d’une coque de téléphone en modélisation 3D et réalisation d’un prototype connecté avec ESP32 permettant de faire sonner un smartphone à distance via Bluetooth."
  }
];
