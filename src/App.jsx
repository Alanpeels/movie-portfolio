import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProfessionalExperience from './components/ProfessionalExperience';
import PersonalProjects from './components/PersonalProjects';
import LeadershipExperience from './components/LeadershipExperience';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';

function App() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const mouseMove = (e) => {
      setCursorPosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const variants = {
    default: {
      x: cursorPosition.x - 10,
      y: cursorPosition.y - 10,
    },
    text: {
      height: 150,
      width: 150,
      x: cursorPosition.x - 75,
      y: cursorPosition.y - 75,
      backgroundColor: "rgb(255, 255, 255)",
      mixBlendMode: "difference"
    }
  };

  return (
    <div className="min-h-screen bg-cinema-dark text-white cursor-none">
      {/* Custom Cursor */}
      <motion.div
        className="cursor-dot fixed top-0 left-0 w-4 h-4 bg-cinema-gold rounded-full pointer-events-none z-50"
        variants={variants}
        animate={cursorVariant}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="cursor-outline fixed top-0 left-0 w-8 h-8 border border-cinema-gold rounded-full pointer-events-none z-50"
        animate={{
          x: cursorPosition.x - 16,
          y: cursorPosition.y - 16,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
      />

      {/* Film Grain Overlay */}
      <div className="film-grain"></div>

      <Navbar />

      <main>
        <Hero />

        <ScrollReveal>
          <ProfessionalExperience />
        </ScrollReveal>

        <ScrollReveal>
          <PersonalProjects />
        </ScrollReveal>

        <ScrollReveal>
          <LeadershipExperience />
        </ScrollReveal>

        <ScrollReveal>
          <About />
        </ScrollReveal>

        <ScrollReveal>
          <Skills />
        </ScrollReveal>

        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}

export default App;