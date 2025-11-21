import React from 'react';
import { motion } from 'framer-motion';

const ProfessionalExperience = () => {
  return (
    <section id="experience" className="py-20 bg-cinema-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bebas text-cinema-gold mb-4">Featured In</h2>
         {/* <p className="text-xl text-gray-300">Where Major Productions Chose Me</p> */}
           <p className="text-xl text-gray-300">Award-Winning Professional Performances</p>





        </motion.div>

        {/* NYC DOI Card - Centered */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl w-full"
          >
            <div className="bg-cinema-dark/50 rounded-lg p-8 border border-cinema-gold/20 hover:border-cinema-gold/40 transition-all duration-300">
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bebas text-cinema-gold mb-2">NYC Department of Investigation</h3>
                <p className="text-xl text-white font-medium">Software Engineer Intern</p>
                <p className="text-gray-400">June 2025 – August 2025</p>
              </div>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-cinema-navy/30 p-4 rounded-lg">
                    <h4 className="text-cinema-blue font-bold mb-2">🏢 Organization</h4>
                    <p className="text-gray-300">NYC Department of Investigation</p>
                  </div>
                  <div className="bg-cinema-navy/30 p-4 rounded-lg">
                    <h4 className="text-cinema-blue font-bold mb-2">👥 Impact</h4>
                    <p className="text-gray-300">35+ employees served</p>
                  </div>
                </div>

                <div className="bg-cinema-navy/30 p-6 rounded-lg">
                  <h4 className="text-cinema-gold font-bold mb-4 text-lg">Key Achievements</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Architected SharePoint platform serving 35+ employees</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Reduced manual workflows from 80% → 15%</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Cut processing time by 60%</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Automated approvals reducing turnaround from 5.2 days → 1.5 days (71% faster)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cinema-gold mt-1">•</span>
                      <span>Built Power BI dashboards for 500+ monthly requests</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  <span className="bg-cinema-gold text-cinema-dark px-3 py-1 rounded-full text-sm font-bold">SharePoint</span>
                  <span className="bg-cinema-blue text-white px-3 py-1 rounded-full text-sm font-bold">Power Automate</span>
                  <span className="bg-cinema-red text-white px-3 py-1 rounded-full text-sm font-bold">Power BI</span>
                  <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-bold">Workflow Automation</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalExperience;
