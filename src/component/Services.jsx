import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const SERVICES = [
  {
    icon:"🚀",
    title:"Full Stack Development",
    desc:"Complete web applications from database to UI. MERN stack, Next.js, REST APIs with clean architecture and best practices.",
    color:"var(--mint)",
    gradient:"linear-gradient(135deg, rgba(86,217,185,.12), rgba(86,217,185,.04))",
    border:"rgba(86,217,185,.25)",
    tags:["React","Node.js","MongoDB","Express"],
  },
  {
    icon:"🎨",
    title:"Frontend Development",
    desc:"Pixel-perfect, responsive interfaces with smooth animations. Focus on performance, accessibility and exceptional user experience.",
    color:"var(--pink)",
    gradient:"linear-gradient(135deg, rgba(244,114,182,.12), rgba(244,114,182,.04))",
    border:"rgba(244,114,182,.25)",
    tags:["React","Next.js","Tailwind","Framer Motion"],
  },
  {
    icon:"🤖",
    title:"AI Automation",
    desc:"Integrate AI into your workflow. LangChain agents, OpenAI API, automated pipelines and smart chatbots for modern businesses.",
    color:"var(--purple)",
    gradient:"linear-gradient(135deg, rgba(139,92,246,.12), rgba(139,92,246,.04))",
    border:"rgba(139,92,246,.25)",
    tags:["OpenAI","Automation","Agents"],
  },
  {
    icon:"📊",
    title:"Dashboard Development",
    desc:"Data-rich dashboards with real-time analytics, interactive charts, filters and export features for data-driven decisions.",
    color:"#fbbf24",
    gradient:"linear-gradient(135deg, rgba(251,191,36,.1), rgba(251,191,36,.03))",
    border:"rgba(251,191,36,.25)",
    tags:["Recharts","React","PostgreSQL"],
  },
];

export default function Services() {
  const ref    = useRef();
  const inView = useInView(ref, { once:true, margin:"-80px" });

  return (
    <section id="services" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}}
          transition={{ duration:.7 }}
          style={{ textAlign:"center", marginBottom:"3.5rem" }}
        >
          <div className="s-label">💼 What I Offer</div>
          <h2 className="s-title">
            My <span className="grad-text">Services</span>
          </h2>
          <p className="s-sub" style={{ margin:".6rem auto 0" }}>
            End-to-end solutions tailored to your project needs
          </p>
        </motion.div>

        <div className="services-grid">
          {SERVICES.map((s,i) => (
            <motion.div
              key={i}
              initial={{ opacity:0, y:40 }}
              animate={inView?{opacity:1,y:0}:{}}
              transition={{ delay:.1 + i*.15, duration:.7 }}
              whileHover={{ y:-6, scale:1.02 }}
              className="glass service-card"
              style={{
                background:s.gradient,
                borderColor:s.border,
              }}
            >
              {/* Icon */}
              <div style={{
                width:56, height:56, borderRadius:16, margin:"0 auto 1.25rem",
                background:`${s.color}14`, border:`1px solid ${s.color}30`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:"1.6rem",
              }}>
                {s.icon}
              </div>

              <h3 style={{
                fontFamily:"var(--font-head)", fontWeight:800,
                fontSize:"1rem", color:"var(--text)", marginBottom:".65rem",
              }}>
                {s.title}
              </h3>

              <p style={{
                color:"var(--muted)", fontSize:".85rem", lineHeight:1.75,
                marginBottom:"1.25rem",
              }}>
                {s.desc}
              </p>

              <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"center", gap:".38rem" }}>
                {s.tags.map(t => (
                  <span key={t} style={{
                    padding:".18rem .6rem", borderRadius:99,
                    fontSize:".66rem", fontWeight:600,
                    background:`${s.color}12`,
                    border:`1px solid ${s.color}28`,
                    color:s.color,
                  }}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .services-grid { display:grid; grid-template-columns:1fr; gap:1.5rem; }
        @media(min-width:600px)  { .services-grid{ grid-template-columns:repeat(2,1fr); } }
        @media(min-width:1024px) { .services-grid{ grid-template-columns:repeat(4,1fr); } }
      `}</style>
    </section>
  );
}
