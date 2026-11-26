import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { services } from "../data/services.js";

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        description="Les services de John Doe, développeur web : sites vitrines, applications React, design responsive, SEO, maintenance et mise en ligne."
        path="/services"
      />
      <PageHero
        title="Mes services"
        lead="Des solutions web complètes, de la maquette à la mise en ligne."
      />

      <section className="section" aria-labelledby="titre-services">
        <div className="container">
          <SectionTitle id="titre-services">
            Ce que je vous propose
          </SectionTitle>
          <p className="lead mb-5">
            Fraîchement formé aux dernières technologies du web, je vous
            accompagne sur tous vos projets numériques, du premier wireframe
            jusqu'à la mise en production.
          </p>

          <div className="row g-4">
            {services.map((service) => (
              <article
                className="service-item col-md-6 col-lg-4"
                key={service.title}
              >
                <div className="service-card h-100 text-center p-4 p-lg-5">
                  <p className="service-icon mb-3">
                    <i className={service.icon} aria-hidden="true"></i>
                  </p>
                  <h3 className="h5 mb-3">{service.title}</h3>
                  <p className="mb-0">{service.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-5">
            <p className="lead mb-3">Un projet en tête&nbsp;?</p>
            <Link
              className="btn btn-primary btn-lg px-4 fw-semibold"
              to="/contact"
            >
              Discutons-en{" "}
              <i
                className="fa-solid fa-arrow-right ms-2"
                aria-hidden="true"
              ></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
