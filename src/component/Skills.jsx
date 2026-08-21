import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const SKILLS = [
  { num: "01", title: "Frontend Development",  desc: "React, Next.js, Tailwind CSS — pixel-perfect responsive UIs with smooth animations and stellar performance." },
  { num: "02", title: "Backend Development",   desc: "Node.js, Express, REST APIs — robust server-side architecture, authentication and scalable data models." },
  { num: "03", title: "Database Design",       desc: "MongoDB, PostgreSQL, Redis — efficient schemas, indexing strategies and real-time data pipelines." },
  { num: "04", title: "AI Integration",        desc: "OpenAI API, AI agents, automation pipelines — bringing intelligent features into production applications." },
  { num: "05", title: "UI/UX Sensibility",     desc: "Clean layouts, thoughtful typography and intuitive flows — design and development working as one." },
  { num: "06", title: "DevOps & Deployment",   desc: "Vercel, Railway, Cloudinary, CI/CD — shipping reliably and keeping things running smoothly." },
];

export default function Skills() {
  const ref    = useRef();
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} style={{ background: "var(--cream)" }}>
      <div className="wrap">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: "3rem" }}
        >
          <div className="sec-eyebrow">
            <span className="rule" />
            Skills
          </div>
          <h2 className="sec-title" style={{ marginBottom: 0 }}>
            What I bring<br />to the table.
          </h2>
        </motion.div>

        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.num}
              className="card-cream skill-card"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
            >
              <span className="card-num">{s.num}</span>
              <h3 className="skill-card-title">{s.title}</h3>
              <p className="skill-card-desc">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        .skill-card-title {
          font-family: var(--font-head);
          font-weight: 600;
          font-size: 1.05rem;
          color: var(--ink);
          margin-bottom: .5rem;
          transition: color .35s ease;
          letter-spacing: .2px;
        }
        .skill-card-desc {
          font-size: .84rem;
          color: var(--ink-soft);
          line-height: 1.8;
          font-weight: 300;
          transition: color .35s ease;
        }
        .skill-card:hover .skill-card-title { color: var(--cream) !important; }
        .skill-card:hover .skill-card-desc  { color: rgba(247,239,228,.75) !important; }

        @media (min-width: 640px)  { .skills-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .skills-grid { grid-template-columns: repeat(3, 1fr); gap: 1.25rem; } }
      `}</style>
    </section>
  );
}
