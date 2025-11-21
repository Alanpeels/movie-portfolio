import React from 'react';
import { motion } from 'framer-motion';
import MoviePoster from './MoviePoster';
import { projects } from '../data/projects';

const PersonalProjects = () => {
  // Filter to only show personal projects (RoboScribe, Theta Tau Site, Robot)
  const personalProjects = projects.filter(project => 
    project.id === 1 || project.id === 2 || project.id === 3
  );

  return (
    <section id="projects" className="py-20 bg-cinema-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bebas text-cinema-gold mb-4">Projects Directed by Alan Lee</h2>
          <p className="text-xl text-gray-300">Original Productions & Technical Showcases
</p>

        </motion.div>

        {/* Personal Projects Grid - 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {personalProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <MoviePoster project={project} />
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 text-lg">
            Click on any poster to view the full credits and behind-the-scenes details
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalProjects;
