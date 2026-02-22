import Tilt from "react-parallax-tilt";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import ParallaxSection from "./components/ParallaxSection";
import Contact from "./components/contact";
import Footer from "./components/Footer";
import PageWrapper from "./components/PageWrapper";

export default function Home() {
  return (
    <>
    <PageWrapper>
      <CursorGlow />
      <Navbar />
      <Hero />
      <div className="section-divider">

      </div>
      <About />
      <div className="section-divider"></div>
      <Skills />
      <div className="section-divider"></div>
      
      <ParallaxSection>
        <Projects />
      </ParallaxSection>

      <ParallaxSection>
        <Certificates />
      </ParallaxSection>
      <Contact/>
      
      </PageWrapper>
      <Footer/>
    </>
  );
}


