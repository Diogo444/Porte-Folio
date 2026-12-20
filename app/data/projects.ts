export type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  to: string;
  color: "pink" | "blue" | "cyan" | "gold";
};

export const projects: Project[] = [
  {
    title: "Ginku",
    description: "Horaires et itinéraires de transport à Besançon.",
    technologies: ["Vue.js", "Node.js"],
    image: {
      src: "/assets/img/project-ginku.webp",
      alt: "Horaires des prochains passages à l’arrêt UFR Santé dans Ginku",
      width: 1918,
      height: 975
    },
    to: "https://github.com/Diogo444/Ginku",
    color: "pink"
  },
  {
    title: "Miam DV",
    description: "Des menus scolaires accessibles à tous.",
    technologies: ["Angular", "NestJS"],
    image: {
      src: "/assets/img/project-miam-dv.webp",
      alt: "Page de Miam DV présentant les menus de la semaine",
      width: 1375,
      height: 1600
    },
    to: "https://github.com/Diogo444/Miam-DV",
    color: "blue"
  },
  {
    title: "CoursFinder",
    description: "Une expérimentation autour de la recherche dans mes cours.",
    technologies: ["Vue.js", "Elasticsearch"],
    image: {
      src: "/assets/img/project-coursfinder.png",
      alt: "Résultats de recherche dans les documents de cours avec CoursFinder",
      width: 1919,
      height: 937
    },
    to: "https://github.com/Diogo444/CoursFinder",
    color: "cyan"
  },
  {
    title: "Qrela",
    description: "Des QR codes personnalisables, gratuits et sans inscription.",
    technologies: ["JavaScript", "Tailwind CSS"],
    image: {
      src: "/assets/img/project-qrela.webp",
      alt: "Interface de personnalisation de QR code et aperçu en temps réel dans Qrela",
      width: 1909,
      height: 938
    },
    to: "https://github.com/Diogo444/Qrela",
    color: "gold"
  }
];
