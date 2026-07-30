import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { FiGithub, FiLinkedin, FiArrowDown, FiDownload } from "react-icons/fi";
import { SiUpwork } from "react-icons/si";
import { MdRocketLaunch } from "react-icons/md";

/* Floating background blobs */
const BLOBS = [
  { size:320, x:"8%",  y:"15%", color:"rgba(139,92,246,.18)",  dur:8,  delay:0   },
  { size:260, x:"72%", y:"60%", color:"rgba(244,114,182,.14)", dur:10, delay:2   },
  { size:200, x:"50%", y:"20%", color:"rgba(86,217,185,.1)",   dur:12, delay:4   },
  { size:180, x:"15%", y:"70%", color:"rgba(86,217,185,.12)",  dur:9,  delay:1   },
];

export default function Hero() {
  return (
    <section id="home" style={{
      minHeight:"100vh", display:"flex", alignItems:"center",
      overflow:"hidden", paddingTop:80,
    }}>
      {/* Background blobs */}
      {BLOBS.map((b,i) => (
        <div key={i} className="orb" style={{
          width:b.size, height:b.size,
          left:b.x, top:b.y,
          background:b.color,
          animationDuration:`${b.dur}s`,
          animationDelay:`${b.delay}s`,
        }}/>
      ))}

      <div className="wrap" style={{ paddingTop:"2rem", paddingBottom:"4rem" }}>
        <div className="hero-grid">

          {/* ── LEFT ── */}
          <motion.div
            initial={{ opacity:0, x:-50 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:.9, ease:"easeOut" }}
          >
            {/* Badge */}
            <motion.div
              className="hero-badge"
              initial={{ opacity:0, scale:.8 }}
              animate={{ opacity:1, scale:1 }}
              transition={{ delay:.3 }}
            >
              <span>✨</span> MERN Stack Developer &amp; AI Engineer
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity:0, y:30 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:.4, duration:.8 }}
              style={{
                fontFamily:"var(--font-head)", fontWeight:900,
                fontSize:"clamp(2.4rem,5.5vw,4.2rem)",
                lineHeight:1.08, marginBottom:".9rem",
              }}
            >
              Hi, I&apos;m{" "}
              <span className="grad-text">Mariam</span>{" "}
              <span style={{ fontSize:"clamp(1.8rem,4vw,3rem)" }}>👋</span>
            </motion.h1>

            {/* Type animation */}
            <motion.div
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:.7 }}
              style={{
                fontSize:"clamp(1rem,2.2vw,1.35rem)",
                fontWeight:600, color:"var(--mint)",
                marginBottom:"1.25rem", minHeight:"2.2rem",
                fontFamily:"var(--font-head)",
              }}
            >
              <TypeAnimation
                sequence={[
                  "I build scalable web apps 🚀", 2000,
                  "I create AI-powered solutions 🤖", 2000,
                  "I design beautiful user experiences ✨", 2000,
                  "I'm a MERN Stack Developer 💻", 2000,
                  "I'm a Next.js Developer ⚡", 2000,
                ]}
                speed={55}
                deletionSpeed={75}
                repeat={Infinity}
              />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:.9 }}
              style={{ color:"var(--muted)", fontSize:".97rem", lineHeight:1.8,
                        maxWidth:480, marginBottom:"2rem" }}
            >
              Full Stack Developer specializing in{" "}
              <span style={{ color:"var(--mint)",   fontWeight:600 }}>MERN Stack</span>,{" "}
              <span style={{ color:"var(--purple)", fontWeight:600 }}>Next.js</span>, and{" "}
              <span style={{ color:"var(--pink)",   fontWeight:600 }}>AI Automation</span>.
              Building modern, high-performance web applications with clean code.
            </motion.p>

            {/* Status */}
            <motion.div
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:1.0 }}
              style={{ display:"flex", flexWrap:"wrap", gap:"1.25rem",
                        alignItems:"center", marginBottom:"2rem" }}
            >
              <div style={{ display:"flex", alignItems:"center", gap:".45rem",
                             fontSize:".83rem", color:"var(--muted)" }}>
                <span>📍</span> Rahim Yar Khan, Pakistan · Remote
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:".45rem",
                             fontSize:".83rem", color:"#4ade80" }}>
                <span className="online-dot"/> Available for hire
              </div>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:1.1 }}
              style={{ display:"flex", flexWrap:"wrap", gap:".9rem", marginBottom:"2.25rem" }}
            >
              <Link to="projects" smooth offset={-68} duration={500}
                    className="btn-mint" style={{ cursor:"pointer" }}>
                <MdRocketLaunch size={16}/> View My Work
              </Link>
        <a href="/CV/Mariam.pdf" download="Mariam-CV.pdf" className="btn-outline">
  <FiDownload size={15}/> Download CV
