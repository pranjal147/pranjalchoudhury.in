import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Depth } from "@/components/Depth";
import { Capabilities } from "@/components/Capabilities";
import { Process } from "@/components/Process";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Depth />
        <Capabilities />
        <Process />
        <Experience />
        <Projects />
        <TechStack />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
