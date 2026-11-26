import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page introuvable (404)"
        description="La page demandée n'existe pas."
        path="/404"
        noindex
      />
      <section className="section notfound text-center">
        <div className="container">
          <h1 className="display-5 mb-3">Page introuvable</h1>
          <p className="lead mb-4">
            La page que vous cherchez n'existe pas ou a été déplacée.
          </p>
          <Link className="btn btn-primary btn-lg px-4" to="/">
            Retour à l'accueil
          </Link>
        </div>
      </section>
    </>
  );
}
