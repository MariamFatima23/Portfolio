import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiHeart } from "react-icons/fi";
import { SiUpwork } from "react-icons/si";
import { Link } from "react-scroll";

const NAV = [
  { label:"Home",       to:"home"       },
  { label:"About",      to:"about"      },
  { label:"Skills",     to:"skills"     },
  { label:"Projects",   to:"projects"   },
  { label:"Experience", to:"experience" },
  { label:"Contact",    to:"contact"    },
];

const SOCIALS = [
  { icon:<FiGithub size={16}/>,   href:"https://github.com/MariamFatima23",                         label:"GitHub",   hc:"var(--text)"   },
  { icon:<FiLinkedin size={16}/>, href:"https://www.linkedin.com/in/mariam-fatima-b4a8a22a5/",       label:"LinkedIn", hc:"#60a5fa"        },
  { icon:<SiUpwork size={15}/>,   href:"https://www.upwork.com/freelancers/~01f3336cab792c0fa5",     label:"Upwork",   hc:"#14a800"        },
  { icon:<FiMail size={16}/>,     href:"mailto:mariamtec23@gmail.com",                               label:"Email",    hc:"var(--mint)"    },
];

export default function Footer() {
  return (
    <footer style={{ borderTop:"1px solid rgba(86,217,185,.12)", position:"relative" }}>
      {/* Top glow */}
      <div style={{
        position:"absolute", top:0, left:"50%", transform:"translateX(-50%)",
        width:"45%", height:1,
        background:"linear-gradient(90deg,transparent,var(--mint),var(--pink),transparent)",
      }}/>

      <div className="wrap" style={{ padding:"4rem 1.5rem 2rem" }}>
        <div className="footer-grid">

          {/* Brand */}
          <div>
            <p style={{ fontFamily:"var(--font-head)", fontWeight:900,
                          fontSize:"1.3rem", marginBottom:".75rem" }}>
              <span className="grad-text-mp">Mariam</span>
              <span style={{ color:"var(--mint)" }}>.dev</span>
            </p>
            <p style={{ color:"var(--muted)", fontSize:".85rem", lineHeight:1.8,
                          maxWidth:250, marginBottom:"1.25rem" }}>
              Building digital experiences with code &amp; creativity 💻✨
            </p>
            <div style={{ display:"flex", gap:".55rem" }}>
              {SOCIALS.map((s,i) => (
                <motion.a
                  key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label} whileHover={{ scale:1.15, y:-3 }}
                  style={{
                    width:34, height:34, borderRadius:9,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    background:"rgba(86,217,185,.08)",
                    border:"1px solid rgba(86,217,185,.18)",
                    color:"var(--muted)", textDecoration:"none", transition:"color .25s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = s.hc}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p style={{ fontFamily:"var(--font-head)", fontWeight:800, color:"var(--text)",
                          fontSize:".78rem", letterSpacing:".1em", textTransform:"uppercase",
                          marginBottom:"1rem" }}>
              Quick Links
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:".5rem" }}>
              {NAV.map(l => (
                <Link key={l.to} to={l.to} smooth offset={-68} duration={500}
                      style={{
                        color:"var(--muted)", fontSize:".85rem", cursor:"pointer",
                        textDecoration:"none", transition:"all .25s",
                        display:"flex", alignItems:"center", gap:".4rem",
                        fontFamily:"var(--font-body)",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color="var(--mint)"; e.currentTarget.style.paddingLeft=".35rem"; }}
                      onMouseLeave={e => { e.currentTarget.style.color="var(--muted)"; e.currentTarget.style.paddingLeft="0"; }}>
                  <span style={{ color:"var(--mint)", fontSize:".55rem" }}>▸</span> {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Availability card */}
          <div>
            <p style={{ fontFamily:"var(--font-head)", fontWeight:800, color:"var(--text)",
                          fontSize:".78rem", letterSpacing:".1em", textTransform:"uppercase",
                          marginBottom:"1rem" }}>
              Work With Me
            </p>
            <div className="glass" style={{
              padding:"1.25rem",
              background:"linear-gradient(135deg, rgba(86,217,185,.08), rgba(244,114,182,.05))",
              borderColor:"rgba(86,217,185,.25)",
            }}>
              <div style={{ display:"flex", alignItems:"center", gap:".45rem", marginBottom:".5rem" }}>
                <span className="online-dot"/>
                <span style={{ color:"#4ade80", fontWeight:700, fontSize:".78rem",
                                 fontFamily:"var(--font-body)" }}>
                  Available for hire
                </span>
              </div>
              <p style={{ color:"var(--muted)", fontSize:".82rem", lineHeight:1.65,
                           marginBottom:".9rem", fontFamily:"var(--font-body)" }}>
                Open to freelance projects &amp; full-time roles.
              </p>
              <Link to="contact" smooth offset={-68} duration={500}>
                <motion.button
                  whileHover={{ scale:1.03, y:-1 }}
                  style={{
                    padding:".55rem 1.1rem", borderRadius:8, border:"none",
                    background:"linear-gradient(135deg,var(--mint),#3cc9a8)",
                    color:"#0B1220", fontWeight:800, fontSize:".78rem",
                    cursor:"pointer", fontFamily:"var(--font-head)",
                  }}>
                  Get In Touch ✨
                </motion.button>
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"/>

        {/* Bottom bar */}
        <div style={{
          display:"flex", flexWrap:"wrap", gap:".85rem",
          justifyContent:"space-between", alignItems:"center",
        }}>
          <p style={{ color:"var(--muted)", fontSize:".78rem", fontFamily:"var(--font-body)" }}>
            © {new Date().getFullYear()} Mariam.dev · All rights reserved.
          </p>
          <p style={{ color:"var(--muted)", fontSize:".78rem",
                       display:"flex", alignItems:"center", gap:".35rem",
                       fontFamily:"var(--font-body)" }}>
            Built with <FiHeart size={12} color="var(--pink)"/> by Mariam
          </p>
          <Link to="home" smooth offset={-68} duration={600}>
            <motion.button
              whileHover={{ scale:1.1, y:-2 }}
              style={{
                width:34, height:34, borderRadius:8,
                border:"1px solid rgba(86,217,185,.25)",
                background:"rgba(86,217,185,.08)",
                color:"var(--mint)", cursor:"pointer",
                display:"flex", alignItems:"center", justifyContent:"center",
              }}
              aria-label="Back to top">
              <FiArrowUp size={14}/>
            </motion.button>
          </Link>
        </div>
      </div>

      <style>{`
        .footer-grid { display:grid; grid-template-columns:1fr; gap:2rem; margin-bottom:2.5rem; }
        @media(min-width:600px) { .footer-grid{ grid-template-columns:1fr 1fr; } }
        @media(min-width:900px) { .footer-grid{ grid-template-columns:1.3fr 1fr 1.2fr; } }
      `}</style>
    </footer>
  );
}
