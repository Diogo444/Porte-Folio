import { CodeXml, Layers, Mail, UserRound } from "lucide-vue-next";

export const sections = [
  {
    label: "Projets",
    to: "/projets/",
    icon: Layers,
    card: {
      title: "Mes projets",
      description: "Mes créations, mes défis et leurs histoires",
      color: "pink"
    }
  },
  {
    label: "Compétences",
    to: "/competences/",
    icon: CodeXml,
    card: {
      title: "Mes compétences",
      description: "Mes technologies et expertises",
      color: "blue"
    }
  },
  {
    label: "Parcours",
    to: "/parcours/",
    icon: UserRound,
    card: {
      title: "Mon parcours",
      description: "Ma formation, mes expériences et mes engagements",
      color: "cyan"
    }
  },
  {
    label: "Contact",
    to: "/contact/",
    icon: Mail,
    card: {
      title: "Me contacter",
      description: "Discutons de vos projets et opportunités",
      color: "gold"
    }
  }
] as const;
