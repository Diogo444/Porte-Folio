export type ProjectSlug = "ginku" | "miam-dv" | "coursfinder" | "qrela";

export type ProjectImage = {
  src: string;
  srcset: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: ProjectSlug;
  title: string;
  description: string;
  technologies: string[];
  image: ProjectImage;
  to: string;
  color: "pink" | "blue" | "cyan" | "gold";
};

export const projects: Project[] = [
  {
    slug: "ginku",
    title: "Ginku",
    description: "Horaires et itinéraires de transport à Besançon.",
    technologies: ["Vue.js", "Node.js"],
    image: {
      src: "/assets/img/previews/ginku-640.webp",
      srcset: "/assets/img/previews/ginku-480.webp 480w, /assets/img/previews/ginku-640.webp 640w, /assets/img/previews/ginku-960.webp 960w",
      alt: "Horaires des prochains passages à l’arrêt UFR Santé dans Ginku",
      width: 640,
      height: 325
    },
    to: "/projects/ginku/",
    color: "pink"
  },
  {
    slug: "miam-dv",
    title: "Miam DV",
    description: "Des menus scolaires accessibles à tous.",
    technologies: ["Angular", "NestJS"],
    image: {
      src: "/assets/img/previews/miam-dv-640.webp",
      srcset: "/assets/img/previews/miam-dv-480.webp 480w, /assets/img/previews/miam-dv-640.webp 640w, /assets/img/previews/miam-dv-960.webp 960w",
      alt: "Page de Miam DV présentant les menus de la semaine",
      width: 640,
      height: 400
    },
    to: "/projects/miam-dv/",
    color: "blue"
  },
  {
    slug: "coursfinder",
    title: "CoursFinder",
    description: "Une expérimentation autour de la recherche dans mes cours.",
    technologies: ["Vue.js", "Elasticsearch"],
    image: {
      src: "/assets/img/previews/coursfinder-640.webp",
      srcset: "/assets/img/previews/coursfinder-480.webp 480w, /assets/img/previews/coursfinder-640.webp 640w, /assets/img/previews/coursfinder-960.webp 960w",
      alt: "Résultats de recherche dans les documents de cours avec CoursFinder",
      width: 640,
      height: 312
    },
    to: "/projects/coursfinder/",
    color: "cyan"
  },
  {
    slug: "qrela",
    title: "Qrela",
    description: "Des QR codes personnalisables, gratuits et sans inscription.",
    technologies: ["JavaScript", "Tailwind CSS"],
    image: {
      src: "/assets/img/previews/qrela-640.webp",
      srcset: "/assets/img/previews/qrela-480.webp 480w, /assets/img/previews/qrela-640.webp 640w, /assets/img/previews/qrela-960.webp 960w",
      alt: "Interface de personnalisation de QR code et aperçu en temps réel dans Qrela",
      width: 640,
      height: 314
    },
    to: "/projects/qrela/",
    color: "gold"
  }
];
