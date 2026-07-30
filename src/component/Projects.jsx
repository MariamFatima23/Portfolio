import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const PROJECTS = [
  {
    id:1,
    title:"AI Nutrition App",
    desc: "AI-powered nutrition tracking with personalized meal recommendations. Users can scan food, get instant nutritional info and AI-generated diet plans.",
    tags: ["React","Node.js","MongoDB","OpenAI API"],
    gradient:"linear-gradient(135deg,#56D9B9,#8B5CF6)",
    emoji:"🥗",
    github:"https://github.com",
    featured:true,
  },
  {
    id:2,
    title:"Skill Center E-Portal",
    desc: "A modern e-learning platform where users can browse courses, enroll, and manage their learning experience with a secure authentication system and dynamic admin dashboard..",
    tags: ["Next.js","MongoDB","Cloudinary","Tailwind"],
    gradient:"linear-gradient(135deg,#F472B6,#8B5CF6)",
    emoji:"🎓",
    github:"https://github.com",
    featured:true,
  },
  {
    id:3,
    title:"Hamza Investment Dashboard",
    desc: " Hamza Invest is an investment-focused platform that provides users with a structured interface to explore investment opportunities and manage financial information. It includes a responsive design, user-friendly dashboard, and secure data management features.",
    tags: ["React","Recharts","Node.js","PostgreSQL"],
    gradient:"linear-gradient(135deg,#8B5CF6,#56D9B9)",
    emoji:"📊",
    github:"https://github.com",
    featured:true,
  },
  {
    
    id:4,
    title:"Nivessa",
    desc: "Nivessa is a modern web platform designed with a clean and responsive interface to deliver a smooth user experience. The project focuses on intuitive navigation, modern UI components, and scalable architecture for future enhancements.",
    tags: ["React","Express","MongoDB","Stripe"],
    gradient:"linear-gradient(135deg,#F472B6,#56D9B9)",
    emoji:"🛒",
    github:"https://github.com",
  },
 
 
];

function ProjectCard({ project, index, inView }) {
  const [hov, setHov] = useState(false);

  return (
    <motion.div
      initial={{ opacity:0, y:50 }}
      animate={inView?{opacity:1,y:0}:{}}
      transition={{ delay:index*.12, duration:.7 }}
      whileHover={{ y:-10, scale:1.02 }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      className="proj-card glass"
      style={{
        display:"flex", flexDirection:"column",
        borderColor: hov ? "rgba(86,217,185,.45)" : "rgba(86,217,185,.15)",
        boxShadow: hov
          ? "0 0 0 1px rgba(86,217,185,.15), 0 25px 60px rgba(86,217,185,.1), 0 0 60px rgba(139,92,246,.08)"
          : "none",
        transition:"border-color .35s, box-shadow .35s",
      }}
    >
      {/* Image area */}
      <div className="proj-img-wrap">
        <div className="proj-img-placeholder" style={{
          background: project.gradient, display:"flex",
          alignItems:"center", justifyContent:"center", flexDirection:"column",
          gap:".5rem",
        }}>
          <span style={{ fontSize:"3rem" }}>{project.emoji}</span>
          {project.featured && (
            <span style={{
              background:"rgba(0,0,0,.35)", padding:".2rem .7rem",
              borderRadius:99, fontSize:".65rem", fontWeight:700, color:"#fff",
            }}>⭐ Featured</span>
          )}
        </div>
        {/* Gradient overlay on hover */}
        <div style={{
          position:"absolute", inset:0,
          background: hov ? "rgba(0,0,0,.25)" : "rgba(0,0,0,0)",
          transition:"background .35s",
        }}/>
      </div>

      {/* Content */}
      <div style={{ padding:"1.35rem", display:"flex", flexDirection:"column",
                     flex:1 }}>
        <h3 style={{
          fontFamily:"var(--font-head)", fontWeight:800, fontSize:"1rem",
          marginBottom:".5rem", color: hov ? "var(--mint)" : "var(--text)",
          transition:"color .3s",
        }}>
          {project.title}
        </h3>

        <p style={{ color:"var(--muted)", fontSize:".83rem", lineHeight:1.65,
                     marginBottom:"1rem", flex:1,
                     display:"-webkit-box", WebkitLineClamp:3,
                     WebkitBoxOrient:"vertical", overflow:"hidden" }}>
          {project.desc}
        </p>

        {/* Tags */}
        <div style={{ display:"flex", flexWrap:"wrap", gap:".35rem", marginBottom:"1.1rem" }}>
          {project.tags.map(t => (
            <span key={t} style={{
              padding:".2rem .6rem", borderRadius:99, fontSize:".66rem", fontWeight:600,
              background:"rgba(86,217,185,.08)", border:"1px solid rgba(86,217,185,.22)",
              color:"var(--mint)",
            }}>{t}</span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display:"flex", gap:"1rem",
                       borderTop:"1px solid rgba(86,217,185,.1)", paddingTop:".9rem" }}>
          {[
            { icon:<FiGithub size={14}/>, label:"Code",      href:project.github, hc:"var(--text)" },
          ].map((lk,i) => (
            <a key={i} href={lk.href} target="_blank" rel="noopener noreferrer"
               style={{
                 display:"flex", alignItems:"center", gap:".4rem",
                 color:"var(--muted)", textDecoration:"none",
                 fontSize:".8rem", fontWeight:700, transition:"color .25s",
                 fontFamily:"var(--font-body)",
               }}
               onMouseEnter={e => e.currentTarget.style.color = lk.hc}
               onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}
            >
              {lk.icon} {lk.label}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref    = useRef();
  const inView = useInView(ref, { once:true, margin:"-60px" });

  return (
    <section id="projects" ref={ref}
             style={{ background:"rgba(17,24,39,.3)" }}>
      <div className="wrap">
        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}}
          transition={{ duration:.7 }}
          style={{ textAlign:"center", marginBottom:"3rem" }}
        >
          <div className="s-label">🚀 Portfolio</div>
          <h2 className="s-title">
            Featured <span className="grad-text">Projects</span>
          </h2>
          <p className="s-sub" style={{ margin:".6rem auto 0" }}>
            Real-world applications built with passion and purpose
          </p>
        </motion.div>

        {/* Grid */}
        <div className="proj-grid">
          {PROJECTS.map((p,i) => (
            <ProjectCard key={p.id} project={p} index={i} inView={inView}/>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity:0 }} animate={inView?{opacity:1}:{}}
          transition={{ delay:.8 }}
          style={{ textAlign:"center", marginTop:"3rem" }}
        >
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"
             className="btn-outline">
            <FiGithub size={16}/> View All on GitHub
          </a>
        </motion.div>
      </div>

      <style>{`
        .proj-grid { display:grid; grid-template-columns:1fr; gap:1.5rem; }
        @media(min-width:600px)  { .proj-grid{ grid-template-columns:repeat(2,1fr); } }
        @media(min-width:1024px) { .proj-grid{ grid-template-columns:repeat(3,1fr); } }
      `}</style>
    </section>
  );
}
