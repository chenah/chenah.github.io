import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Publications } from "@/components/Publications";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { ScrollThread } from "@/components/ScrollThread";

export default function Home() {
  return (
    <div style={{ position: "relative" }}>
      <main id="main-content" tabIndex={-1} style={{ position: "relative" }}>
        <ScrollThread />
        <Hero />
        <About />
        <Publications />
        <Projects />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}
