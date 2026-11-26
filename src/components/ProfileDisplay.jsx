/* Fonction (composant) séparée dédiée à l'affichage du profil GitHub. */

function formatNumber(value) {
  return new Intl.NumberFormat("fr-FR").format(value);
}

function Stat({ icon, value, label }) {
  return (
    <div className="col text-center px-2">
      <p className="h5 mb-0 text-primary">{value}</p>
      <p className="small text-body-secondary mb-0">
        <i className={`${icon} me-1`} aria-hidden="true"></i>
        {label}
      </p>
    </div>
  );
}

export default function ProfileDisplay({ loading, error, profile, onRetry }) {
  if (loading) {
    return (
      <div className="text-center py-5" role="status">
        <div className="spinner-border text-primary" aria-hidden="true"></div>
        <p className="mt-3 mb-0">Chargement du profil GitHub…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="alert alert-danger text-center mx-auto"
        role="alert"
        style={{ maxWidth: "560px" }}
      >
        <p className="mb-3">
          <i
            className="fa-solid fa-triangle-exclamation me-2"
            aria-hidden="true"
          ></i>
          Impossible de charger le profil&nbsp;: {error}
        </p>
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={onRetry}
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  const joined = new Date(profile.created_at).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const blogUrl = profile.blog
    ? profile.blog.startsWith("http")
      ? profile.blog
      : `https://${profile.blog}`
    : null;

  return (
    <article className="card profile-card shadow-sm">
      <div className="row g-0 flex-column flex-md-row">
        <div className="col-md-4 p-4 text-center">
          <img
            src={profile.avatar_url}
            className="avatar img-fluid rounded-circle mb-3"
            alt={`Avatar GitHub de ${profile.name ?? profile.login}`}
          />
          <a
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark w-100"
          >
            <i className="fa-brands fa-github me-2" aria-hidden="true"></i>
            Voir sur GitHub
          </a>
        </div>

        <div className="col-md-8">
          <div className="card-body p-4">
            <h3 className="card-title h3 mb-1">
              {profile.name ?? profile.login}
            </h3>
            <p className="text-body-secondary mb-3">@{profile.login}</p>
            <p className="card-text">
              {profile.bio ?? "Aucune bio renseignée."}
            </p>

            <div className="row row-cols-3 g-2 my-3">
              <Stat
                icon="fa-solid fa-code"
                value={formatNumber(profile.public_repos)}
                label="Dépôts publics"
              />
              <Stat
                icon="fa-solid fa-users"
                value={formatNumber(profile.followers)}
                label="Abonnés"
              />
              <Stat
                icon="fa-solid fa-user-plus"
                value={formatNumber(profile.following)}
                label="Abonnements"
              />
            </div>

            <ul className="list-unstyled small mb-0">
              <li className="mb-2">
                <i
                  className="fa-solid fa-building me-2 text-primary"
                  aria-hidden="true"
                ></i>
                {profile.company ?? "Non renseignée"}
              </li>
              <li className="mb-2">
                <i
                  className="fa-solid fa-location-dot me-2 text-primary"
                  aria-hidden="true"
                ></i>
                {profile.location ?? "Non renseignée"}
              </li>
              <li className="mb-2">
                <i
                  className="fa-solid fa-link me-2 text-primary"
                  aria-hidden="true"
                ></i>
                {blogUrl ? (
                  <a href={blogUrl} target="_blank" rel="noopener noreferrer">
                    {profile.blog}
                  </a>
                ) : (
                  "Site web non renseigné"
                )}
              </li>
              <li className="mb-2">
                <i
                  className="fa-brands fa-x-twitter me-2 text-primary"
                  aria-hidden="true"
                ></i>
                {profile.twitter_username
                  ? `@${profile.twitter_username}`
                  : "Non renseigné"}
              </li>
              <li>
                <i
                  className="fa-regular fa-calendar me-2 text-primary"
                  aria-hidden="true"
                ></i>
                Inscrit(e) sur GitHub le {joined}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
