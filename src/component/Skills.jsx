import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const FRONTEND = [
  { name:"React.js",    icon:"⚛️",  color:"#61DAFB" },
  { name:"Next.js",     icon:"▲",   color:"#ffffff"  },
  //{ name:"TypeScript",  icon:"🔷",  color:"#3178C6"  },
  { name:"Tailwind",    icon:"🎨",  color:"#38BDF8"  },
  { name:"Redux",       icon:"🔄",  color:"#764ABC"  },
  { name:"JavaScript",  icon:"🟨",  color:"#F7DF1E"  },
];

const BACKEND = [
  { name:"Node.js",     icon:"🟩",  color:"#68A063"  },
  { name:"Express",     icon:"🚀",  color:"#ffffff"  },
  { name:"MongoDB",     icon:"🍃",  color:"#47A248"  },
 // { name:"PostgreSQL",  icon:"🐘",  color:"#336791"  },
  { name:"Redis",       icon:"🔴",  color:"#DC382D"  },
  { name:"REST APIs",   icon:"🔗",  color:"#56D9B9"  },
];

const AI = [
 // { name:"LangChain",   icon:"🦜",  color:"#F472B6"  },
  { name:"AI Agents",   icon:"🤖",  color:"#8B5CF6"  },
  { name:"OpenAI API",  icon:"✨",  color:"#10B981"  },
  { name:"Automation",  icon:"⚙️",  color:"#F59E0B"  },
  { name:"Cloudinary",  icon:"☁️",  color:"#3448C5"  },
  { name:"Firebase",    icon:"🔥",  color:"#FFCA28"  },
];

function SkillBubble({ skill, i, inView }) {
  return (
    <motion.div
      className="skill-bubble glass"
      initial={{ opacity:0, scale:.6, rotate:-10 }}
      animate={inView ? { opacity:1, scale:1, rotate:0 } : {}}
      transition={{ delay: i * .07, type:"spring", stiffness:200 }}
      whileHover={{ scale:1.12, rotate:4, boxShadow:`0 0 28px ${skill.color}33` }}
      style={{
        borderColor: `${skill.color}28`,
        cursor:"default",
      }}
    >
      <span style={{ fontSize:"1.6rem" }}>{skill.icon}</span>
      <span style={{ fontSize:".73rem", fontWeight:700, color:skill.color,
                      fontFamily:"var(--font-body)", textAlign:"center" }}>
        {skill.name}
      </span>
    </motion.div>
  );
}

function SkillGroup({ title, color, skills, inView, baseDelay=0 }) {
  return (
    <motion.div
      className="glass"
      initial={{ opacity:0, y:30 }}
      animate={inView?{opacity:1,y:0}:{}}
      transition={{ duration:.7, delay:baseDelay }}
      style={{ padding:"1.6rem" }}
    >
      <div style={{ display:"flex", alignItems:"center", gap:".6rem", marginBottom:"1.25rem" }}>
        <div style={{
          width:8, height:28, borderRadius:99,
          background:`linear-gradient(180deg, ${color}, transparent)`,
        }}/>
        <h3 style={{ fontFamily:"var(--font-head)", fontWeight:800,
                      fontSize:"1rem", color:"var(--text)" }}>{title}</h3>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:".65rem" }}>
        {skills.map((s,i) => (
          <SkillBubble key={s.name} skill={s} i={i+baseDelay*10} inView={inView}/>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref    = useRef();
  const inView = useInView(ref, { once:true, margin:"-80px" });

  return (
    <section id="skills" ref={ref}
             style={{ background:"rgba(17,24,39,.3)" }}>
      <div className="wrap">
        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}}
          transition={{ duration:.7 }}
          style={{ textAlign:"center", marginBottom:"3.5rem" }}
        >
          <div className="s-label">⚡ Expertise</div>
          <h2 className="s-title">
            Skills &amp; <span className="grad-text">Technologies</span>
          </h2>
          <p className="s-sub" style={{ margin:".6rem auto 0" }}>
            A curated stack of modern tools I use to build exceptional products
          </p>
        </motion.div>

        {/* Three columns */}
        <div className="skills-grid">
          <SkillGroup title="Frontend"  color="var(--mint)"   skills={FRONTEND} inView={inView} baseDelay={0}   />
          <SkillGroup title="Backend"   color="var(--purple)" skills={BACKEND}  inView={inView} baseDelay={0.15}/>
          <SkillGroup title="AI & Tools" color="var(--pink)"  skills={AI}       inView={inView} baseDelay={0.3} />
        </div>
      </div>

      <style>{`
        .skills-grid { display:grid; grid-template-columns:1fr; gap:1.5rem; }
        @media(min-width:700px)  { .skills-grid{ grid-template-columns:1fr 1fr; } }
        @media(min-width:1024px) { .skills-grid{ grid-template-columns:1fr 1fr 1fr; } }
      `}</style>
    </section>
  );
}
