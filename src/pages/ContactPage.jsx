import { useState } from "react";
import Seo from "../components/Seo.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import contactBg from "../assets/img/contact-bg.svg";

const INITIAL_FORM = {
  nom: "",
  email: "",
  telephone: "",
  sujet: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [validated, setValidated] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      setValidated(true);
      return;
    }
    setValidated(false);
    setSent(true);
    setForm(INITIAL_FORM);
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Contactez John Doe, développeur web : formulaire de contact, adresse, téléphone et plan d'accès à Paris."
        path="/contact"
        image={contactBg}
      />
      <PageHero
        title="Contact"
        lead="Une question, un projet, une offre d'alternance ? Écrivez-moi."
      />

      {/* Section recouverte d'un voile bleu rgba(0, 105, 255, 0.5) (CSS) */}
      <section
        className="contact-section section"
        aria-labelledby="titre-contact"
      >
        <div className="container">
          <SectionTitle id="titre-contact" light>
            Écrivez-moi
          </SectionTitle>
          <p className="lead text-white mb-5">
            Je vous réponds dans les plus brefs délais, du lundi au vendredi.
          </p>

          <div className="row g-4">
            <div className="col-lg-7">
              <div className="contact-card p-4 p-md-5 h-100">
                <form
                  className={
                    "needs-validation" + (validated ? " was-validated" : "")
                  }
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="mb-3">
                    <label className="form-label fw-semibold" htmlFor="nom">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="nom"
                      name="nom"
                      placeholder="Votre nom et prénom"
                      value={form.nom}
                      onChange={handleChange}
                      required
                    />
                    <div className="invalid-feedback">
                      Merci d'indiquer votre nom.
                    </div>
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold" htmlFor="email">
                        Adresse e-mail
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="vous@exemple.fr"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                      <div className="invalid-feedback">
                        Merci d'indiquer une adresse e-mail valide.
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label
                        className="form-label fw-semibold"
                        htmlFor="telephone"
                      >
                        Numéro de téléphone
                      </label>
                      <input
                        type="tel"
                        className="form-control"
                        id="telephone"
                        name="telephone"
                        placeholder="06 12 34 56 78"
                        pattern="[0-9+(). ]{8,20}"
                        value={form.telephone}
                        onChange={handleChange}
                        required
                      />
                      <div className="invalid-feedback">
                        Merci d'indiquer un numéro de téléphone valide.
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold" htmlFor="sujet">
                      Sujet
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="sujet"
                      name="sujet"
                      placeholder="Objet de votre message"
                      value={form.sujet}
                      onChange={handleChange}
                      required
                    />
                    <div className="invalid-feedback">
                      Merci d'indiquer un sujet.
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Votre message…"
                      value={form.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                    <div className="invalid-feedback">
                      Merci d'écrire votre message.
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary px-4 fw-semibold"
                  >
                    Envoyer le message{" "}
                    <i
                      className="fa-solid fa-paper-plane ms-2"
                      aria-hidden="true"
                    ></i>
                  </button>
                  <p className="form-text mt-3 mb-0">
                    Tous les champs de ce formulaire sont obligatoires.
                  </p>
                </form>

                {sent && (
                  <div className="alert alert-success mt-4" role="status">
                    <i
                      className="fa-solid fa-circle-check me-2"
                      aria-hidden="true"
                    ></i>
                    Merci ! Votre message a bien été envoyé (démonstration —
                    aucun envoi réel).
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-5">
              <aside
                className="contact-card p-4 p-md-5 h-100"
                aria-labelledby="titre-coordonnees"
              >
                <h3 className="h5 mb-4" id="titre-coordonnees">
                  Mes coordonnées
                </h3>
                <ul className="list-unstyled mb-4">
                  <li className="mb-3">
                    <i
                      className="fa-solid fa-location-dot me-3 text-primary"
                      aria-hidden="true"
                    ></i>
                    12 rue des Développeurs
                    <br />
                    <span className="ps-4 d-inline-block">
                      75011 Paris, France
                    </span>
                  </li>
                  <li className="mb-3">
                    <i
                      className="fa-solid fa-phone me-3 text-primary"
                      aria-hidden="true"
                    ></i>
                    <a className="link-dark" href="tel:+33612345678">
                      +33 6 12 34 56 78
                    </a>
                  </li>
                  <li className="mb-3">
                    <i
                      className="fa-solid fa-envelope me-3 text-primary"
                      aria-hidden="true"
                    ></i>
                    <a
                      className="link-dark"
                      href="mailto:contact@john-doe-dev.fr"
                    >
                      contact@john-doe-dev.fr
                    </a>
                  </li>
                  <li>
                    <i
                      className="fa-regular fa-clock me-3 text-primary"
                      aria-hidden="true"
                    ></i>
                    Lundi - vendredi, 9 h - 18 h
                  </li>
                </ul>
                <hr />
                <h3 className="h6 mb-3">Retrouvez-moi aussi ici :</h3>
                <a
                  className="btn btn-outline-primary w-100 mb-2"
                  href="https://github.com/github-john-doe"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i
                    className="fa-brands fa-github me-2"
                    aria-hidden="true"
                  ></i>
                  Mon GitHub
                </a>
                <a
                  className="btn btn-outline-primary w-100"
                  href="https://www.linkedin.com/in/john-doe"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i
                    className="fa-brands fa-linkedin me-2"
                    aria-hidden="true"
                  ></i>
                  Mon LinkedIn
                </a>
              </aside>
            </div>

            <div className="col-12">
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps?q=Place%20de%20la%20R%C3%A9publique%2C%2075011%20Paris%2C%20France&output=embed"
                  title="Plan Google Maps - localisation de John Doe à Paris"
                  width="600"
                  height="300"
                  loading="lazy"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
