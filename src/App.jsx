import React, { useEffect } from 'react';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Sections/Hero';
import Projects from './components/Sections/Projects';
import Skills from './components/Sections/Skills';
import Contact from './components/Sections/Contact';
import Footer from './components/Layout/Footer';
import './index.css';
import 'aos/dist/aos.css';

function App() {
  useEffect(() => {
    // Initialiser AOS pour les animations
    const initAOS = async () => {
      const AOS = await import('aos');
      AOS.init({
        duration: 800,
        once: true,
        offset: 100,
      });
    };
    
    initAOS();
  }, []);

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <div data-aos="fade-up">
        <Projects />
      </div>
      <div data-aos="fade-up" data-aos-delay="100">
        <Skills />
      </div>
      <div data-aos="fade-up" data-aos-delay="200">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

export default App;