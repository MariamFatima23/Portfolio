import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";

const LINKS = [
  { label:"Home",       to:"home"       },
  { label:"About",      to:"about"      },
  { label:"Skills",     to:"skills"     },
  { label:"Projects",   to:"projects"   },
  { label:"Experience", to:"experience" },
  { label:"Contact",    to:"contact"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const [active,   setActive]   = useState("home");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 55);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else       document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? "navbar-blur" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: .7, ease: "easeOut" }}
      >
        <div className="wrap">
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                         height: scrolled ? 62 : 76, transition:"height .4s" }}>
            {/* Logo */}
            <a href="#" style={{ textDecoration:"none" }}>
              <span style={{ fontFamily:"var(--font-head)", fontWeight:900, fontSize:"1.25rem" }}>
                <span className="grad-text-mp">Mariam</span>
                <span style={{ color:"var(--mint)" }}>.dev</span>
              </span>
            </a>

            {/* Desktop links */}
            <ul className="desk" style={{ gap:"2.2rem", listStyle:"none", margin:0 }}>
              {LINKS.map(l => (
                <li key={l.to}>
                  <Link to={l.to} spy smooth offset={-68} duration={500}
                        onSetActive={() => setActive(l.to)}
                        className={`nav-link ${active===l.to?"active":""}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right */}
            <div style={{ display:"flex", alignItems:"center", gap:".75rem" }}>
              <a href="#" className="btn-mint desk"
                 style={{ padding:".52rem 1.2rem", fontSize:".78rem" }}>
                <FiDownload size={13} /> Hire Me
              </a>
              <button className="mob"
                      onClick={() => setOpen(v=>!v)}
                      aria-label="Menu"
                      style={{
                        background:"rgba(86,217,185,.1)",
                        border:"1px solid rgba(86,217,185,.3)",
                        borderRadius:9, width:38, height:38,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        cursor:"pointer", color:"var(--mint)",
                      }}>
                {open ? <FiX size={18}/> : <FiMenu size={18}/>}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            onClick={() => setOpen(false)}
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.6)",
                     backdropFilter:"blur(5px)", zIndex:199 }}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <aside className={`drawer ${open?"open":""}`}>
        <div style={{ display:"flex", justifyContent:"space-between",
                       alignItems:"center", marginBottom:"2.5rem" }}>
          <span style={{ fontFamily:"var(--font-head)", fontWeight:900, fontSize:"1.1rem" }}>
            <span className="grad-text-mp">Mariam</span>
            <span style={{ color:"var(--mint)" }}>.dev</span>
          </span>
          <button onClick={() => setOpen(false)}
                  style={{ background:"transparent", border:"none",
                             color:"var(--muted)", cursor:"pointer", fontSize:"1.3rem",
                             display:"flex", alignItems:"center" }}>
            <FiX/>
          </button>
        </div>

        <nav style={{ display:"flex", flexDirection:"column", gap:".2rem" }}>
          {LINKS.map((l,i) => (
            <Link key={l.to} to={l.to} spy smooth offset={-68} duration={500}
                  onClick={() => setOpen(false)}
                  style={{
                    padding:".72rem 1rem", borderRadius:10,
                    fontSize:".95rem", fontWeight:600,
                    color: active===l.to ? "var(--mint)" : "var(--muted)",
                    background: active===l.to ? "rgba(86,217,185,.08)" : "transparent",
                    borderLeft: active===l.to ? "2px solid var(--mint)" : "2px solid transparent",
                    cursor:"pointer", transition:"all .25s",
                    transitionDelay:`${i*40}ms`,
                    fontFamily:"var(--font-body)",
                  }}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div style={{ marginTop:"auto" }}>
          <div className="divider"/>
      <a href="/CV/Mariam.pdf" download="Mariam-CV.pdf" className="btn-outline">
  <FiDownload size={15}/> Download CV
</a>
        </div>
      </aside>
    </>
  );
}
