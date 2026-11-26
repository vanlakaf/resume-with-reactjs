import { Link } from "react-router-dom";
import { projects } from "../data/projects.js";
import { articles } from "../data/articles.js";

/* Footer identique sur toutes les pages : 4 colonnes de largeur égale. */
export default function Footer() {
  const year = new Date().getFullYear();
  const lastProjects = projects.slice(0, 3);
  const lastArticles = articles.slice(0, 3);

  return (
    <footer className="site-footer pt-5">
      <div className="container">
        <div className="row gy-4">
          {/* Colonne 1 : coordonnées + réseaux professionnels */}
          <div className="col-12 col-md-6 col-lg-3">
            <h2 className="h6">Contact</h2>
            <address>
              <p className="mb-1">
                <i
                  className="fa-solid fa-location-dot me-2"
                  aria-hidden="true"
                ></i>
                12 rue des Développeurs
                <br />
                75011 Paris, France
              </p>
              <p className="mb-1">
                <i className="fa-solid fa-phone me-2" aria-hidden="true"></i>
                <a href="tel:+33612345678">+33 6 12 34 56 78</a>
              </p>
              <p className="mb-3">
                <i className="fa-solid fa-envelope me-2" aria-hidden="true"></i>
                <a href="mailto:contact@john-doe-dev.fr">
                  contact@john-doe-dev.fr
                </a>
              </p>
            </address>
            <ul className="footer-social">
              <li>
                <a
                  href="https://github.com/github-john-doe"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label="Profil GitHub de John Doe"
                >
                  <i className="fa-brands fa-github" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/john_doe"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label="Profil Twitter / X de John Doe"
                >
                  <i className="fa-brands fa-x-twitter" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/john-doe"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label="Profil LinkedIn de John Doe"
                >
                  <i
                    className="fa-brands fa-linkedin-in"
                    aria-hidden="true"
                  ></i>
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 2 : liens vers les pages (hors réalisations / articles) */}
          <div className="col-12 col-md-6 col-lg-3">
            <h2 className="h6">Navigation</h2>
            <ul className="list-unstyled footer-links">
              <li>
                <Link to="/">Accueil</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/mentions-legales">Mentions légales</Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : dernières réalisations */}
          <div className="col-12 col-md-6 col-lg-3">
            <h2 className="h6">Dernières réalisations</h2>
            <ul className="list-unstyled footer-links">
              {lastProjects.map((project) => (
                <li key={project.id}>
                  <Link to={`/realisations#${project.id}`}>
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : derniers articles de blog */}
          <div className="col-12 col-md-6 col-lg-3">
            <h2 className="h6">Derniers articles</h2>
            <ul className="list-unstyled footer-links">
              {lastArticles.map((article) => (
                <li key={article.id}>
                  <Link to={`/blog#${article.id}`}>{article.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom py-3 mt-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="mb-0 small">
            ©&nbsp;{year}&nbsp;<strong>John Doe</strong> — Tous droits réservés.
          </p>
          <p className="mb-0 small">
            Site construit avec{" "}
            <a
              href="https://getbootstrap.com"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              Bootstrap&nbsp;5
            </a>{" "}
            et React.
          </p>
        </div>
      </div>
    </footer>
  );
}
