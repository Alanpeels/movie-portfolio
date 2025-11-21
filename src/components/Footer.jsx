import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: FaGithub,
      href: 'https://github.com/Alanpeels',
      label: 'GitHub',
      color: 'hover:text-gray-400'
    },
    {
      icon: FaLinkedin,
      href: 'https://linkedin.com/in/alan-lee-cs',
      label: 'LinkedIn',
      color: 'hover:text-blue-400'
    }
  ];

  return (
    <footer className="bg-cinema-dark border-t border-cinema-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-bebas text-cinema-gold mb-2">ALAN LEE STUDIOS</h3>
            <p className="text-gray-400 text-sm">Creating digital experiences that matter</p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center gap-6"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`text-gray-500 ${social.color} transition-colors duration-300`}
                aria-label={social.label}
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <p className="text-gray-400 text-sm mb-2">Built with</p>
            <div className="flex justify-center md:justify-end gap-2 text-xs">
              <span className="bg-cinema-navy px-2 py-1 rounded text-cinema-blue">React</span>
              <span className="bg-cinema-navy px-2 py-1 rounded text-cinema-blue">Vite</span>
              <span className="bg-cinema-navy px-2 py-1 rounded text-cinema-gold">Tailwind</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">Deployed on Vercel</p>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-cinema-gold/10 mt-8 pt-8 text-center"
        >
          <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
            © {currentYear} Alan Lee. All Rights Reserved.
            <FaHeart className="text-cinema-red animate-pulse" />
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Made with passion for creating amazing digital experiences
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
