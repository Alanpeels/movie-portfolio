import React from 'react';
import { motion } from 'framer-motion';
import { FaGamepad, FaDumbbell, FaFilm, FaMusic, FaFutbol } from 'react-icons/fa';
import headshot from '../assets/headshot.jpg';

const About = () => {
  const interests = [
    { icon: FaGamepad, label: 'Gaming', color: 'text-blue-400' },
    { icon: FaDumbbell, label: 'Fitness', color: 'text-green-400' },
    { icon: FaFilm, label: 'Movies', color: 'text-red-400' },
    { icon: FaMusic, label: 'Music', color: 'text-purple-400' },
    { icon: FaFutbol, label: 'Sports', color: 'text-orange-400' }
  ];

  return (
    <section id="about" className="py-20 bg-cinema-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bebas text-cinema-gold mb-4">THE DIRECTOR'S CUT</h2>
          <p className="text-xl text-gray-300">Meet the creative mind behind the projects</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Professional Badge */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                <div className="bg-cinema-red text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg border-2 border-cinema-gold">
                  🎬 PROFESSIONAL MOVIE RECOMMENDER
                </div>
              </div>

              {/* Professional headshot */}
              <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-2xl mt-4">
                <img
                  src={headshot}
                  alt="Alan Lee Professional Headshot"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Movie Quote Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="mt-6 bg-cinema-dark/80 border-l-4 border-cinema-gold p-4 rounded-r-lg"
              >
                <p className="text-cinema-gold text-lg font-medium">
                  Ask me for a movie recommendation!
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bebas text-white mb-4">About Alan Lee</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Computer Science student with a minor in Cybersecurity at University at Buffalo, passionate about programming and coding projects!

                When not coding, you'll find me gaming, working out, watching movies,
                playing sports, or discovering new music.
              </p>
            </div>

            {/* Details */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-cinema-dark/50 p-4 rounded-lg">
                <h4 className="text-cinema-gold font-bold mb-2">📍 Location</h4>
                <p className="text-gray-300">Buffalo, NY</p>
              </div>
              <div className="bg-cinema-dark/50 p-4 rounded-lg">
                <h4 className="text-cinema-gold font-bold mb-2">🎓 Education</h4>
                <p className="text-gray-300">Expected May 2027</p>
              </div>
              <div className="bg-cinema-dark/50 p-4 rounded-lg">
                <h4 className="text-cinema-gold font-bold mb-2">🎯 Seeking</h4>
                <p className="text-gray-300">Software Engineering, Cybersecurity, and IT Internship Opportunities</p>
              </div>
              <div className="bg-cinema-dark/50 p-4 rounded-lg">
                <h4 className="text-cinema-gold font-bold mb-2">🎯 Focus</h4>
                <p className="text-gray-300">Full-Stack Development, Cybersecurity, and AI</p>
              </div>
            </div>

            {/* Personal Interests */}
            <div>
              <h4 className="text-xl font-bebas text-cinema-gold mb-4">Why Computer Science and Cybersecurity？</h4>
              <p className="text-gray-300 mb-4">
                In middle school, I trusted someone online with my Minecraft account to complete a hard quest in a MMO server. When I logged back in, everything was gone. That moment sparked my interest in Computer Science and Cybersecurity, and from now on I want to prevent this from happening to any other 12 year old kid who just wants to complete a quest.
              </p>
              <div className="flex flex-wrap gap-4">
                {interests.map((interest, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-2 bg-cinema-dark/50 p-3 rounded-lg hover:bg-cinema-dark/70 transition-colors"
                  >
                    <interest.icon className={`text-xl ${interest.color}`} />
                    <span className="text-gray-300 font-medium">{interest.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Currently Watching */}
            <div className="mt-8">
              <h4 className="text-xl font-bebas text-cinema-gold mb-4">Currently Watching</h4>
              <div className="bg-cinema-dark/50 p-6 rounded-lg border border-cinema-gold/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-cinema-gold/20 to-cinema-blue/20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📺</span>
                  </div>
                  <div>
                    <h5 className="text-lg font-bold text-white">Fargo</h5>
                  </div>
                </div>
              </div>
            </div>

            {/* Letterboxd Integration */}
            <div className="mt-8">
              <h4 className="text-xl font-bebas text-cinema-gold mb-4">Film Journey</h4>
              <div className="bg-cinema-dark/50 p-6 rounded-lg border border-cinema-gold/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-cinema-red/20 to-cinema-gold/20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🎬</span>
                  </div>
                  <div>
                    <h5 className="text-lg font-bold text-white">Letterboxd Profile</h5>
                    <p className="text-gray-300 text-sm">Follow my correct movie ratings</p>
                  </div>
                </div>

                {/* Recent Films */}
                <div className="mb-4">
                  <h6 className="text-cinema-blue font-bold mb-2">Recent Watches</h6>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-cinema-navy/50 px-3 py-1 rounded-full text-sm text-gray-300">Moonlight ⭐⭐⭐⭐</span>
                    <span className="bg-cinema-navy/50 px-3 py-1 rounded-full text-sm text-gray-300">X ⭐⭐⭐½</span>
                    <span className="bg-cinema-navy/50 px-3 py-1 rounded-full text-sm text-gray-300">Memento ⭐⭐⭐⭐</span>
                    <span className="bg-cinema-navy/50 px-3 py-1 rounded-full text-sm text-gray-300">No Country for Old Men ⭐⭐⭐⭐½</span>
                  </div>
                </div>

                <a
                  href="https://letterboxd.com/Applepeels/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-cinema-gold text-cinema-dark px-4 py-2 rounded-lg font-bold hover:bg-cinema-blue transition-colors"
                >
                  <span>🎬</span>
                  View My Letterboxd
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
