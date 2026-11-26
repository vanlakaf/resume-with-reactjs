/* Bandeau sombre des pages internes (voile noir 0.3 via CSS). */
export default function PageHero({ title, lead }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1 className="display-5 mb-2">{title}</h1>
        {lead && <p className="lead mb-0">{lead}</p>}
      </div>
    </section>
  );
}
