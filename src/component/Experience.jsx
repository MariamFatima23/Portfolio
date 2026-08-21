import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TIMELINE = [
  {
    date: "2026 — Present",
    role: "Software Engineer Intern",
    company: "Tech Startup",
    desc: "Building full-stack features with Next.js, Node.js and integrating AI automation tools. Working on production-grade applications serving thousands of users.",
    tags: ["Next.js", "Node.js", "AI", "MongoDB"],
  },
  {
    date: "2025",
    role: "MERN Stack Developer Intern",
    company: "Software House",
    desc: "Developed responsive web applications using React, Express & MongoDB. Built RESTful APIs and implemented user authentication systems.",
    tags: ["React", "Express", "MongoDB", "REST API"],
  },
  {
    date: "2024",
    role: "Freelance Developer",
    company: "Upwork · Fiverr",
    desc: "Delivered 15+ projects for international clients — dashboards, e-commerce platforms, and AI-integrated web applications with 5-star reviews.",
    tags: ["React", "Node.js", "Tailwind", "Cloudinary"],
  },
  {
    date: "2023",
    role: "Frontend Developer",
    company: "Personal Projects",
    desc: "Began the development journey, mastering HTML/CSS/JS fundamentals and building first React applications with a focus on UI/UX.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
  },
];

export default function Experience() {
  const ref    = useRef();
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} style={{ background: "var(--cream)" }}>
      <div className="wrap">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="sec-eyebrow">
            <span className="rule" />
            Experience
          </div>
          <h2 className="sec-title">Where I've worked<br />and studied.</h2>
        </motion.div>

        <div className="exp-timeline">
          {/* Vertical line */}
          <motion.div
            className="exp-vert-line"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          />

          {TIMELINE.map((item, i) => (
            <motion.div
              key={i}
              className="tl-item"
              initial={{ opacity: 0, x: -22 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
            >
              {/* dot */}
              <motion.div
                className="tl-dot"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.15, type: "spring", stiffness: 220 }}
              />

              <div className="tl-content">
                {/* date */}
                <div style={{
                  fontFamily: "var(--font-body)",
                  fontSize: ".62rem",
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--wine-soft)",
                  marginBottom: ".5rem",
                }}>
                  {item.date}
                </div>

                {/* role + company */}
                <h3 style={{
                  fontFamily: "var(--font-head)", fontWeight: 600,
                  fontSize: "1.2rem", color: "var(--ink)",
                  marginBottom: ".2rem", letterSpacing: ".2px",
                }}>
                  {item.role}
                </h3>
                <p style={{
                  fontFamily: "var(--font-body)", fontSize: ".8rem",
                  color: "var(--wine-soft)", letterSpacing: ".06em",
                  marginBottom: ".75rem", fontWeight: 400,
                }}>
                  {item.company}
                </p>
                <p style={{
                  color: "var(--ink-soft)", fontSize: ".88rem",
                  lineHeight: 1.85, fontWeight: 300,
                  maxWidth: "600px", marginBottom: "1rem",
                }}>
                  {item.desc}
                </p>

                {/* tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
                  {item.tags.map(t => (
                    <span key={t} style={{
                      fontFamily: "var(--font-body)", fontSize: ".6rem",
                      letterSpacing: ".1em", textTransform: "uppercase",
                      color: "var(--wine-soft)", border: "1px solid var(--line)",
                      borderRadius: "100px", padding: ".22rem .65rem",
                      background: "var(--cream)",
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .exp-timeline {
          position: relative;
          padding-left: 2.75rem;
          max-width: 780px;
        }

        .exp-vert-line {
          position: absolute;
          top: 0; bottom: 0;
          left: 6px;
          width: 1px;
          background: var(--line);
          transform-origin: top;
        }

        .tl-item {
          position: relative;
          margin-bottom: 2.75rem;
        }
        .tl-item:last-child { margin-bottom: 0; }

        .tl-dot {
          position: absolute;
          left: -2.25rem; top: .95rem;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: var(--wine);
          box-shadow: 0 0 0 4px rgba(92,26,46,.14);
          z-index: 1;
        }

      background: var(--cream-2);
          border: 1px solid rgba(201,161,90,0.22);
          border-radius: 14px;
          padding: 1.5rem 1.75rem;
          transition: border-color .35s ease, box-shadow .35s ease;
        }
        .tl-content:hover {
          border-color: rgba(92,26,46,.3);
          box-shadow: 0 8px 32px rgba(92,26,46,.06);
        }

        @media (min-width: 640px) {
          .tl-content { padding: 1.75rem 2.25rem; }
        }
      `}</style>
    </section>
  );
}
