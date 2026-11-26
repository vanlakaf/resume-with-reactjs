/* Blog : 6 articles, présentés en Bootstrap Cards. */
import blog1 from "../assets/img/blog-1.svg";
import blog2 from "../assets/img/blog-2.svg";
import blog3 from "../assets/img/blog-3.svg";
import blog4 from "../assets/img/blog-4.svg";
import blog5 from "../assets/img/blog-5.svg";
import blog6 from "../assets/img/blog-6.svg";

export const articles = [
  {
    id: "article-bootstrap",
    title: "Bien démarrer avec Bootstrap 5",
    date: "2025-01-12",
    dateLabel: "12 janvier 2025",
    category: "HTML & CSS",
    excerpt:
      "Grille, composants et utilitaires : comment prototyper une page complète en moins d'une heure.",
    image: blog1,
    alt: "Illustration de l'article : bien démarrer avec Bootstrap 5",
  },
  {
    id: "article-hooks",
    title: "Les hooks React en 10 minutes",
    date: "2024-12-28",
    dateLabel: "28 décembre 2024",
    category: "React",
    excerpt:
      "useState, useEffect et leurs amis : comprendre la logique des composants fonctionnels.",
    image: blog2,
    alt: "Illustration de l'article : les hooks React en 10 minutes",
  },
  {
    id: "article-seo",
    title: "10 réflexes SEO essentiels",
    date: "2024-12-15",
    dateLabel: "15 décembre 2024",
    category: "SEO",
    excerpt:
      "Balises title et meta, structure de titres, maillage interne, sitemap : la checklist de base.",
    image: blog3,
    alt: "Illustration de l'article : 10 réflexes SEO essentiels",
  },
  {
    id: "article-semantique",
    title: "HTML sémantique : pourquoi c'est important",
    date: "2024-12-02",
    dateLabel: "2 décembre 2024",
    category: "HTML",
    excerpt:
      "header, nav, main, article, footer : un balisage utile aux moteurs et aux lecteurs d écran.",
    image: blog4,
    alt: "Illustration de l'article : HTML sémantique",
  },
  {
    id: "article-mobile-first",
    title: "Mobile first : concevoir pour tous les écrans",
    date: "2024-11-18",
    dateLabel: "18 novembre 2024",
    category: "CSS",
    excerpt:
      "Pourquoi écrire d'abord les styles mobiles simplifie le CSS et améliore l'expérience utilisateur.",
    image: blog5,
    alt: "Illustration de l'article : mobile first",
  },
  {
    id: "article-git",
    title: "Git & GitHub : les bases du travail en équipe",
    date: "2024-11-04",
    dateLabel: "4 novembre 2024",
    category: "Outils",
    excerpt:
      "Dépôts, branches, pull requests : le workflow indispensable du développeur moderne.",
    image: blog6,
    alt: "Illustration de l'article : Git et GitHub",
  },
];
