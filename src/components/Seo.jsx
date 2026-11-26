import { Helmet } from "react-helmet-async";
import { SITE_NAME, SITE_URL } from "../config/site.js";

/* SEO par page : title, meta description, canonical, Open Graph, noindex. */
export default function Seo({
  title,
  description,
  path = "/",
  image,
  noindex = false,
}) {
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;
  const canonical = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />
      {!noindex && <link rel="canonical" href={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="fr_FR" />
      {image && <meta property="og:image" content={`${SITE_URL}${image}`} />}
      <meta
        name="twitter:card"
        content={image ? "summary_large_image" : "summary"}
      />
    </Helmet>
  );
}
