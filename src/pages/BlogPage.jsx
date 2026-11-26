import Seo from "../components/Seo.jsx";
import PageHero from "../components/PageHero.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import { articles } from "../data/articles.js";

export default function BlogPage() {
  return (
    <>
      <Seo
        title="Blog"
        description="Le blog de John Doe, développeur web : articles sur HTML, CSS, Bootstrap, React, le SEO et les outils du développeur."
        path="/blog"
      />
      <PageHero
        title="Le blog"
        lead="Mes articles sur le développement web, appris et expérimentés au fil de ma formation."
      />

      <section className="section">
        <div className="container">
          <div className="row g-4">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
