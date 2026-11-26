import Seo from "../components/Seo.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import GithubProfile from "../components/GithubProfile.jsx";
import { skills } from "../data/skills.js";
import { SITE_URL } from "../config/site.js";
import johnDoePhoto from "../assets/img/john-doe.svg";
import heroBg from "../assets/img/hero-bg.svg";

export default function HomePage() {
  return (
    <>
      <Seo
        title="John Doe — Développeur web | Accueil"
        description="Portfolio de John Doe, développeur web en formation au CEF : présentation, compétences, profil GitHub et contact. À la recherche d'une alternance."
        path="/"
        image={heroBg}
      />

      {/* Hero pleine page + voile noir 0.3 (CSS) */}
      <section className="hero" id="accueil">
        <div className="container text-center py-5">
          <h1 className="display-3 fw-bold text-white hero-title mb-3">
            Bonjour, je suis <span className="brand-accent">John&nbsp;DOE</span>
          </h1>
          <h2 className="h4 fw-normal hero-subtitle mb-4">
            Développeur web en formation au CEF - à la recherche d'une
            alternance
          </h2>
          <a
            className="btn btn-primary btn-lg px-4 fw-semibold"
            href="#a-propos"
          >
            En savoir plus{" "}
            <i className="fa-solid fa-arrow-down ms-2" aria-hidden="true"></i>
          </a>
        </div>
      </section>

      {/* À propos : présentation + photo + compétences en progress bars */}
      <section
        className="section"
        id="a-propos"
        aria-labelledby="titre-a-propos"
      >
        <div className="container">
          <SectionTitle id="titre-a-propos">À propos</SectionTitle>
          <div className="row align-items-center g-5">
            <div className="col-lg-4 text-center">
              <img
                className="about-photo img-fluid"
                src={johnDoePhoto}
                alt="Portrait de John Doe, développeur web"
                width="480"
                height="600"
              />
            </div>
            <div className="col-lg-8">
              <h3 className="h4 mb-3">Qui suis-je&nbsp;?</h3>
              <p>
                Je m'appelle <strong>John Doe</strong> et je termine ma
                formation de <strong>développeur web</strong> au CEF. Passionné
                par la création d'interfaces modernes et accessibles, je
                construis des sites et des applications à partir de maquettes,
                avec un code propre et conforme aux standards du W3C.
              </p>
              <p>
                Je travaille principalement avec <strong>HTML5</strong>,{" "}
                <strong>CSS3</strong>, <strong>Bootstrap&nbsp;5</strong>,{" "}
                <strong>JavaScript</strong> et <strong>React</strong>. Je porte
                une grande attention au <strong>SEO</strong>, à la performance
                et à l'expérience utilisateur.
              </p>
              <p>
                Je suis actuellement{" "}
                <strong>à la recherche d'une alternance</strong> pour continuer
                à progresser sur des projets réels.
              </p>
              <ul className="list-unstyled row row-cols-1 row-cols-sm-2 gy-2 mb-4">
                <li className="col">
                  <i
                    className="fa-solid fa-user text-primary me-2"
                    aria-hidden="true"
                  ></i>
                  <strong>John Doe</strong>, 26 ans
                </li>
                <li className="col">
                  <i
                    className="fa-solid fa-location-dot text-primary me-2"
                    aria-hidden="true"
                  ></i>
                  Paris, France
                </li>
                <li className="col">
                  <i
                    className="fa-solid fa-graduation-cap text-primary me-2"
                    aria-hidden="true"
                  ></i>
                  Formation CEF — Développeur web
                </li>
                <li className="col">
                  <i
                    className="fa-solid fa-briefcase text-primary me-2"
                    aria-hidden="true"
                  ></i>
                  Disponible en alternance
                </li>
              </ul>

              <h3 className="h4 mb-4">Mes compétences</h3>
              {skills.map((skill) => (
                <div className="mb-3" key={skill.label}>
                  <div className="d-flex justify-content-between align-items-baseline mb-1">
                    <span className="fw-semibold">{skill.label}</span>
                    <span>{skill.value}&nbsp;%</span>
                  </div>
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label={`Niveau en ${skill.label}`}
                    aria-valuenow={skill.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="progress-bar"
                      style={{ width: `${skill.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application React : profil GitHub via API REST (hooks + fonction d'affichage séparée) */}
      <section className="section" id="github" aria-labelledby="titre-github">
        <div className="container">
          <SectionTitle id="titre-github">
            Mon profil GitHub en direct
          </SectionTitle>
          <p className="lead mb-5">
            Les données ci-dessous sont récupérées en temps réel via l'API REST
            de GitHub (composants fonctionnels et hooks React).
          </p>
          <GithubProfile />
        </div>
      </section>

      {/* Balance SEO : lien caché utile au référencement du domaine */}
      <link rel="alternate" type="text/html" href={`${SITE_URL}/`} hidden />
    </>
  );
}
