export default function ProjectCard({ project }) {
  return (
    <article className="col-lg-6" id={project.id}>
      <div className="card media-card h-100 shadow-sm">
        <div className="card-img-wrapper">
          <img
            src={project.image}
            className="card-img-top"
            alt={project.alt}
            width="800"
            height="500"
            loading="lazy"
          />
        </div>
        <div className="card-body">
          <h2 className="card-title h4">{project.title}</h2>
          <p className="card-text">{project.description}</p>
          <p className="mb-0">
            {project.tags.map((tag) => (
              <span className="badge text-bg-primary me-1" key={tag}>
                {tag}
              </span>
            ))}
          </p>
        </div>
        <div className="card-footer d-flex justify-content-between align-items-center px-4 py-3">
          <a href={project.repo} target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-github me-2" aria-hidden="true"></i>Code
            source
          </a>
          <a href={project.demo}>
            <i
              className="fa-solid fa-arrow-up-right-from-square me-2"
              aria-hidden="true"
            ></i>
            Voir la démo
          </a>
        </div>
      </div>
    </article>
  );
}
