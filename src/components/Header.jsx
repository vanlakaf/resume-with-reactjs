import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Accueil", end: true },
  { to: "/services", label: "Services" },
  { to: "/realisations", label: "Réalisations" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  /* NavLink ajoute automatiquement la classe "active" et aria-current. */
  const navLinkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active" : "");

  return (
    <header>
      <nav
        className="navbar navbar-expand-lg navbar-dark fixed-top main-nav"
        aria-label="Navigation principale"
      >
        <div className="container">
          <Link
            className="navbar-brand fw-bold"
            to="/"
            onClick={() => setOpen(false)}
          >
            John&nbsp;<span className="brand-accent">DOE</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setOpen((previous) => !previous)}
            aria-controls="mainNav"
            aria-expanded={open}
            aria-label="Ouvrir le menu de navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            id="mainNav"
            className={"collapse navbar-collapse" + (open ? " show" : "")}
          >
            <ul className="navbar-nav ms-auto mb-3 mb-lg-0 text-uppercase">
              {NAV_ITEMS.map((item) => (
                <li className="nav-item" key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={navLinkClass}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
