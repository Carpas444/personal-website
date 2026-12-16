import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Quote from "@/components/Quote";
import Skills from "@/components/Skills";
import { OtherExperience, ProfessionalExperience } from "@/constants";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Quote />
        <About />
        <Projects />
        <Experience
          id="experiencia"
          title="Experiência"
          items={ProfessionalExperience}
        />
        <Education />
        <Experience
          id="voluntariado"
          title="Voluntariado e outras experiências"
          items={OtherExperience}
        />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
