// src/app/page.tsx
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import ultraFooter from "@/components/Footer"
import UltraFooter from "@/components/Footer";

export default function Home() {
  return (
    <main>

      <section id="home"> <Hero /></section>
     
       <section id="techStack"><TechStack /></section>
     
      <section id="about"> <About/></section>

      <section id="projects"><Projects /></section>

       <section id="contact"><Contact /></section>
       <UltraFooter />
     
    </main>
  );
}