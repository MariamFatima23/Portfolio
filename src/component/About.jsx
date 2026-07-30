import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FiDownload } from "react-icons/fi";
import { Link } from "react-scroll";

const BADGES = [
  { label:"React",      color:"#61DAFB", angle:0,   r:140 },
  { label:"JavaScript",  color:"#F0DB4F", angle:45,  r:145 },
  { label:"Node.js",    color:"#68A063", angle:90,  r:140 },
  { label:"MongoDB",    color:"#47A248", angle:135, r:145 },
  { label:"Next.js",    color:"#ffffff", angle:180, r:140 },
  { label:"TypeScript", color:"#3178C6", angle:225, r:145 },
  { label:"Animation",  color:"#FF69B4", angle:270, r:140 },
  { label:"Tailwind",   color:"#38BDF8", angle:315, r:145 },
];
const FACTS = [
  { val:"10+", label:"Projects",   color:"var(--mint)"   },
  { val:"10+", label:"Clients",    color:"var(--pink)"   },
  { val:"3+",  label:"Years Exp",  color:"var(--purple)" },
  { val:"5⭐", label:"Rating",     color:"#fbbf24"       },
];

export default function About() {
  const ref  = useRef();
  const inView = useInView(ref, { once:true, margin:"-100px" });

  return (
    <section id="about" ref={ref}>
      <div className="wrap">
        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}}
          transition={{ duration:.7 }}
          style={{ textAlign:"center", marginBottom:"3.5rem" }}
        >
          <div className="s-label">✦ About Me</div>
          <h2 className="s-title">
            Passionate <span className="grad-text">Developer</span>
          </h2>
          <p className="s-sub" style={{ margin:".6rem auto 0" }}>
            Building digital experiences with code and creativity
          </p>
        </motion.div>

        <div className="about-layout">
          {/* LEFT: avatar with badges */}
          <motion.div
            initial={{ opacity:0, scale:.8 }}
            animate={inView?{opacity:1,scale:1}:{}}
            transition={{ duration:.8, ease:"easeOut" }}
            style={{ display:"flex", justifyContent:"center" }}
          >
            <div style={{ position:"relative", width:290, height:290 }}>
              {/* Profile circle */}
              <div style={{
                width:"100%", height:"100%", borderRadius:"50%",
                background:"linear-gradient(145deg,#1a0d35,#111827)",
                border:"3px solid rgba(86,217,185,.4)",
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow:"0 0 50px rgba(86,217,185,.15), 0 0 100px rgba(139,92,246,.1)",
                position:"relative", overflow:"hidden",
              }}>
                <div style={{
                  position:"absolute", inset:0, borderRadius:"50%",
                  background:"radial-gradient(circle at 40% 40%, rgba(86,217,185,.1), transparent 65%)",
                }}/>
                <div style={{ fontSize:100, zIndex:1 }}>👩‍💻</div>
              </div>

              {/* Orbit badges */}
              {BADGES.map((b,i) => {
                const rad = b.angle * Math.PI / 180;
                const cx  = 145 + b.r * Math.cos(rad);
                const cy  = 145 + b.r * Math.sin(rad);
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity:0, scale:0 }}
                    animate={inView?{opacity:1,scale:1}:{}}
                    transition={{ delay:.3 + i*.1, type:"spring" }}
                    whileHover={{ scale:1.15 }}
                    style={{
                      position:"absolute", left:cx-32, top:cy-14,
                      background:"rgba(17,24,39,.92)",
                      border:`1px solid ${b.color}44`,
                      borderRadius:8, padding:".25rem .65rem",
                      fontSize:".67rem", fontWeight:700, color:b.color,
                      whiteSpace:"nowrap", cursor:"default",
                      boxShadow:`0 0 12px ${b.color}22`,
                    }}
                  >
                    {b.label}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT: text */}
          <motion.div
            initial={{ opacity:0, x:40 }}
            animate={inView?{opacity:1,x:0}:{}}
            transition={{ duration:.8, ease:"easeOut", delay:.2 }}
          >
            <h3 style={{
              fontFamily:"var(--font-head)", fontWeight:900,
              fontSize:"clamp(1.5rem,3vw,2rem)",
              marginBottom:"1.1rem", lineHeight:1.2,
            }}>
              Turning ideas into{" "}
              <span className="grad-text-pp">living products</span>
            </h3>

            <div style={{ color:"var(--muted)", fontSize:".95rem",
                           lineHeight:1.85, display:"flex", flexDirection:"column", gap:".9rem",
                           marginBottom:"1.75rem" }}>
              <p>
                I&apos;m a <span style={{color:"var(--mint)",fontWeight:600}}>Full Stack Developer</span>{" "}
                specializing in MERN Stack, Next.js and AI-powered applications.
                I build responsive, scalable and user-friendly digital products.
              </p>
              <p>
                From pixel-perfect frontends to robust backend architectures, I deliver complete
                solutions with a focus on{" "}
                <span style={{color:"var(--pink)",fontWeight:600}}>user experience</span> and{" "}
                <span style={{color:"var(--purple)",fontWeight:600}}>performance</span>.
              </p>
              <p>
                Currently exploring the intersection of{" "}
                <span style={{color:"var(--mint)",fontWeight:600}}>AI automation</span> and
                modern web — building smart tools that make developers&apos; lives easier.
              </p>
            </div>

            {/* Stats */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:".8rem", marginBottom:"1.75rem" }}>
              {FACTS.map((f,i) => (
                <motion.div
                  key={i}
                  initial={{ opacity:0, y:20 }}
                  animate={inView?{opacity:1,y:0}:{}}
                  transition={{ delay:.4+i*.1 }}
                  className="glass"
                  style={{ padding:".85rem .5rem", textAlign:"center" }}
                >
                  <div style={{ fontSize:"1.35rem", fontWeight:900, color:f.color,
                                  fontFamily:"var(--font-head)" }}>{f.val}</div>
                  <div style={{ color:"var(--muted)", fontSize:".68rem",
                                  marginTop:".2rem", fontWeight:600 }}>{f.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ display:"flex", flexWrap:"wrap", gap:".85rem" }}>
              <Link to="projects" smooth offset={-68} duration={500}
                    className="btn-mint" style={{ cursor:"pointer" }}>
                View Projects →
              </Link>
              <Link to="contact" smooth offset={-68} duration={500}
                    className="btn-outline" style={{ cursor:"pointer" }}>
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .about-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }
        @media(min-width:860px) {
          .about-layout { grid-template-columns: 1fr 1.2fr; }
        }
      `}</style>
    </section>
  );
}
