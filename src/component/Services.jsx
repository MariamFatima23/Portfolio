import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const SERVICES = [
  {
    num: "01", title: "Full Stack Development",
    desc: "Complete web applications from database to UI — MERN stack, Next.js, REST APIs with clean, scalable architecture.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    num: "02", title: "Frontend Development",
    desc: "Pixel-perfect, responsive interfaces with smooth animations. Focused on performance and exceptional user experience.",
    tags: ["React", "Next.js", "Tailwind", "Framer"],
  },
  {
    num: "03", title: "AI Automation",
    desc: "Integrate AI into your workflow — OpenAI API, automated pipelines and smart chatbots built for production.",
    tags: ["OpenAI", "AI Agents", "Automation"],
  },
  {
    num: "04", title: "Dashboard & Analytics",
    desc: "Data-rich dashboards with real-time analytics, interactive charts, role-based access and export features.",
    tags: ["Recharts", "React", "PostgreSQL"],
  },
];

export default function Services() {
  const ref    = useRef();
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} style={{ background: "var(--cream)" }}>
      <div className="wrap">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="sec-eyebrow">
            <span className="rule" />
            What I Offer
          </div>
          <h2 className="sec-title">My Services</h2>
        </motion.div>

        <div className="srv-grid">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.num}
              className="card-cream"
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.65 }}
            >
              <span className="card-num">{s.num}</span>
              <h3 style={{
                fontFamily: "var(--font-head)", fontWeight: 600,
                fontSize: "1.1rem", color: "var(--ink)",
                marginBottom: ".5rem", transition: "color .35s ease",
              }}>
                {s.title}
              </h3>
              <div style={{
                width: 22, height: 1, background: "var(--gold)",
                marginBottom: "1rem", transition: "background .35s ease",
              }} />
              <p style={{
                fontSize: ".85rem", color: "var(--ink-soft)",
                lineHeight: 1.8, fontWeight: 300,
                marginBottom: "1.25rem", transition: "color .35s ease",
              }}>
                {s.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
                {s.tags.map(t => (
                  <span key={t} style={{
                    fontFamily: "var(--font-body)", fontSize: ".58rem",
                    letterSpacing: ".1em", textTransform: "uppercase",
                    color: "var(--wine-soft)", border: "1px solid var(--line)",
                    borderRadius: "100px", padding: ".2rem .6rem",
                    background: "var(--cream)", transition: "all .35s ease",
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .srv-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.1rem;
        }
        @media (min-width: 640px)  { .srv-grid { grid-template-columns: repeat(2,1fr); } }
        @media (min-width: 1200px) { .srv-grid { grid-template-columns: repeat(4,1fr); gap: 1.25rem; } }

        /* wine hover: text goes cream */
        .card-cream:hover h3 { color: var(--cream) !important; }
        .card-cream:hover p  { color: rgba(247,239,228,.75) !important; }
        .card-cream:hover span[style] { color: rgba(247,239,228,.6) !important; border-color: rgba(247,239,228,.2) !important; background: transparent !important; }
      `}</style>
    </section>
  );
}
