import Navbar from "@/components/Navbar";
import LenisProvider from "@/components/LenisProvider";
import BackToTop from "@/components/BackToTop";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import CaseStudies from "@/components/sections/CaseStudies";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import DesignWorld from "@/components/sections/DesignWorld";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LenisProvider>
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <Projects />
        <CaseStudies />
        <Skills />
        <Experience />
        <Certifications />
        <DesignWorld />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </LenisProvider>
  );
}
