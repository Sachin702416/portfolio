import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeBand from './components/MarqueeBand';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#060609' }}>
      <CustomCursor />
      <Navbar />
      <Hero />
      <MarqueeBand />
      <About />
      <div className="section-divider mx-8 md:mx-12" />
      <Skills />
      <MarqueeBand reverse />
      <Projects />
      <div className="section-divider mx-8 md:mx-12" />
      <Experience />
      <div className="section-divider mx-8 md:mx-12" />
      <Education />
      <div className="section-divider mx-8 md:mx-12" />
      <Contact />
      <Footer />
    </div>
  );
}
