import type { ProjectImage, ProjectSlug } from "./projects";

export type ArticleSection = {
  id: string;
  label: string;
  title: string;
};

export type ArticleLink = {
  label: string;
  href: string;
  kind: "application" | "source" | "download";
  variant: "primary" | "secondary" | "text";
};

export type ProjectArticle = {
  subtitle: string;
  introduction: string;
  technologies: string[];
  image?: ProjectImage;
  links: ArticleLink[];
  seoTitle: string;
  seoDescription: string;
};

export const projectArticles: Record<ProjectSlug, ProjectArticle> = {
  ginku: {
    subtitle: "Consulter les transports de Besançon sur le Web et Android",
    introduction: "Ginku est une application personnelle permettant de consulter les horaires, les lignes, les arrêts et les informations de trafic du réseau de transport de Besançon.",
    technologies: ["Vue.js", "Node.js", "Capacitor", "Docker"],
    image: {
      src: "/projets/ginku/accueil-favoris-960.webp",
      srcset: "/projets/ginku/accueil-favoris-640.webp 640w, /projets/ginku/accueil-favoris-960.webp 960w, /projets/ginku/accueil-favoris-1280.webp 1280w",
      alt: "Accueil de Ginku avec la recherche et les prochains passages enregistrés en favoris",
      width: 960,
      height: 516
    },
    links: [
      { label: "Ouvrir l’application", href: "https://ginku.diogo-andrade.org", kind: "application", variant: "primary" },
      { label: "Code source", href: "https://github.com/Diogo444/Ginku", kind: "source", variant: "secondary" },
      { label: "Télécharger sur Android", href: "https://github.com/Diogo444/Ginku/releases/latest", kind: "download", variant: "text" }
    ],
    seoTitle: "Ginku : transports de Besançon sur Web et Android | Diogo Andrade",
    seoDescription: "Découvrez Ginku, mon application Vue.js et Android pour consulter les horaires, les arrêts proches et les informations du réseau de transport de Besançon."
  },
  "miam-dv": {
    subtitle: "Consulter les menus de l’internat plus simplement",
    introduction: "Miam DV est une application web que j’ai créée à partir d’un besoin rencontré dans mon quotidien à l’internat du CRDV. Elle permet de consulter les menus de la semaine depuis un téléphone ou un ordinateur, dans une interface conçue pour rester compréhensible et utilisable par des personnes malvoyantes ou non-voyantes.",
    technologies: ["Angular", "NestJS", "MySQL", "Accessibilité"],
    links: [
      { label: "Voir l’application", href: "https://miamdv.diogo-andrade.org/", kind: "application", variant: "primary" },
      { label: "Code source", href: "https://github.com/Diogo444/Miam-DV", kind: "source", variant: "secondary" }
    ],
    seoTitle: "Miam DV : menus d’internat accessibles avec Angular | Diogo Andrade",
    seoDescription: "Découvrez Miam DV, une application Angular et NestJS conçue pour consulter et administrer les menus d’un internat en tenant compte de l’accessibilité."
  },
  coursfinder: {
    subtitle: "Découvrir Elasticsearch avec mes documents de cours",
    introduction: "Un prototype local créé pour comprendre l’indexation de documents Word et la recherche plein texte avec Elasticsearch.",
    technologies: ["Elasticsearch", "Vue.js", "Node.js", "Mammoth", "Tailwind CSS", "Docker"],
    links: [
      { label: "Voir le code source sur GitHub", href: "https://github.com/Diogo444/CoursFinder", kind: "source", variant: "primary" }
    ],
    seoTitle: "CoursFinder : projet Elasticsearch et Vue.js | Diogo Andrade",
    seoDescription: "Découvrez CoursFinder, un projet expérimental créé pour apprendre Elasticsearch en indexant des cours Word et en les recherchant depuis Vue.js."
  },
  qrela: {
    subtitle: "Créer un QR code gratuitement et sans inscription",
    introduction: "Un générateur personnalisable qui fonctionne directement dans le navigateur, sans compte et sans envoyer les données saisies à un serveur.",
    technologies: ["JavaScript", "Vite", "Tailwind CSS", "qr-code-styling", "Docker"],
    image: {
      src: "/projets/qrela/contenu-960.webp",
      srcset: "/projets/qrela/contenu-640.webp 640w, /projets/qrela/contenu-960.webp 960w, /projets/qrela/contenu-1280.webp 1280w",
      alt: "Interface de Qrela avec l’aperçu d’un QR code et les options permettant de modifier son contenu.",
      width: 960,
      height: 540
    },
    links: [
      { label: "Créer un QR code", href: "https://qrela.diogo-andrade.org/", kind: "application", variant: "primary" },
      { label: "Code source", href: "https://github.com/Diogo444/Qrela", kind: "source", variant: "secondary" }
    ],
    seoTitle: "Qrela : générateur de QR code gratuit | Diogo Andrade",
    seoDescription: "Découvrez Qrela, mon générateur de QR code gratuit et personnalisable, développé en JavaScript et utilisable sans inscription ni envoi de données."
  }
};
