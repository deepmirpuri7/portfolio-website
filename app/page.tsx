import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/experience/Experience";
import Projects from "@/components/projects/Projects";
import Certifications from "@/components/certifications/Certifications";
import Education from "@/components/education/Education";
import SocialImpact from "@/components/social-impact/SocialImpact";
import Achievements from "@/components/achievements/Achievements";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Education />
      <SocialImpact />
      <Achievements />
      <Contact />
      <Footer />
    </>
  );
}
