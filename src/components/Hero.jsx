import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Curtain Reveal Animation */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
        className="absolute inset-0 bg-cinema-dark z-50 origin-top"
      />

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cinema-dark via-cinema-navy to-cinema-dark"></div>

      {/* Spotlight Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cinema-gold/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-20 w-32 h-32 bg-cinema-gold/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 right-20 w-40 h-40 bg-cinema-blue/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/4 w-24 h-24 bg-cinema-red/10 rounded-full blur-xl"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.7 }}
            className="text-6xl md:text-9xl font-bebas text-white mb-6 tracking-wider"
            style={{ textShadow: "0 0 20px rgba(255,255,255,0.3)" }}
          >
            <span className="animate-pulse">NOW</span> SHOWING:
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.9 }}
            className="text-4xl md:text-7xl font-bebas text-cinema-gold mb-8 tracking-wide"
            style={{ textShadow: "0 0 15px rgba(212, 175, 55, 0.3)" }}
          >
            Alan Lee's Portfolio
          </motion.h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 font-light tracking-widest uppercase"
        >
          Full-Stack Developer | Computer Science Student | Tech Enthusiast
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.3 }}
        >
          <Link
            to="projects"
            spy={true}
            smooth={true}
            duration={1000}
            className="inline-block"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(212, 175, 55, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-cinema-gold to-cinema-blue text-cinema-dark font-bold py-4 px-10 rounded-full text-xl shadow-lg transition-all duration-300 border-2 border-transparent hover:border-white"
            >
              🎬 WATCH REEL
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
