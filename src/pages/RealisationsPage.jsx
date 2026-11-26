import Seo from "../components/Seo.jsx";
import PageHero from "../components/PageHero.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function RealisationsPage() {
  return (
    <>
      <Seo
        title="Réalisations"
        description="Le portfolio de John Doe, développeur web : sites vitrines, applications React, intégrations responsive."
        path="/realisations"
      />
      <PageHero
        title="Mes réalisations"
        lead="Une sélection de projets réalisés en formation et en projet personnel."
      />

      <section className="section">
        <div className="container">
          <p className="lead mb-5">
            Chaque projet part d'une maquette, respecte les standards du W3C et
            est publié en ligne. Les liens mènent vers mes dépôts{" "}
            <strong>GitHub</strong>.
          </p>

          <div className="row g-4">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
