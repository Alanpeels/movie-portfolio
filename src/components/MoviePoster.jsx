import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaTimes } from 'react-icons/fa';

const MoviePoster = ({ project }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXFromCenter = e.clientX - rect.left - width / 2;
    const mouseYFromCenter = e.clientY - rect.top - height / 2;
    x.set(mouseXFromCenter / width);
    y.set(mouseYFromCenter / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsFlipped(false);
  };

  const getThemeColors = (theme) => {
    const themes = {
      blue: 'from-blue-900/20 to-blue-600/20 border-blue-500',
      silver: 'from-gray-800/20 to-gray-600/20 border-gray-500',
      gold: 'from-yellow-900/20 to-yellow-600/20 border-yellow-500',
      green: 'from-green-900/20 to-green-600/20 border-green-500'
    };
    return themes[theme] || themes.blue;
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.2 }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <>
      {/* Movie Poster with Flip and Tilt */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative group cursor-pointer perspective-1000"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isFlipped ? 0 : rotateX,
          rotateY: isFlipped ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          className="relative aspect-[27/40] overflow-visible"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front of card */}
          <div
            className="absolute inset-0 rounded-lg shadow-2xl overflow-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Poster Image */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <div className="text-center p-6">
                <h3 className="text-white text-lg font-bold mb-2">{project.title}</h3>
                <p className="text-gray-300 text-sm">{project.tagline}</p>
              </div>
            </div>

            {/* Genre Badge */}
            <div className="absolute top-4 left-4 bg-cinema-red text-white px-3 py-1 rounded-full text-xs font-bold z-10 shadow-lg">
              {project.genre}
            </div>

            {/* Director Badge */}
            <div className="absolute bottom-4 left-4 text-white text-sm font-medium z-10 drop-shadow-md">
              Directed by: {project.director}
            </div>

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-cinema-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
          </div>

          {/* Back of card */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-cinema-gold to-cinema-blue rounded-lg flex items-center justify-center p-6 shadow-2xl cursor-pointer border-2 border-cinema-gold"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)"
            }}
            onClick={() => setIsModalOpen(true)}
          >
            <div className="text-center text-cinema-dark">
              <div className="mb-6">
                <div className="w-16 h-16 bg-cinema-dark rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <span className="text-2xl">🎬</span>
                </div>
                <h3 className="text-2xl font-bebas text-cinema-dark mb-2">INTERACTIVE</h3>
                <p className="text-cinema-dark/80 text-sm">Movie Experience</p>
              </div>

              <div className="space-y-3">
                <div className="bg-cinema-dark/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                  <p className="text-cinema-dark font-bold text-sm">📋 View Full Credits</p>
                </div>
                <div className="bg-cinema-dark/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                  <p className="text-cinema-dark font-bold text-sm">🎥 Watch Demo Video</p>
                </div>
                <div className="bg-cinema-dark/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                  <p className="text-cinema-dark font-bold text-sm">💻 See GitHub Code</p>
                </div>
              </div>

              <motion.div
                className="mt-6"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div className="bg-cinema-dark text-cinema-gold px-6 py-3 rounded-lg font-bold text-lg shadow-lg border border-cinema-gold">
                  👆 CLICK ME!
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setIsModalOpen(false)}
            >
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-cinema-navy rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="relative p-6 border-b border-cinema-gold/20">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-4 right-4 text-cinema-gold hover:text-white transition-colors"
                  >
                    <FaTimes size={24} />
                  </button>
                  <h2 className="text-3xl font-bebas text-cinema-gold mb-2">{project.title}</h2>
                  <p className="text-gray-300 italic">{project.tagline}</p>
                </div>

                {/* Modal Content */}
                <div className="p-6 space-y-6">
                  {/* Synopsis */}
                  <div>
                    <h3 className="text-xl font-bebas text-white mb-3">SYNOPSIS</h3>
                    <p className="text-gray-300 leading-relaxed">{project.synopsis}</p>
                  </div>

                  {/* Credits */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-bebas text-cinema-gold mb-3">CAST & CREW</h3>
                      <div className="space-y-2 text-sm text-gray-300">
                        <p><span className="text-cinema-blue">Directed by:</span> {project.director}</p>
                        {project.studio && <p><span className="text-cinema-blue">Studio:</span> {project.studio}</p>}
                        <p><span className="text-cinema-blue">Starring:</span> {project.starring?.join(', ')}</p>
                        {project.supporting && <p><span className="text-cinema-blue">Supporting:</span> {project.supporting.join(', ')}</p>}
                        {project.cinematography && <p><span className="text-cinema-blue">Cinematography:</span> {project.cinematography.join(', ')}</p>}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bebas text-cinema-gold mb-3">PRODUCTION DETAILS</h3>
                      <div className="space-y-2 text-sm text-gray-300">
                        <p><span className="text-cinema-blue">Runtime:</span> {project.runtime}</p>
                        {project.production && <p><span className="text-cinema-blue">Production:</span> {project.production}</p>}
                        {project.rating && <p><span className="text-cinema-blue">Rating:</span> {project.rating}</p>}
                        {project.audience && <p><span className="text-cinema-blue">Audience:</span> {project.audience}</p>}
                        {project.boxOffice && <p><span className="text-cinema-blue">Box Office:</span> {project.boxOffice}</p>}
                        {project.distribution && <p><span className="text-cinema-blue">Distribution:</span> {project.distribution}</p>}
                      </div>
                    </div>
                  </div>

                  {/* GitHub Link */}
                  {project.github && (
                    <div className="pt-4 border-t border-cinema-gold/20">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-cinema-gold text-cinema-dark px-6 py-3 rounded-lg font-bold hover:bg-cinema-blue transition-colors"
                      >
                        <FaGithub />
                        View on GitHub
                      </a>
                    </div>
                  )}

                  {/* YouTube Embed */}
                  {project.youtube && (
                    <div className="pt-4">
                      <h3 className="text-lg font-bebas text-cinema-gold mb-3">WATCH THE DEMO</h3>

                      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                        <iframe
                          src={project.youtube.replace('youtu.be/', 'youtube.com/embed/').replace('youtube.com/shorts/', 'youtube.com/embed/')}
                          title={`${project.title} Demo`}
                          className="absolute top-0 left-0 w-full h-full rounded-lg"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default MoviePoster;
