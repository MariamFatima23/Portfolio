import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { SiUpwork } from "react-icons/si";
import { Link } from "react-scroll";

const NAV = [
  { label: "About",      to: "about"      },
  { label: "Skills",     to: "skills"     },
  { label: "Projects",   to: "projects"   },
  { label: "Experience", to: "experience" },
  { label: "Contact",    to: "contact"    },
];

const SOCIALS = [
  { icon: <FiGithub size={15} />,   href: "https://github.com/MariamFatima23",                     label: "GitHub"   },
  { icon: <FiLinkedin size={15} />, href: "https://www.linkedin.com/in/mariam-fatima-b4a8a22a5/",   label: "LinkedIn" },
  { icon: <SiUpwork size={14} />,   href: "https://www.upwork.com/freelancers/~01f3336cab792c0fa5", label: "Upwork"   },
  { icon: <FiMail size={15} />,     href: "mailto:mariamtec23@gmail.com",                           label: "Email"    },
];

export default function Footer() {
  return (
    <footer style={{
      background: "var(--cream)",
      borderTop: "1px solid rgba(201,161,90,0.25)",
      position: "relative", zIndex: 10,
    }}>
      <div className="wrap" style={{ paddingTop: "3rem", paddingBottom: "2rem" }}>

        {/* Main row: brand | nav links | socials */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <p style={{
              fontFamily: "var(--font-head)", fontStyle: "italic",
              fontWeight: 600, fontSize: "1.25rem",
              color: "var(--wine)", marginBottom: ".5rem",
            }}>
              Mariam Fatima
            </p>
            <p style={{
              fontFamily: "var(--font-body)", fontSize: ".82rem",
              color: "var(--ink-soft)", lineHeight: 1.75,
              fontWeight: 300,
            }}>
              Full Stack Developer — building digital<br />experiences with code and craft.
            </p>
          </div>

          {/* Nav links */}
          <div className="footer-nav">
            <p style={{
              fontFamily: "var(--font-body)", fontSize: ".6rem",
              letterSpacing: ".18em", textTransform: "uppercase",
              color: "var(--gold)", marginBottom: "1rem",
            }}>
              Navigation
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: ".45rem" }}>
              {NAV.map(l => (
                <Link
                  key={l.to} to={l.to} smooth offset={-75} duration={500}
                  style={{
                    fontFamily: "var(--font-body)", fontSize: ".82rem",
                    color: "var(--ink-soft)", cursor: "pointer",
                    textDecoration: "none", transition: "color .25s",
                    display: "flex", alignItems: "center", gap: ".45rem",
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--wine)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--ink-soft)"}
                >
                  <span style={{ color: "var(--gold)", fontSize: ".45rem" }}>▸</span>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="footer-socials-col">
            <p style={{
              fontFamily: "var(--font-body)", fontSize: ".6rem",
              letterSpacing: ".18em", textTransform: "uppercase",
              color: "var(--gold)", marginBottom: "1rem",
            }}>
              Connect
            </p>
            <div style={{ display: "flex", gap: ".45rem", flexWrap: "wrap" }}>
              {SOCIALS.map((s, i) => (
                <motion.a
                  key={i} href={s.href}
                  target="_blank" rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -3 }}
                  style={{
                    width: 36, height: 36, borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    border: "1px solid rgba(201,161,90,0.3)",
                    color: "var(--ink-soft)",
                    textDecoration: "none",
                    transition: "border-color .3s, color .3s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--wine)"; e.currentTarget.style.color = "var(--wine)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,161,90,0.3)"; e.currentTarget.style.color = "var(--ink-soft)"; }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-divider" style={{ margin: "2rem 0 1.25rem" }} />

        {/* Bottom bar */}
        <div style={{
          display: "flex", flexWrap: "wrap",
          justifyContent: "space-between", alignItems: "center",
          gap: "1rem",
        }}>
          <p style={{
            fontFamily: "var(--font-body)", fontSize: ".72rem",
            color: "var(--ink-soft)",
          }}>
            © {new Date().getFullYear()}{" "}
            <span style={{ color: "var(--wine)" }}>Mariam Fatima</span>.
            {" "}All rights reserved.
          </p>

          <p style={{
            fontFamily: "var(--font-head)", fontStyle: "italic",
            fontSize: ".8rem", color: "var(--ink-dim)",
          }}>
            Designed with confidence.
          </p>

          <Link to="home" smooth offset={-80} duration={600}>
            <motion.button
              whileHover={{ y: -3 }}
              style={{
                width: 34, height: 34, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "1px solid rgba(201,161,90,0.3)",
                background: "transparent",
                color: "var(--ink-soft)", cursor: "pointer",
                transition: "all .3s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--wine)"; e.currentTarget.style.color = "var(--wine)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,161,90,0.3)"; e.currentTarget.style.color = "var(--ink-soft)"; }}
              aria-label="Back to top"
            >
              <FiArrowUp size={14} />
            </motion.button>
          </Link>
        </div>
      </div>

      <style>{`
        .footer-main {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        @media (min-width: 640px) {
          .footer-main { grid-template-columns: 1fr 1fr; gap: 2.5rem; }
        }
        @media (min-width: 1024px) {
          .footer-main { grid-template-columns: 1.6fr 1fr 1fr; gap: 3rem; }
        }
      `}</style>
    </footer>
  );
}
