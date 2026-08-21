import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-scroll";
import { FiDownload } from "react-icons/fi";

const STATS = [
  { val: "3+",   label: "Years Exp."  },
  { val: "10+",  label: "Projects"    },
  { val: "10+",  label: "Clients"     },
  { val: "100%", label: "Dedication"  },
];

const TECH = ["React", "Next.js", "Node.js", "MongoDB", "TypeScript", "Tailwind", "Express", "AI/ML"];

export default function About() {
  const ref    = useRef();
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} style={{ background: "var(--cream)" }}>
      <div className="wrap">
        <div className="about-grid">

          {/* ── Portrait ── */}
          <motion.div
            className="about-portrait-wrap reveal"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="about-portrait">
              <div className="about-portrait-frame" />

              <img
                src="/images/mariam.png"
                alt="Mariam Fatima"
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover", objectPosition: "top center",
                  display: "block", position: "relative", zIndex: 1,
                }}
                onError={e => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML += `
                    <div style="position:absolute;inset:0;display:flex;align-items:center;
                    justify-content:center;z-index:1;">
                      <span style="font-family:var(--font-head);font-style:italic;
                      font-size:7rem;color:rgba(247,239,228,0.18);font-weight:600;">MF</span>
                    </div>`;
                }}
              />
            </div>

            {/* Tech stack tags */}
            <div className="about-tags">
              {TECH.map((t, i) => (
                <motion.span
                  key={t}
                  className="about-tag"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.06, type: "spring", stiffness: 200 }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* ── Text ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="sec-eyebrow">
              <span className="rule" />
              About Me
            </div>
            <h2 className="sec-title" style={{ marginBottom: "1.5rem" }}>
              A little about<br />my story.
            </h2>

            <p style={{ color: "var(--ink-soft)", marginBottom: "1rem", fontSize: ".95rem", lineHeight: 1.9, fontWeight: 300 }}>
              Hello, I'm{" "}
              <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Mariam Fatima</strong>
              , a Full Stack Developer from Rahim Yar Khan, Pakistan. I specialize in building
              scalable, production-ready web applications using the{" "}
              <strong style={{ color: "var(--wine)", fontWeight: 500 }}>MERN Stack</strong>,
              Next.js, and AI-powered tools.
            </p>
            <p style={{ color: "var(--ink-soft)", marginBottom: "1.75rem", fontSize: ".95rem", lineHeight: 1.9, fontWeight: 300 }}>
              From pixel-perfect frontends to robust backend architectures, I deliver complete
              digital solutions with a focus on{" "}
              <strong style={{ color: "var(--ink)", fontWeight: 500 }}>user experience</strong>{" "}
              and{" "}
              <strong style={{ color: "var(--ink)", fontWeight: 500 }}>performance</strong>.
              Open to freelance work and full-time opportunities — remote or otherwise.
            </p>

            {/* Pull quote */}
            <blockquote className="about-pull">
              "Code that solves real problems — built with craft, shipped with care."
            </blockquote>

            {/* Stats */}
            <div className="about-stats">
              {STATS.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.45 + i * 0.09 }}
                >
                  <h3 style={{
                    fontFamily: "var(--font-head)", fontWeight: 600,
                    fontSize: "2.2rem", color: "var(--wine)", lineHeight: 1,
                  }}>
                    {s.val}
                  </h3>
                  <span style={{
                    fontFamily: "var(--font-body)", fontSize: ".6rem",
                    letterSpacing: ".16em", textTransform: "uppercase",
                    color: "var(--ink-soft)", display: "block", marginTop: ".35rem",
                  }}>
                    {s.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", gap: ".9rem", flexWrap: "wrap", alignItems: "center" }}>
              <Link to="projects" smooth offset={-75} duration={500} className="btn-wine" style={{ cursor: "pointer" }}>
                <span>View Projects</span>
              </Link>
              <a href="/CV/Mariam.pdf" download="Mariam-CV.pdf" className="btn-ghost-wine">
                <span className="arrow-line" />
                Download CV
              </a>
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        .about-grid {
          display: flex;
          flex-direction: column;
          gap: 3rem;
          align-items: center;
        }

        .about-portrait-wrap {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          flex-shrink: 0;
        }

        .about-portrait {
          width: 300px; height: 300px;
          border-radius: 50%;
          background: linear-gradient(160deg, var(--wine), var(--wine-deep));
          position: relative; overflow: hidden;
          border: 4px solid var(--gold);
          box-shadow: 0 0 0 8px rgba(201,161,90,0.12), 0 20px 60px rgba(92,26,46,0.15);
        }

        .about-portrait-frame {
          position: absolute; inset: 12px;
          border-radius: 50%;
          border: 1px solid rgba(247,239,228,.18);
          z-index: 2; pointer-events: none;
        }

        .about-tags {
          display: flex; flex-wrap: wrap;
          gap: .45rem; justify-content: center;
          max-width: 340px;
        }

        .about-tag {
          padding: .22rem .7rem;
          border: 1px solid rgba(201,161,90,0.3);
          border-radius: 100px;
          font-family: var(--font-body);
          font-size: .6rem;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--ink-soft);
          background: var(--cream);
          transition: border-color .3s, color .3s, background .3s;
          cursor: default;
        }
        .about-tag:hover {
          border-color: var(--wine);
          color: var(--wine);
          background: var(--cream);
        }

        .about-pull {
          border-left: 2px solid var(--gold);
          padding-left: 1.25rem;
          margin: 1.5rem 0 2rem;
          font-family: var(--font-head);
          font-style: italic;
          font-size: 1.15rem;
          color: var(--wine);
          line-height: 1.6;
        }

        .about-stats {
          display: flex;
          gap: 2.5rem;
          padding: 1.5rem 0;
          border-top: 1px solid var(--line);
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        @media (min-width: 640px) {
          .about-portrait { width: 320px; height: 320px; }
        }

        @media (min-width: 1024px) {
          .about-grid {
            flex-direction: row;
            gap: 5rem;
            align-items: flex-start;
          }
          .about-portrait-wrap { width: auto; }
          .about-portrait { width: 360px; height: 360px; }
          .about-tags { justify-content: flex-start; }
        }
      `}</style>
    </section>
  );
}
