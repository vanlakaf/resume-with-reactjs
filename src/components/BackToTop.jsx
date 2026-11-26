import { useEffect, useState } from "react";

/* Bouton « retour en haut » : caché en haut de page, visible au défilement.
   Logique Vanilla JS (window.scrollY) pilotée par les hooks React. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={"back-to-top" + (visible ? " is-visible" : "")}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Revenir en haut de la page"
      tabIndex={visible ? 0 : -1}
    >
      <i className="fa-solid fa-chevron-up" aria-hidden="true"></i>
    </button>
  );
}
