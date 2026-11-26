/* Portfolio : minimum 3 projets, présentés en Bootstrap Cards. */
import projet1 from "../assets/img/projet-1.svg";
import projet2 from "../assets/img/projet-2.svg";
import projet3 from "../assets/img/projet-3.svg";
import projet4 from "../assets/img/projet-4.svg";

export const projects = [
  {
    id: "projet-brasserie",
    title: "La Brasserie du Port",
    description:
      "Site vitrine responsive pour un restaurant : carte du menu, galerie photos et formulaire de réservation.",
    image: projet1,
    alt: "Maquette du site vitrine La Brasserie du Port",
    tags: ["HTML5", "CSS3", "Bootstrap 5"],
    repo: "https://github.com/github-john-doe",
    demo: "#",
  },
  {
    id: "projet-meteo",
    title: "MétéoApp",
    description:
      "Application météo consommant l'API OpenWeather : recherche par ville et prévisions sur cinq jours.",
    image: projet2,
    alt: "Maquette de l'application météo MétéoApp",
    tags: ["React", "API REST", "Bootstrap 5"],
    repo: "https://github.com/github-john-doe",
    demo: "#",
  },
  {
    id: "projet-portfolio",
    title: "Portfolio d'une photographe",
    description:
      "Portfolio épuré pour une photographe professionnelle : galerie filtrable et page de contact.",
    image: projet3,
    alt: "Maquette du portfolio d'une photographe",
    tags: ["HTML5", "CSS3", "JavaScript"],
    repo: "https://github.com/github-john-doe",
    demo: "#",
  },
  {
    id: "projet-devboard",
    title: "DevBoard GitHub",
    description:
      "Application React qui affiche en temps réel les données d'un profil GitHub via l'API officielle.",
    image: projet4,
    alt: "Maquette de l'application DevBoard GitHub",
    tags: ["React", "Hooks", "Fetch API"],
    repo: "https://github.com/github-john-doe",
    demo: "#",
  },
];
