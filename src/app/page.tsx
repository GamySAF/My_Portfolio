// src/app/page.tsx
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main>
      <Hero />
     <TechStack />
     <About/>
     <Projects />
    </main>
  );
}