import Hero from "@/components/home/Hero";
import About from "@/components/about/About";
import TechArsenal from "@/components/skills/TechArsenal";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import Contact from "@/components/contact/Contact";

/**
 * Page composition. Reorder or remove sections here.
 * If you remove one, also remove its link from `nav` in src/config/portfolio.ts.
 */
export default function Home() {
  return (
    <main id="main" className="relative w-full bg-bg text-white">
      <Hero />
      <About />
      <TechArsenal />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}
