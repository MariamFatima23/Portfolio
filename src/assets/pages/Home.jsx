import Hero       from "../../component/Hero";
import About      from "../../component/About";
import Skills     from "../../component/Skills";
import Experience from "../../component/Experience";
import Projects   from "../../component/Projects";
import Services   from "../../component/Services";
import Contact    from "../../component/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <Contact />
    </>
  );
}
