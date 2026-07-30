import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiUpwork } from "react-icons/si";

const INFO = [
  { icon:<FiMail size={18}/>,   label:"Email",    val:"mariamtec23@gmail.com",  href:"mailto:mariamtec23@gmail.com",                        color:"var(--mint)"   },
  { icon:<FiPhone size={18}/>,  label:"Phone",    val:"+92 349 0802473",         href:"tel:+923490802473",                                    color:"var(--pink)"   },
  { icon:<FiMapPin size={18}/>, label:"Location", val:"Rahim Yar Khan, Pakistan",href:"#",                                                    color:"var(--purple)" },
];

const SOCIALS = [
  { icon:<FiGithub size={17}/>,   href:"https://github.com/MariamFatima23",                         label:"GitHub",   hc:"var(--text)"   },
  { icon:<FiLinkedin size={17}/>, href:"https://www.linkedin.com/in/mariam-fatima-b4a8a22a5/",       label:"LinkedIn", hc:"#60a5fa"        },
  { icon:<SiUpwork size={16}/>,   href:"https://www.upwork.com/freelancers/~01f3336cab792c0fa5",     label:"Upwork",   hc:"#14a800"        },
  { icon:<FiMail size={17}/>,     href:"mailto:mariamtec23@gmail.com",                               label:"Email",    hc:"var(--mint)"    },
];

