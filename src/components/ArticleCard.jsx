export default function ArticleCard({ article }) {
  return (
    <article className="col-md-6 col-lg-4" id={article.id}>
      <div className="card media-card h-100 shadow-sm">
        <div className="card-img-wrapper">
          <img
            src={article.image}
            className="card-img-top"
            alt={article.alt}
            width="800"
            height="500"
            loading="lazy"
          />
        </div>
        <div className="card-body">
          <p className="card-text small text-body-secondary mb-2">
            <i className="fa-regular fa-calendar me-1" aria-hidden="true"></i>
            <time dateTime={article.date}>{article.dateLabel}</time>
            <span className="mx-1">·</span>
            <i className="fa-solid fa-tag me-1" aria-hidden="true"></i>
            {article.category}
          </p>
          <h2 className="card-title h5">
            <a href={`#${article.id}`}>{article.title}</a>
          </h2>
          <p className="card-text">{article.excerpt}</p>
        </div>
        <div className="card-footer pt-0 px-3 pb-3">
          <a className="btn btn-outline-primary btn-sm" href={`#${article.id}`}>
            Lire l'article{" "}
            <i className="fa-solid fa-arrow-right ms-1" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </article>
  );
}
