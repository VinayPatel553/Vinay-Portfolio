import { About } from "@/app/components/about";
import { Certifications } from "@/app/components/certifications";
import { Contact } from "@/app/components/contact";
import { Education } from "@/app/components/education";
import { Experience } from "@/app/components/experience";
import { Header } from "@/app/components/header";
import { Hero } from "@/app/components/hero";
import { Projects } from "@/app/components/projects";
import { Skills } from "@/app/components/skills";

export default function Home() {
  return (
    <div className="bg-grid relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(34,34,37,0.15),_transparent_55%)]" />
      <Header />
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-2 md:px-8 md:pt-4">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}
