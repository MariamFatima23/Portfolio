import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";
import { SiUpwork } from "react-icons/si";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-wrap">
        <div className="hero-inner">

          {/* ── LEFT: Text ── */}
          <div className="hero-text">

            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <span className="hero-eyebrow-rule" />
              Portfolio — 2026
            </motion.div>

            <h1 className="hero-h1">
              <span className="hero-line">
                <span className="hero-rise" style={{ animationDelay: ".3s" }}>Mariam</span>
              </span>
              <span className="hero-line">
                <em className="hero-rise hero-name-em" style={{ animationDelay: ".5s" }}>Fatima</em>
              </span>
            </h1>

            <motion.div
              className="hero-role"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <TypeAnimation
                sequence={[
                  600,
                  "Full Stack Developer",  2400,
                  "", 400,
                  "MERN Stack Engineer",   2400,
                  "", 400,
                  "AI App Builder",        2400,
                  "", 400,
                  "Next.js Specialist",    2400,
                  "", 400,
                ]}
                speed={55}
                deletionSpeed={75}
                repeat={Infinity}
                cursor={true}
              />
            </motion.div>

            <motion.p
              className="hero-desc"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.35 }}
            >
              Based in Rahim Yar Khan, Pakistan —{" "}
              <strong style={{ color: "var(--wine)", fontWeight: 500 }}>available remotely</strong>.
              Building scalable, beautiful products from concept to deployment.
            </motion.p>

            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.48 }}
            >
              <Link to="skills" smooth offset={-75} duration={500} className="btn-wine" style={{ cursor: "pointer" }}>
                <span>View My Work</span>
              </Link>
              <Link to="contact" smooth offset={-75} duration={500} className="btn-ghost-wine" style={{ cursor: "pointer" }}>
                <span className="arrow-line" />
                Let's connect
              </Link>
            </motion.div>

            <motion.div
              className="hero-socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            >
              {[
                { icon: <FiGithub size={16} />,   href: "https://github.com/MariamFatima23",                     label: "GitHub"   },
                { icon: <FiLinkedin size={16} />, href: "https://www.linkedin.com/in/mariam-fatima-b4a8a22a5/",   label: "LinkedIn" },
                { icon: <SiUpwork size={15} />,   href: "https://www.upwork.com/freelancers/~01f3336cab792c0fa5", label: "Upwork"   },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label} className="hero-social-btn">
                  {s.icon}
                </a>
              ))}
              <span className="hero-social-sep" />
              <a href="/CV/Mariam.pdf" download="Mariam-CV.pdf" className="hero-cv-link">
                <FiDownload size={13} /><span>CV</span>
              </a>
            </motion.div>
          </div>

          {/* ── RIGHT: Photo ── */}
          <motion.div
            className="hero-photo-col"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="hero-photo-wrap">
              {/* gold ring border */}
              <div className="hero-photo-ring" />

              <div className="hero-photo-frame">
                <img
                  src="/images/mariam.png"
                  alt="Mariam Fatima"
                  style={{
                    width: "100%", height: "100%",
                    objectFit: "cover", objectPosition: "top center",
                    display: "block",
                  }}
                  onError={e => {
                    e.target.style.display = "none";
                    e.target.parentElement.style.background = "linear-gradient(160deg, var(--wine), var(--wine-deep))";
                    e.target.parentElement.innerHTML += `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--font-head);font-style:italic;font-size:5rem;color:rgba(247,239,228,0.2);font-weight:600;">MF</div>`;
                  }}
                />
              </div>

              {/* floating badge */}
              <motion.div
                className="hero-badge"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="hero-badge-num">10+</span>
                <span className="hero-badge-label">Projects</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 76px;
          padding-bottom: 3rem;
          background: var(--cream);
          overflow: hidden;
        }

        .hero-wrap {
          width: 100%;
          max-width: 1140px;
          margin: 0 auto;
          padding: 2rem 1.5rem;
        }

        .hero-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
        }

        /* ---- Text ---- */
        .hero-text { width: 100%; text-align: center; }

        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 12px;
          font-family: var(--font-body);
          font-size: .65rem; letter-spacing: .22em;
          text-transform: uppercase; color: var(--wine-soft);
          margin-bottom: 1.25rem;
          opacity: 0; animation: riseIn .8s ease .2s forwards;
        }
        .hero-eyebrow-rule {
          width: 30px; height: 1px; background: var(--gold);
          display: inline-block;
        }

        .hero-h1 {
          font-family: var(--font-head); font-weight: 600;
          font-size: clamp(3.5rem, 14vw, 9rem);
          line-height: .92; color: var(--ink);
          margin-bottom: 1.25rem; letter-spacing: -.5px;
        }
        .hero-line { display: block; overflow: hidden; padding-bottom: .06em; }
        .hero-rise {
          display: block; transform: translateY(110%);
          animation: lineUp 1s cubic-bezier(.16,.9,.25,1) forwards;
        }
        .hero-name-em { font-style: italic; color: var(--wine); }

        .hero-role {
          font-family: var(--font-head); font-style: italic;
          font-size: clamp(.92rem, 2.5vw, 1.25rem);
          color: var(--ink-soft);
          height: 2rem; line-height: 2rem;
          margin-bottom: 1rem; overflow: hidden;
        }

        .hero-desc {
          font-size: clamp(.82rem, 1.8vw, .95rem);
          color: var(--ink-soft); line-height: 1.85;
          max-width: 460px; margin: 0 auto 1.75rem; font-weight: 300;
        }

        .hero-cta {
          display: flex; flex-wrap: wrap; gap: 1rem;
          justify-content: center; margin-bottom: 1.5rem; align-items: center;
        }

        .hero-socials {
          display: flex; align-items: center;
          gap: .5rem; justify-content: center; flex-wrap: wrap;
        }
        .hero-social-btn {
          width: 36px; height: 36px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid var(--line); color: var(--ink-soft);
          text-decoration: none; transition: border-color .3s, color .3s;
        }
        .hero-social-btn:hover { border-color: var(--wine); color: var(--wine); }
        .hero-social-sep {
          width: 1px; height: 18px; background: var(--line);
          display: inline-block; margin: 0 .2rem;
        }
        .hero-cv-link {
          display: flex; align-items: center; gap: .35rem;
          font-family: var(--font-body); font-size: .65rem;
          letter-spacing: .14em; text-transform: uppercase;
          color: var(--ink-soft); text-decoration: none; transition: color .3s;
        }
        .hero-cv-link:hover { color: var(--wine); }

        /* ---- Photo right ---- */
        .hero-photo-col { flex-shrink: 0; }

        .hero-photo-wrap {
          position: relative;
          display: inline-block;
        }

        /* spinning gold dashed ring */
        .hero-photo-ring {
          position: absolute;
          inset: -14px;
          border-radius: 50%;
          border: 1.5px dashed rgba(201,161,90,0.45);
          animation: spinRing 18s linear infinite;
          pointer-events: none;
        }

        .hero-photo-frame {
          width: clamp(200px, 28vw, 320px);
          height: clamp(200px, 28vw, 320px);
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid var(--gold);
          position: relative;
          background: linear-gradient(160deg, var(--wine), var(--wine-deep));
        }

        .hero-badge {
          position: absolute;
          bottom: 8px; right: -12px;
          background: var(--cream-2);
          border: 1px solid var(--line);
          border-radius: 12px;
          padding: .65rem .9rem;
          display: flex; flex-direction: column;
          align-items: center; gap: .1rem;
          min-width: 56px;
        }
        .hero-badge-num {
          font-family: var(--font-head); font-size: 1.3rem;
          font-weight: 600; color: var(--wine); line-height: 1;
        }
        .hero-badge-label {
          font-size: .52rem; letter-spacing: .12em;
          text-transform: uppercase; color: var(--ink-soft);
          font-family: var(--font-body);
        }

        /* ---- Desktop ---- */
        @media (min-width: 640px) {
          .hero-wrap { padding: 2rem 2rem; }
        }
        @media (min-width: 1024px) {
          .hero-inner {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            gap: 4rem;
          }
          .hero-text    { text-align: left; flex: 1; }
          .hero-eyebrow { justify-content: flex-start; }
          .hero-desc    { margin: 0 0 1.75rem; }
          .hero-cta     { justify-content: flex-start; }
          .hero-socials { justify-content: flex-start; }
          .hero-wrap    { padding: 2rem 2.75rem; }
        }
      `}</style>
    </section>
  );
}
