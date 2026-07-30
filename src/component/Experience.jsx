import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TIMELINE = [
  {
    year:  "2026 – Present",
    role:  "Software Engineer Intern",
    company:"Tech Startup",
    desc:  "Building full-stack features with Next.js, Node.js and integrating AI automation tools. Working on production-grade applications serving thousands of users.",
    tags:  ["Next.js","Node.js","AI","MongoDB"],
    color: "var(--mint)",
    icon:  "💼",
  },
  {
    year:  "2025",
    role:  "MERN Stack Developer Intern",
    company:"Software House",
    desc:  "Developed responsive web applications using React, Express & MongoDB. Built RESTful APIs and implemented user authentication systems.",
    tags:  ["React","Express","MongoDB","REST API"],
    color: "var(--purple)",
    icon:  "🚀",
  },
  {
    year:  "2024",
    role:  "Freelance Developer",
    company:"Upwork · Fiverr",
    desc:  "Delivered 15+ projects for international clients including dashboards, e-commerce platforms, and AI-integrated web applications.",
    tags:  ["React","Node.js","Tailwind","Cloudinary"],
    color: "var(--pink)",
    icon:  "⭐",
  },
  {
    year:  "2023",
    role:  "Frontend Developer",
    company:"Personal Projects",
    desc:  "Started the development journey, mastering HTML/CSS/JS fundamentals and building first React applications with a focus on UI/UX.",
    tags:  ["HTML","CSS","JavaScript","React"],
    color: "#fbbf24",
    icon:  "🌱",
  },
];

export default function Experience() {
  const ref    = useRef();
  const inView = useInView(ref, { once:true, margin:"-80px" });

  return (
    <section id="experience" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}}
          transition={{ duration:.7 }}
          style={{ textAlign:"center", marginBottom:"3.5rem" }}
        >
          <div className="s-label">📌 Journey</div>
          <h2 className="s-title">
            My <span className="grad-text">Experience</span>
          </h2>
          <p className="s-sub" style={{ margin:".6rem auto 0" }}>
            The milestones that shaped my development career
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position:"relative", paddingLeft:"3rem", maxWidth:760, margin:"0 auto" }}>

          {/* Vertical line */}
          <motion.div
            initial={{ scaleY:0 }} animate={inView?{scaleY:1}:{}}
            transition={{ duration:1.2, ease:"easeOut", delay:.2 }}
            style={{
              position:"absolute", left:20, top:0, bottom:0,
              width:2, transformOrigin:"top",
              background:"linear-gradient(180deg, var(--mint), var(--purple), var(--pink), transparent)",
            }}
          />

          {TIMELINE.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity:0, x:-30 }}
              animate={inView?{opacity:1,x:0}:{}}
              transition={{ delay:.3 + i*.15, duration:.7 }}
              style={{ position:"relative", marginBottom: i < TIMELINE.length-1 ? "2.5rem" : 0 }}
            >
              {/* Dot */}
              <motion.div
                initial={{ scale:0 }} animate={inView?{scale:1}:{}}
                transition={{ delay:.4+i*.15, type:"spring" }}
                style={{
                  position:"absolute", left:-37, top:16,
                  width:16, height:16, borderRadius:"50%",
                  background:item.color, border:"3px solid var(--bg)",
                  boxShadow:`0 0 14px ${item.color}66`,
                  zIndex:1,
                }}
              />

              {/* Card */}
              <div className="glass" style={{ padding:"1.4rem 1.5rem" }}>
                <div style={{ display:"flex", alignItems:"flex-start",
                               justifyContent:"space-between", flexWrap:"wrap", gap:".5rem",
                               marginBottom:".65rem" }}>
                  <div>
                    <div style={{ display:"flex", alignItems:"center", gap:".5rem",
                                   marginBottom:".3rem" }}>
                      <span style={{ fontSize:"1.1rem" }}>{item.icon}</span>
                      <h3 style={{ fontFamily:"var(--font-head)", fontWeight:800,
                                    fontSize:"1.02rem", color:"var(--text)" }}>
                        {item.role}
                      </h3>
                    </div>
                    <p style={{ color:item.color, fontSize:".82rem", fontWeight:600 }}>
                      {item.company}
                    </p>
                  </div>
                  <span style={{
                    padding:".22rem .75rem", borderRadius:99, fontSize:".68rem",
                    fontWeight:700, background:`${item.color}14`,
                    border:`1px solid ${item.color}33`, color:item.color,
                    whiteSpace:"nowrap",
                  }}>
                    {item.year}
                  </span>
                </div>

                <p style={{ color:"var(--muted)", fontSize:".88rem", lineHeight:1.75,
                              marginBottom:"1rem" }}>
                  {item.desc}
                </p>

                <div style={{ display:"flex", flexWrap:"wrap", gap:".4rem" }}>
                  {item.tags.map(t => (
                    <span key={t} style={{
                      padding:".2rem .62rem", borderRadius:99,
                      fontSize:".67rem", fontWeight:600,
                      background:"rgba(86,217,185,.08)",
                      border:"1px solid rgba(86,217,185,.2)",
                      color:"var(--mint)",
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
