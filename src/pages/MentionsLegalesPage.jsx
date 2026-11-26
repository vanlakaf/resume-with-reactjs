import { useState } from "react";
import Seo from "../components/Seo.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

/* Page NON indexée : meta robots "noindex, nofollow" via <Seo noindex />
   + Disallow dans public/robots.txt. Présentation en accordéon Bootstrap
   (état piloté par React, styles du composant accordéon de Bootstrap). */

const SECTIONS = [
  {
    id: "editeur",
    label: "1. Éditeur du site",
    content: (
      <dl className="row mb-0">
        <dt className="col-sm-4">Nom de l'éditeur</dt>
        <dd className="col-sm-8">John DOE</dd>
        <dt className="col-sm-4">Statut</dt>
        <dd className="col-sm-8">
          Développeur web en formation (site personnel, sans but commercial)
        </dd>
        <dt className="col-sm-4">Adresse</dt>
        <dd className="col-sm-8">
          12 rue des Développeurs, 75011 Paris, France
        </dd>
        <dt className="col-sm-4">Téléphone</dt>
        <dd className="col-sm-8">+33 6 12 34 56 78</dd>
        <dt className="col-sm-4">E-mail</dt>
        <dd className="col-sm-8">contact@john-doe-dev.fr</dd>
        <dt className="col-sm-4">Responsable de publication</dt>
        <dd className="col-sm-8">John DOE</dd>
      </dl>
    ),
  },
  {
    id: "hebergeur",
    label: "2. Hébergeur du site",
    content: (
      <>
        <dl className="row mb-0">
          <dt className="col-sm-4">Société</dt>
          <dd className="col-sm-8">GitHub, Inc. — service GitHub Pages</dd>
          <dt className="col-sm-4">Adresse</dt>
          <dd className="col-sm-8">
            88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis
          </dd>
          <dt className="col-sm-4">Site</dt>
          <dd className="col-sm-8">
            <a
              href="https://pages.github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://pages.github.com/
            </a>
          </dd>
        </dl>
        <p className="small text-body-secondary mb-0 mt-3">
          NB : à adapter selon l'hébergement réellement utilisé (Netlify,
          Vercel, OVH…).
        </p>
      </>
    ),
  },
  {
    id: "credits",
    label: "3. Crédits",
    content: (
      <ul className="mb-0">
        <li className="mb-2">
          Images et illustrations :{" "}
          <a
            href="https://pixabay.com/fr/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pixabay
          </a>{" "}
          — banque d'images libres de droits.
        </li>
        <li className="mb-2">
          Framework CSS :{" "}
          <a
            href="https://getbootstrap.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bootstrap 5
          </a>
          .
        </li>
        <li className="mb-2">
          Icônes :{" "}
          <a
            href="https://fontawesome.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Font Awesome 6
          </a>
          .
        </li>
        <li>
          Police de caractères :{" "}
          <a
            href="https://fonts.google.com/specimen/Nunito+Sans"
            target="_blank"
            rel="noopener noreferrer"
          >
            Nunito Sans
          </a>{" "}
          (Google Fonts).
        </li>
      </ul>
    ),
  },
  {
    id: "propriete",
    label: "4. Propriété intellectuelle",
    content: (
      <>
        <p>
          L'ensemble des contenus de ce site (textes, structure, mise en page,
          code source) est la propriété exclusive de John DOE, sauf mention
          contraire. Toute reproduction, représentation ou adaptation, totale ou
          partielle, sans autorisation écrite préalable est interdite.
        </p>
        <p className="mb-0">
          Les marques et logos cités appartiennent à leurs propriétaires
          respectifs.
        </p>
      </>
    ),
  },
  {
    id: "donnees",
    label: "5. Données personnelles & cookies",
    content: (
      <>
        <p>
          Le formulaire de contact de ce site est une démonstration : les
          informations saisies ne sont ni transmises ni stockées. Aucune donnée
          personnelle n'est collectée à d'autres fins.
        </p>
        <p className="mb-0">
          Ce site n'utilise aucun cookie de suivi ni outil de mesure d'audience
          tiers.
        </p>
      </>
    ),
  },
];

export default function MentionsLegalesPage() {
  const [openId, setOpenId] = useState("editeur");

  return (
    <>
      <Seo
        title="Mentions légales"
        description="Mentions légales du site de John Doe : éditeur, hébergeur et crédits."
        path="/mentions-legales"
        noindex
      />
      <PageHero
        title="Mentions légales"
        lead="Informations légales relatives à ce site."
      />

      <section className="section" aria-labelledby="titre-mentions">
        <div className="container">
          <SectionTitle id="titre-mentions">Informations légales</SectionTitle>

          <div className="accordion" id="accordionMentions">
            {SECTIONS.map((section) => {
              const isOpen = openId === section.id;
              return (
                <div className="accordion-item" key={section.id}>
                  <h3 className="accordion-header">
                    <button
                      type="button"
                      className={
                        "accordion-button" + (isOpen ? "" : " collapsed")
                      }
                      aria-expanded={isOpen}
                      aria-controls={`mentions-${section.id}`}
                      onClick={() => setOpenId(isOpen ? null : section.id)}
                    >
                      {section.label}
                    </button>
                  </h3>
                  <div
                    id={`mentions-${section.id}`}
                    className={
                      "accordion-collapse collapse" + (isOpen ? " show" : "")
                    }
                  >
                    <div className="accordion-body">{section.content}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
