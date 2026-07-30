import { useEffect, useRef, useState } from "react";
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";

/* Custom cursor */
function CustomCursor() {
  const dot  = useRef();
  const ring = useRef();

  useEffect(() => {
    let rx = 0, ry = 0;
    const move = (e) => {
      const { clientX: x, clientY: y } = e;
      if (dot.current)  { dot.current.style.left  = x+"px"; dot.current.style.top  = y+"px"; }
      // ring lags slightly
      rx += (x - rx) * 0.14;
      ry += (y - ry) * 0.14;
      if (ring.current) { ring.current.style.left = rx+"px"; ring.current.style.top = ry+"px"; }
    };
    const raf = () => { requestAnimationFrame(raf); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={dot}  className="cursor-dot"  style={{ display: window.innerWidth < 1024 ? "none" : "block" }} />
      <div ref={ring} className="cursor-ring" style={{ display: window.innerWidth < 1024 ? "none" : "block" }} />
    </>
  );
}

export default function MainLayout({ children }) {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <CustomCursor />
      <div className="bg-gradient-main" />
      <div className="dot-pattern" />
      {/* Ambient orbs */}
      <div className="orb" style={{ width:500, height:500, top:"-5%",  left:"-8%",  background:"rgba(139,92,246,.14)",  animationDuration:"11s" }} />
      <div className="orb" style={{ width:380, height:380, bottom:"8%", right:"-5%", background:"rgba(244,114,182,.1)",   animationDuration:"9s",  animationDelay:"3s" }} />
      <div className="orb" style={{ width:300, height:300, top:"45%",  left:"40%",  background:"rgba(86,217,185,.07)",   animationDuration:"13s", animationDelay:"6s" }} />

      <Navbar />
      <main style={{ position:"relative", zIndex:10 }}>
        {children}
      </main>
      <div style={{ position:"relative", zIndex:10 }}>
        <Footer />
      </div>
    </div>
  );
}