</a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:1.25 }}
              style={{ display:"flex", alignItems:"center", gap:".6rem" }}
            >
              {[
                { icon:<FiGithub   size={17}/>, href:"https://github.com/MariamFatima23",                                                label:"GitHub"   },
                { icon:<FiLinkedin size={17}/>, href:"https://www.linkedin.com/in/mariam-fatima-b4a8a22a5/",                             label:"LinkedIn" },
                { icon:<SiUpwork   size={16}/>, href:"https://www.upwork.com/freelancers/~01f3336cab792c0fa5",                           label:"Upwork"   },
              ].map((s,i) => (
                <motion.a
                  key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label} whileHover={{ scale:1.15, y:-3 }}
                  style={{
                    width:38, height:38, borderRadius:10,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    background:"rgba(86,217,185,.08)",
                    border:"1px solid rgba(86,217,185,.22)",
                    color:"var(--muted)", textDecoration:"none", transition:"color .25s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.color="var(--mint)"}
                  onMouseLeave={e => e.currentTarget.style.color="var(--muted)"}
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Clean Profile Photo ── */}
          <motion.div
            initial={{ opacity:0, x:50 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:.9, ease:"easeOut", delay:.2 }}
            style={{ display:"flex", justifyContent:"center", alignItems:"center" }}
          >
            <div className="hero-float" style={{ position:"relative" }}>

              {/* Outer glow ring */}
              <div style={{
                position:"absolute", inset:-3, borderRadius:"50%",
                background:"linear-gradient(135deg, var(--mint), var(--pink), var(--purple))",
                padding:3, borderRadius:"50%",
              }}>
                <div style={{ width:"100%", height:"100%", borderRadius:"50%", background:"var(--bg)" }}/>
              </div>

              {/* Soft glow behind */}
              <div style={{
                position:"absolute", inset:-20, borderRadius:"50%",
                background:"radial-gradient(circle, rgba(86,217,185,.18) 0%, rgba(244,114,182,.1) 50%, transparent 70%)",
                filter:"blur(12px)",
                zIndex:0,
              }}/>

              {/* Photo circle */}
              <div style={{
                width:320, height:320, borderRadius:"50%",
                overflow:"hidden", position:"relative", zIndex:1,
                border:"3px solid transparent",
                backgroundImage:"linear-gradient(var(--bg),var(--bg)), linear-gradient(135deg,var(--mint),var(--pink),var(--purple))",
                backgroundOrigin:"border-box",
                backgroundClip:"padding-box, border-box",
              }}>
                <img
                  src="/images/mariam.png"
                  alt="Mariam Fatima"
                  style={{
                    width:"100%", height:"100%",
                    objectFit:"cover", objectPosition:"top center",
                    display:"block",
                  }}
                  onError={e => {
                    e.target.style.display = "none";
                    e.target.parentElement.style.background = "linear-gradient(145deg,#1a0d35,#111827)";
                    e.target.parentElement.innerHTML += '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:100px;">👩‍💻</div>';
                  }}
                />
              </div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y:[0,8,0] }} transition={{ duration:1.8, repeat:Infinity }}
        style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)",
                  cursor:"pointer" }}
      >
        <Link to="about" smooth offset={-68} duration={500}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:".35rem",
                         color:"var(--muted)" }}>
            <span style={{ fontSize:".62rem", letterSpacing:".12em", textTransform:"uppercase" }}>Scroll</span>
            <FiArrowDown size={16} color="var(--mint)"/>
          </div>
        </Link>
      </motion.div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: center;
        }
        @media (min-width:900px) {
          .hero-grid { grid-template-columns: 1.15fr 1fr; }
        }
      `}</style>
    </section>
  );
}
