import Hero       from "../../component/Hero";
import Skills     from "../../component/Skills";
import About      from "../../component/About";
import Projects   from "../../component/Projects";
import Experience from "../../component/Experience";
import Services   from "../../component/Services";
import Contact    from "../../component/Contact";

const MARQUEE_ITEMS = [
  "Full Stack Developer", "MERN Stack", "Next.js",
  "AI Automation", "React", "Node.js", "MongoDB", "Open to Work",
];

function MarqueeStrip() {
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {[0, 1].map(copy => (
          <span key={copy}>
            {MARQUEE_ITEMS.map((item, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "48px" }}>
                {item}
                <span style={{ color: "var(--gold)", fontStyle: "normal" }}>✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Skills />
      <About />
      <Projects />
      <Experience />
      <Services />
      <Contact />
    </>
  );
}
