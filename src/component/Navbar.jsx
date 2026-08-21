import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";

const LINKS = [
  { label: "About",      to: "about"      },
  { label: "Skills",     to: "skills"     },
  { label: "Projects",   to: "projects"   },
  { label: "Experience", to: "experience" },
  { label: "Contact",    to: "contact"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const [active,   setActive]   = useState("home");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="nav-inner">
          {/* Logo */}
          <Link to="home" smooth offset={-80} duration={500} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{
                width: 7, height: 7, borderRadius: "50%",
                background: "var(--gold)",
                display: "inline-block",
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "var(--font-head)",
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: "1.2rem",
                color: "var(--wine)",
                letterSpacing: ".3px",
              }}>
                Mariam Fatima
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="nav-desktop-links">
            {LINKS.map(l => (
              <li key={l.to} style={{ listStyle: "none" }}>
                <Link
                  to={l.to} spy smooth offset={-75} duration={500}
                  onSetActive={() => setActive(l.to)}
                  className={`nav-link ${active === l.to ? "active" : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CV */}
          <a
            href="/CV/Mariam.pdf"
            download="Mariam-CV.pdf"
            className="btn-wine nav-cv-btn"
          >
            <FiDownload size={12} />
            <span>Download CV</span>
          </a>

          {/* Mobile burger */}
          <button
            className="nav-burger"
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: "fixed", inset: 0, zIndex: 199,
              background: "rgba(42,18,25,.45)",
              backdropFilter: "blur(4px)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <aside className={`drawer ${open ? "open" : ""}`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" }}>
          <span style={{
            fontFamily: "var(--font-head)", fontStyle: "italic",
            fontWeight: 600, fontSize: "1.15rem", color: "var(--wine)",
          }}>
            Mariam Fatima
          </span>
          <button
            onClick={() => setOpen(false)}
            style={{
              width: 34, height: 34, display: "flex",
              alignItems: "center", justifyContent: "center",
              border: "1px solid var(--line)", borderRadius: "50%",
              background: "transparent", color: "var(--ink-soft)",
              cursor: "pointer",
            }}
            aria-label="Close"
          >
            <FiX size={15} />
          </button>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: ".25rem", flex: 1 }}>
          {LINKS.map((l, i) => (
            <Link
              key={l.to}
              to={l.to} spy smooth offset={-75} duration={500}
              onClick={() => setOpen(false)}
              style={{
                display: "flex", alignItems: "center", gap: ".75rem",
                padding: ".9rem .5rem",
                borderBottom: "1px solid var(--line-soft)",
                fontFamily: "var(--font-head)",
                fontSize: "1.2rem",
                fontWeight: active === l.to ? 600 : 400,
                fontStyle: active === l.to ? "italic" : "normal",
                color: active === l.to ? "var(--wine)" : "var(--ink-soft)",
                cursor: "pointer",
                textDecoration: "none",
                transition: "color .25s",
                transitionDelay: `${i * 30}ms`,
              }}
            >
              <span style={{
                fontFamily: "var(--font-body)",
                fontSize: ".58rem",
                letterSpacing: ".15em",
                color: "var(--gold)",
                minWidth: "1.4rem",
              }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {l.label}
            </Link>
          ))}
        </nav>

        <div style={{ marginTop: "auto", paddingTop: "1.5rem" }}>
          <div className="gold-divider" />
          <a
            href="/CV/Mariam.pdf"
            download="Mariam-CV.pdf"
            className="btn-wine"
            style={{ display: "flex", width: "100%", justifyContent: "center", gap: ".5rem" }}
          >
            <FiDownload size={13} />
            <span>Download CV</span>
          </a>
        </div>
      </aside>

      <style>{`
        .nav-inner {
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 1.5rem;
          height: ${scrolled ? "60px" : "76px"};
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: height .4s ease;
        }
        .nav-desktop-links {
          display: none;
          align-items: center;
          gap: 2.4rem;
          margin: 0; padding: 0;
          list-style: none;
        }
        .nav-cv-btn {
          display: none;
          padding: .55rem 1.4rem !important;
          font-size: .65rem !important;
        }
        .nav-burger {
          display: flex;
          align-items: center; justify-content: center;
          width: 40px; height: 40px;
          border: 1px solid var(--line);
          border-radius: 50%;
          background: transparent;
          color: var(--ink);
          cursor: pointer;
          flex-shrink: 0;
          transition: border-color .3s, color .3s;
        }
        .nav-burger:hover { border-color: var(--wine); color: var(--wine); }

        @media (min-width: 768px) {
          .nav-inner          { padding: 0 2rem; }
          .nav-desktop-links  { display: flex; }
          .nav-cv-btn         { display: inline-flex; }
          .nav-burger         { display: none; }
        }
        @media (min-width: 1024px) {
          .nav-inner { padding: 0 2.75rem; }
        }
      `}</style>
    </>
  );
}
