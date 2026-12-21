export type Experience = {
  organization: string;
  contract: "CDD" | "Stage";
  period: string;
  description: string;
};

export const experiences: Experience[] = [
  {
    organization: "Wooplee SAS",
    contract: "CDD",
    period: "13 – 31 juillet 2026",
    description: "Un assistant IA pour administrer WordPress."
  },
  {
    organization: "Wooplee SAS",
    contract: "Stage",
    period: "18 mai – 3 juillet 2026",
    description: "Des widgets Elementor accessibles et réutilisables."
  },
  {
    organization: "Amphenol FCI",
    contract: "Stage",
    period: "20 mai – 3 juillet 2025",
    description: "Une application pour gérer les signatures e-mail."
  },
  {
    organization: "Amphenol FCI",
    contract: "Stage",
    period: "2 déc. 2024 – 24 janv. 2025",
    description: "Un outil de traçabilité avec import de fichiers Excel."
  },
  {
    organization: "IDEE Numérique",
    contract: "Stage",
    period: "29 avril – 24 mai 2024",
    description: "Connexion et administration d’une application Symfony."
  },
  {
    organization: "Club Arcade",
    contract: "Stage",
    period: "8 janvier – 2 février 2024",
    description: "Deux sites web pour Fight Academy et Startup Weekend."
  },
  {
    organization: "Lycées Pasteur, Condé et Simone Veil",
    contract: "Stage",
    period: "29 mai – 26 juin 2023",
    description: "Déploiement de postes Windows et assistance aux utilisateurs."
  },
  {
    organization: "FABLAB",
    contract: "Stage",
    period: "7 – 12 février 2022",
    description: "Un prototype Bluetooth pour faire sonner un téléphone."
  }
];
