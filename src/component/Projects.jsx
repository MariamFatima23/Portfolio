import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const PROJECTS = [
  {
    n: "01", title: "AI Nutrition App",
    desc: "AI-powered nutrition tracking with personalized meal recommendations and AI-generated diet plans.",
    tags: ["React", "Node.js", "MongoDB", "OpenAI"],
    github: "https://github.com/MariamFatima23", live: null,
  },
  {
    n: "02", title: "Skill Center E-Portal",
    desc: "Modern e-learning platform with course browsing, enrollment, secure auth and dynamic admin dashboard.",
    tags: ["Next.js", "MongoDB", "Cloudinary", "Tailwind"],
    github: "https://github.com/MariamFatima23", live: null,
  },
  {
    n: "03", title: "Hamza Investment Dashboard",
    desc: "Investment platform with structured interface to explore opportunities and manage financial data.",
    tags: ["React", "Recharts", "Node.js", "PostgreSQL"],
    github: "https://github.com/MariamFatima23", live: null,
  },
  {
    n: "04", title: "Nivessa",
    desc: "Modern web platform with clean responsive UI, intuitive navigation and scalable architecture.",
    tags: ["React", "Express", "MongoDB", "Stripe"],
    github: "https://github.com/MariamFatima23", live: null,
  },
];

function ProjectRow({ p, inView, delay }) {
  const [hov, setHov] = useState(false);

  return (
    <motion.div
      className="proj-row"
      style={{ background: hov ? "rgba(92,26,46,0.04)" : "transparent" }}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <span className="proj-num">{p.n}</span>

      <div className="proj-main">
        <h3
          className="proj-title"
          style={{
            transform: hov ? "translateX(10px)" : "translateX(0)",
            color: hov ? "var(--wine)" : "var(--ink)",
          }}
        >
          {p.title}
        </h3>
        <p className="proj-desc">{p.desc}</p>
      </div>

      <div className="proj-tags">
        {p.tags.map(t => (
          <span key={t} className="proj-tag">{t}</span>
        ))}
      </div>

      <div className="proj-links">
        <motion.a
          href={p.github} target="_blank" rel="noopener noreferrer"
          aria-label="GitHub" whileHover={{ scale: 1.12 }}
          style={{
            width: 36, height: 36, borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1px solid var(--line)",
            color: "var(--ink-soft)", textDecoration: "none",
            transition: "all .3s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--wine)"; e.currentTarget.style.color = "var(--wine)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--line)";  e.currentTarget.style.color = "var(--ink-soft)"; }}
        >
          <FiGithub size={14} />
        </motion.a>
        {p.live && (
          <motion.a
            href={p.live} target="_blank" rel="noopener noreferrer"
            aria-label="Live" whileHover={{ scale: 1.12 }}
            style={{
              width: 36, height: 36, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "1px solid var(--line)",
              color: "var(--ink-soft)", textDecoration: "none",
              transition: "all .3s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--wine)"; e.currentTarget.style.color = "var(--wine)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--line)";  e.currentTarget.style.color = "var(--ink-soft)"; }}
          >
            <FiExternalLink size={14} />
          </motion.a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref    = useRef();
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" ref={ref} style={{ background: "var(--cream)" }}>
      <div className="wrap">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="sec-eyebrow">
            <span className="rule" />
            Selected Work
          </div>
          <h2 className="sec-title">Projects I'm<br />proud of.</h2>
        </motion.div>

        <div style={{ borderTop: "1px solid var(--line)" }}>
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.n} p={p} inView={inView} delay={0.1 + i * 0.1} />
          ))}
        </div>

        <motion.div
          style={{ textAlign: "center", marginTop: "3rem" }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <a
            href="https://github.com/MariamFatima23"
            target="_blank" rel="noopener noreferrer"
            className="btn-ghost-wine"
          >
            <span className="arrow-line" />
            View all on GitHub
          </a>
        </motion.div>
      </div>

      <style>{`
        .proj-row {
          display: grid;
          grid-template-columns: 2.5rem 1fr;
          gap: 1rem 1.25rem;
          align-items: start;
          padding: 1.75rem .75rem;
          border-bottom: 1px solid var(--line);
          border-radius: 10px;
          transition: background .35s ease;
          cursor: default;
        }

        .proj-num {
          font-family: var(--font-head);
          font-style: italic;
          color: var(--gold);
          font-size: .9rem;
          padding-top: .25rem;
        }

        .proj-main { grid-column: 2; }

        .proj-title {
          font-family: var(--font-head);
          font-weight: 600;
          font-size: clamp(1.3rem, 3.5vw, 1.9rem);
          line-height: 1.1;
          margin-bottom: .4rem;
          transition: color .35s ease, transform .35s ease;
        }

        .proj-desc {
          font-size: .82rem;
          color: var(--ink-soft);
          line-height: 1.75;
          font-weight: 300;
          max-width: 500px;
        }

        .proj-tags {
          display: none;
          gap: .45rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .proj-tag {
          font-family: var(--font-body);
          font-size: .6rem;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--wine-soft);
          border: 1px solid rgba(201,161,90,0.3);
          border-radius: 100px;
          padding: .25rem .7rem;
          background: transparent;
        }

        .proj-links {
          display: flex;
          gap: .4rem;
          align-items: center;
          padding-top: .75rem;
          grid-column: 2;
        }

        @media (min-width: 700px) {
          .proj-row {
            grid-template-columns: 3rem 1fr auto auto;
            align-items: center;
          }
          .proj-main  { grid-column: auto; }
          .proj-tags  { display: flex; }
          .proj-links { grid-column: auto; padding-top: 0; }
        }

        @media (min-width: 1024px) {
          .proj-row { padding: 2.1rem 1rem; gap: 1.5rem; }
        }
      `}</style>
    </section>
  );
}
