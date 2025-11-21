import React from 'react';
import { motion } from 'framer-motion';

const LeadershipExperience = () => {
  return (
    <section id="leadership" className="py-20 bg-cinema-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bebas text-cinema-gold mb-4">CO-PRODUCTIONS</h2>
          <p className="text-xl text-gray-300">Where I Lead & Collaborate</p>
        </motion.div>

        {/* Theta Tau Card - Centered */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl w-full"
          >
            <div className="bg-cinema-navy/50 rounded-lg p-8 border border-cinema-gold/20 hover:border-cinema-gold/40 transition-all duration-300">
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bebas text-cinema-gold mb-2">Theta Tau Professional Engineering Fraternity</h3>
                <p className="text-xl text-white font-medium">Outreach and Media Chair</p>
                <p className="text-gray-400">2024 - Present</p>
              </div>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-cinema-dark/30 p-4 rounded-lg">
                    <h4 className="text-cinema-blue font-bold mb-2">🏛️ Organization</h4>
                    <p className="text-gray-300">Theta Tau Professional Engineering Fraternity</p>
                  </div>
                  <div className="bg-cinema-dark/30 p-4 rounded-lg">
                    <h4 className="text-cinema-blue font-bold mb-2">📈 Growth</h4>
                    <p className="text-gray-300">60% increase in Instagram followers</p>
                  </div>
                </div>

                <div className="bg-cinema-dark/30 p-6 rounded-lg">
                  <h4 className="text-cinema-gold font-bold mb-4 text-lg">Leadership Achievements</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Grew Instagram followers by 60% through strategic content</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Increased event attendance by 20%</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Managed social media marketing campaigns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Built community engagement and member coordination</span>
                    </li>
 
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  <span className="bg-cinema-gold text-cinema-dark px-3 py-1 rounded-full text-sm font-bold">Leadership</span>
                  <span className="bg-cinema-blue text-white px-3 py-1 rounded-full text-sm font-bold">Social Media</span>
                  <span className="bg-cinema-red text-white px-3 py-1 rounded-full text-sm font-bold">Event Management</span>
                  <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-bold">Community Building</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipExperience;
