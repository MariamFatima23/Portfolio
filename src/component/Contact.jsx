import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiUpwork } from "react-icons/si";

// ─────────────────────────────────────────────
// FORMSPREE setup:
// 1. Jao: https://formspree.io  → Free signup
// 2. "New Form" banao → email: mariamtec23@gmail.com
// 3. Milegi ID jaise: xabcd1234
// 4. Neeche replace karo "YOUR_FORM_ID" → apni ID
// ─────────────────────────────────────────────
const FORMSPREE_ID = "YOUR_FORM_ID";

const SOCIALS = [
  { icon: <FiGithub size={16} />,    href: "https://github.com/MariamFatima23",                     label: "GitHub"   },
  { icon: <FiLinkedin size={16} />,  href: "https://www.linkedin.com/in/mariam-fatima-b4a8a22a5/",   label: "LinkedIn" },
  { icon: <SiUpwork size={15} />,    href: "https://www.upwork.com/freelancers/~01f3336cab792c0fa5", label: "Upwork"   },
];

export default function Contact() {
  const ref    = useRef();
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm]   = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method:  "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body:    JSON.stringify({
          name:    form.name,
          email:   form.email,
          message: form.message,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" ref={ref} style={{ background: "var(--cream)" }}>
      <div className="wrap">

        {/* Header */}
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <div className="sec-eyebrow" style={{ justifyContent: "center" }}>
            <span className="rule" />
            Contact
            <span className="rule" />
          </div>
          <h2 className="sec-title" style={{ margin: "0 auto", textAlign: "center" }}>
            Let's create something <em style={{ fontStyle: "italic", color: "var(--wine)" }}>bold.</em>
          </h2>
        </motion.div>

        {/* Wine band */}
        <motion.div
          className="contact-band"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* glow */}
          <div style={{
            position: "absolute", inset: 0, borderRadius: "inherit",
            background: "radial-gradient(ellipse 70% 60% at 85% 15%, rgba(201,161,90,.18), transparent 55%)",
            pointerEvents: "none",
          }} />

          <div className="contact-band-inner">

            {/* ── LEFT: info ── */}
            <div className="contact-left">

              <p style={{
                color: "rgba(247,239,228,.55)", fontSize: ".82rem",
                lineHeight: 1.85, fontWeight: 300, maxWidth: "360px",
                marginBottom: "2rem",
              }}>
                Have a project in mind? Fill the form or reach out directly — I'll get back to you within 24 hours.
              </p>

              {/* Contact rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>

                {/* Email */}
                <a href="mailto:mariamtec23@gmail.com" className="contact-info-row">
                  <div className="contact-info-icon"><FiMail size={15} /></div>
                  <div>
                    <p className="contact-info-label">Email</p>
                    <p className="contact-info-value">mariamtec23@gmail.com</p>
                  </div>
                </a>

                {/* Location */}
                <div className="contact-info-row" style={{ cursor: "default" }}>
                  <div className="contact-info-icon"><FiMapPin size={15} /></div>
                  <div>
                    <p className="contact-info-label">Location</p>
                    <p className="contact-info-value">Rahim Yar Khan · Remote</p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div style={{ display: "flex", gap: ".55rem", marginTop: "1.75rem" }}>
                {SOCIALS.map((s, i) => (
                  <motion.a
                    key={i} href={s.href}
                    target="_blank" rel="noopener noreferrer"
                    aria-label={s.label}
                    whileHover={{ y: -3 }}
                    className="contact-social-btn"
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* ── RIGHT: form ── */}
            <div className="contact-right">
              <div className="contact-form-box">

                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                      display: "flex", flexDirection: "column",
                      alignItems: "center", justifyContent: "center",
                      padding: "3rem 1rem", textAlign: "center", gap: "1rem",
                    }}
                  >
                    <div style={{
                      width: 56, height: 56, borderRadius: "50%",
                      border: "1.5px solid var(--gold)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <span style={{ color: "var(--gold)", fontSize: "1.4rem" }}>✓</span>
                    </div>
                    <h3 style={{
                      fontFamily: "var(--font-head)", fontStyle: "italic",
                      fontSize: "1.4rem", color: "var(--cream)",
                    }}>
                      Message Sent!
                    </h3>
                    <p style={{ color: "rgba(247,239,228,.6)", fontSize: ".85rem", maxWidth: "260px", lineHeight: 1.8 }}>
                      Thank you! I'll reply to <strong style={{ color: "var(--gold)" }}>{form.email || "your email"}</strong> within 24 hours.
                    </p>
                    <button onClick={() => setStatus("idle")} className="contact-reset-btn">
                      Send Another
                    </button>
                  </motion.div>

                ) : (
                  <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

                    <div className="contact-form-row">
                      <div>
                        <label className="contact-label">Your Name</label>
                        <input
                          className="contact-inp" type="text" name="name"
                          required placeholder="Mariam Fatima"
                          value={form.name} onChange={onChange}
                        />
                      </div>
                      <div>
                        <label className="contact-label">Your Email</label>
                        <input
                          className="contact-inp" type="email" name="email"
                          required placeholder="you@email.com"
                          value={form.email} onChange={onChange}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="contact-label">Message</label>
                      <textarea
                        className="contact-inp" name="message"
                        required rows={5}
                        placeholder="Tell me about your project..."
                        value={form.message} onChange={onChange}
                        style={{ resize: "none" }}
                      />
                    </div>

                    {status === "error" && (
                      <p style={{
                        color: "#f87171", fontSize: ".8rem",
                        fontFamily: "var(--font-body)",
                      }}>
                        Something went wrong. Please try again or email directly.
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: .97 }}
                      disabled={status === "sending"}
                      className="contact-submit-btn"
                      style={{ opacity: status === "sending" ? .7 : 1 }}
                    >
                      <FiSend size={13} />
                      <span>{status === "sending" ? "Sending…" : "Send Message"}</span>
                    </motion.button>

                    <p style={{
                      textAlign: "center", fontSize: ".7rem",
                      color: "rgba(247,239,228,.3)",
                      fontFamily: "var(--font-body)",
                    }}>
                      Message goes directly to mariamtec23@gmail.com
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </motion.div>

      </div>

      <style>{`
        .contact-band {
          background: linear-gradient(145deg, var(--wine), var(--wine-deep));
          border-radius: 24px;
          padding: 3rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .contact-band-inner {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          position: relative; z-index: 1;
        }

        /* Info rows */
        .contact-info-row {
          display: flex;
          align-items: center;
          gap: .85rem;
          text-decoration: none;
          transition: opacity .25s;
        }
        .contact-info-row:hover { opacity: .8; }

        .contact-info-icon {
          width: 36px; height: 36px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid rgba(247,239,228,.18);
          border-radius: 50%;
          color: var(--gold);
        }

        .contact-info-label {
          font-family: var(--font-body);
          font-size: .58rem; letter-spacing: .16em;
          text-transform: uppercase;
          color: rgba(247,239,228,.4);
          margin-bottom: .15rem;
        }
        .contact-info-value {
          font-family: var(--font-body);
          font-size: .85rem; font-weight: 400;
          color: var(--cream);
        }

        /* WhatsApp button */
        .whatsapp-btn {
          display: inline-flex; align-items: center; gap: .55rem;
          padding: .75rem 1.5rem;
          background: #25D366;
          color: #fff;
          border-radius: 100px;
          font-family: var(--font-body);
          font-size: .72rem; font-weight: 500;
          letter-spacing: .1em; text-transform: uppercase;
          text-decoration: none;
          transition: opacity .3s, transform .3s;
        }
        .whatsapp-btn:hover { opacity: .88; transform: translateY(-2px); }

        /* Social buttons */
        .contact-social-btn {
          width: 36px; height: 36px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid rgba(247,239,228,.2);
          color: rgba(247,239,228,.55);
          text-decoration: none;
          transition: all .3s;
        }
        .contact-social-btn:hover {
          border-color: var(--gold);
          color: var(--gold);
        }

        /* Form box */
        .contact-form-box {
          background: rgba(247,239,228,.06);
          border: 1px solid rgba(247,239,228,.12);
          border-radius: 18px;
          padding: 2rem 1.75rem;
          backdrop-filter: blur(10px);
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        .contact-label {
          display: block;
          font-family: var(--font-body);
          font-size: .6rem; letter-spacing: .16em;
          text-transform: uppercase;
          color: rgba(247,239,228,.45);
          margin-bottom: .45rem;
        }

        .contact-inp {
          width: 100%;
          background: rgba(247,239,228,.07);
          border: 1px solid rgba(247,239,228,.15);
          border-radius: 10px;
          padding: .82rem 1rem;
          color: var(--cream);
          font-family: var(--font-body);
          font-size: .88rem; font-weight: 300;
          outline: none;
          transition: border-color .3s;
        }
        .contact-inp::placeholder { color: rgba(247,239,228,.22); }
        .contact-inp:focus { border-color: var(--gold); }

        .contact-submit-btn {
          display: flex; align-items: center; justify-content: center;
          gap: .5rem; padding: .95rem;
          background: var(--gold); color: var(--wine-deep);
          border: none; border-radius: 100px;
          font-family: var(--font-body);
          font-size: .72rem; letter-spacing: .18em;
          text-transform: uppercase; font-weight: 500;
          cursor: pointer; width: 100%;
          transition: opacity .3s;
        }
        .contact-submit-btn:hover { opacity: .88; }

        .contact-reset-btn {
          margin-top: .5rem;
          background: transparent;
          border: 1px solid rgba(247,239,228,.25);
          color: rgba(247,239,228,.7);
          border-radius: 100px;
          padding: .6rem 1.4rem;
          cursor: pointer;
          font-family: var(--font-body);
          font-size: .7rem; letter-spacing: .12em;
          text-transform: uppercase;
          transition: all .3s;
        }
        .contact-reset-btn:hover {
          border-color: var(--gold);
          color: var(--gold);
        }

        @media (min-width: 640px) {
          .contact-band { padding: 4rem 3rem; }
          .contact-form-row { grid-template-columns: 1fr 1fr; }
        }

        @media (min-width: 1024px) {
          .contact-band-inner {
            flex-direction: row;
            align-items: flex-start;
            gap: 4rem;
          }
          .contact-left  { flex: 1; }
          .contact-right { flex: 1; }
          .contact-band  { padding: 5rem 4rem; }
        }
      `}</style>
    </section>
  );
}