export default function Contact() {
  const ref    = useRef();
  const inView = useInView(ref, { once:true, margin:"-80px" });
  const formRef = useRef();
  const [status, setStatus] = useState("idle");

  const submit = async (e) => {
    e.preventDefault(); setStatus("loading");
    await new Promise(r => setTimeout(r, 1400));
    setStatus("sent"); formRef.current.reset();
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" ref={ref}
             style={{ background:"rgba(17,24,39,.3)", position:"relative", overflow:"hidden" }}>

      {/* Background gradient blob */}
      <div className="orb" style={{
        width:500, height:300, top:"20%", left:"50%",
        transform:"translateX(-50%)",
        background:"rgba(139,92,246,.1)",
        animationDuration:"12s",
      }}/>

      <div className="wrap" style={{ position:"relative", zIndex:2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:30 }} animate={inView?{opacity:1,y:0}:{}}
          transition={{ duration:.7 }}
          style={{ textAlign:"center", marginBottom:"3.5rem" }}
        >
          <div className="s-label">💬 Contact</div>
          <h2 className="s-title">
            Let&apos;s <span className="grad-text">Work Together</span>
          </h2>
          <p className="s-sub" style={{ margin:".6rem auto 0" }}>
            Have a project in mind? Let&apos;s build something amazing together ✨
          </p>
        </motion.div>

        <div className="contact-layout">

          {/* LEFT */}
          <motion.div
            initial={{ opacity:0, x:-35 }} animate={inView?{opacity:1,x:0}:{}}
            transition={{ duration:.8 }}
          >
            <h3 style={{
              fontFamily:"var(--font-head)", fontWeight:900,
              fontSize:"clamp(1.4rem,3vw,1.85rem)",
              lineHeight:1.25, marginBottom:"1rem",
            }}>
              Have a project idea?<br/>
              <span className="grad-text-pp">Let&apos;s talk!</span>
            </h3>
            <p style={{ color:"var(--muted)", fontSize:".92rem", lineHeight:1.8,
                          marginBottom:"1.75rem", maxWidth:400 }}>
              I&apos;m always open to new projects, creative collaborations and exciting
              opportunities. Drop me a message — I reply within 24 hours!
            </p>

            {/* Contact info */}
            <div style={{ display:"flex", flexDirection:"column", gap:".8rem", marginBottom:"2rem" }}>
              {INFO.map((item,i) => (
                <motion.a
                  key={i} href={item.href}
                  initial={{ opacity:0, x:-20 }} animate={inView?{opacity:1,x:0}:{}}
                  transition={{ delay:.2+i*.1 }}
                  whileHover={{ x:6 }}
                  className="glass"
                  style={{
                    display:"flex", alignItems:"center", gap:".9rem",
                    padding:".9rem 1.1rem", textDecoration:"none",
                  }}
                >
                  <div style={{
                    width:38, height:38, borderRadius:10, flexShrink:0,
                    background:`rgba(var(--${item.color.replace("var(--","").replace(")","")}_rgb, 86,217,185),.1)`,
                    background:"rgba(86,217,185,.08)",
                    border:`1px solid ${item.color}28`,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:item.color,
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <p style={{ color:"var(--muted)", fontSize:".65rem", letterSpacing:".08em",
                                  textTransform:"uppercase", marginBottom:".15rem" }}>
                      {item.label}
                    </p>
                    <p style={{ color:"var(--text)", fontWeight:700, fontSize:".88rem" }}>
                      {item.val}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Socials */}
            <div>
              <p style={{ color:"var(--muted)", fontSize:".68rem", letterSpacing:".1em",
                           textTransform:"uppercase", marginBottom:".75rem" }}>
                Connect With Me
              </p>
              <div style={{ display:"flex", gap:".6rem" }}>
                {SOCIALS.map((s,i) => (
                  <motion.a
                    key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                    aria-label={s.label} whileHover={{ scale:1.15, y:-3 }}
                    style={{
                      width:40, height:40, borderRadius:10,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      background:"rgba(86,217,185,.08)",
                      border:"1px solid rgba(86,217,185,.2)",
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
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            initial={{ opacity:0, x:35 }} animate={inView?{opacity:1,x:0}:{}}
            transition={{ duration:.8, delay:.15 }}
          >
            <div className="glass" style={{ padding:"2rem" }}>
              <p style={{ fontFamily:"var(--font-head)", fontWeight:800,
                           color:"var(--text)", marginBottom:"1.5rem", fontSize:"1.05rem" }}>
                Send Me a Message 🚀
              </p>

              <form ref={formRef} onSubmit={submit}
                    style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>

                <div className="form-row2">
                  <div>
                    <label style={{ color:"var(--muted)", fontSize:".67rem", letterSpacing:".08em",
                                     textTransform:"uppercase", display:"block", marginBottom:".4rem",
                                     fontFamily:"var(--font-body)" }}>
                      Full Name
                    </label>
                    <input type="text" required placeholder="Mariam Khan" className="form-inp"/>
                  </div>
                  <div>
                    <label style={{ color:"var(--muted)", fontSize:".67rem", letterSpacing:".08em",
                                     textTransform:"uppercase", display:"block", marginBottom:".4rem",
                                     fontFamily:"var(--font-body)" }}>
                      Email
                    </label>
                    <input type="email" required placeholder="mariam@email.com" className="form-inp"/>
                  </div>
                </div>

                <div>
                  <label style={{ color:"var(--muted)", fontSize:".67rem", letterSpacing:".08em",
                                   textTransform:"uppercase", display:"block", marginBottom:".4rem",
                                   fontFamily:"var(--font-body)" }}>
                    Subject
                  </label>
                  <input type="text" required placeholder="Project inquiry / Collaboration" className="form-inp"/>
                </div>

                <div>
                  <label style={{ color:"var(--muted)", fontSize:".67rem", letterSpacing:".08em",
                                   textTransform:"uppercase", display:"block", marginBottom:".4rem",
                                   fontFamily:"var(--font-body)" }}>
                    Message
                  </label>
                  <textarea required rows={5}
                            placeholder="Tell me about your project ideas..."
                            className="form-inp" style={{ resize:"none" }}/>
                </div>

                <motion.button
                  type="submit" disabled={status!=="idle"}
                  whileHover={status==="idle"?{ scale:1.02, y:-1 }:{}}
                  whileTap={{ scale:.98 }}
                  style={{
                    padding:".9rem", borderRadius:12, border:"none",
                    fontWeight:800, fontSize:".9rem", fontFamily:"var(--font-head)",
                    cursor: status==="idle" ? "pointer" : "default",
                    display:"flex", alignItems:"center", justifyContent:"center", gap:".55rem",
                    transition:"box-shadow .3s",
                    ...(status==="sent"
                      ? { background:"linear-gradient(135deg,#22c55e,#16a34a)",
                          color:"#fff", boxShadow:"0 0 22px rgba(34,197,94,.3)" }
                      : { background:"linear-gradient(135deg,var(--mint),#3cc9a8)",
                          color:"#0B1220", boxShadow:"0 0 28px rgba(86,217,185,.3)" }),
                  }}
                >
                  {status==="loading" && (
                    <span style={{
                      width:16, height:16,
                      border:"2.5px solid rgba(11,18,32,.3)",
                      borderTopColor:"#0B1220", borderRadius:"50%",
                      animation:"spin .6s linear infinite", display:"inline-block",
                    }}/>
                  )}
                  {status==="loading" && "Sending..."}
                  {status==="sent"    && "✅ Message Sent!"}
                  {status==="idle"    && <><FiSend size={15}/> Send Message 🚀</>}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-layout { display:grid; grid-template-columns:1fr; gap:2.5rem; align-items:start; }
        .form-row2 { display:grid; grid-template-columns:1fr; gap:1rem; }
        @media(min-width:860px) { .contact-layout{ grid-template-columns:1fr 1.2fr; } }
        @media(min-width:480px) { .form-row2{ grid-template-columns:1fr 1fr; } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}
