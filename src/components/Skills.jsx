import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages & Frameworks",
      icon: "💻",
      skills: [
        { name: "Python", level: 95, color: "bg-blue-500" },
        { name: "JavaScript", level: 90, color: "bg-yellow-500" },
        { name: "React.js", level: 85, color: "bg-cyan-500" },
        { name: "Node.js", level: 85, color: "bg-green-500" },
        { name: "Express", level: 80, color: "bg-gray-500" },
        { name: "OCaml", level: 70, color: "bg-orange-500" },
        { name: "HTML/CSS", level: 95, color: "bg-red-500" }
      ]
    },
    {
      title: "Tools & Technologies",
      icon: "🛠️",
      skills: [
        { name: "Docker", level: 80, color: "bg-blue-600" },
        { name: "Git", level: 90, color: "bg-orange-600" },
        { name: "Linux", level: 85, color: "bg-yellow-600" },
        { name: "MongoDB", level: 80, color: "bg-green-600" },
        { name: "SQLite", level: 85, color: "bg-gray-600" },
        { name: "MySQL", level: 75, color: "bg-blue-700" },
        { name: "Flask", level: 80, color: "bg-red-600" },
        { name: "Discord.py", level: 85, color: "bg-purple-600" }
      ]
    },
    {
      title: "Microsoft Power Platform",
      icon: "🏢",
      skills: [
        { name: "SharePoint", level: 90, color: "bg-blue-500" },
        { name: "Power Automate", level: 85, color: "bg-orange-500" },
        { name: "Power BI", level: 80, color: "bg-yellow-500" }
      ]
    },
    {
      title: "Cloud & Deployment",
      icon: "☁️",
      skills: [
        { name: "Render", level: 85, color: "bg-purple-500" },
        { name: "Fly.io", level: 80, color: "bg-blue-500" }
      ]
    },
    {
      title: "Hardware & Robotics",
      icon: "🤖",
      skills: [
        { name: "Raspberry Pi", level: 85, color: "bg-red-500" },
        { name: "GPIO Programming", level: 80, color: "bg-green-500" },
        { name: "OpenCV", level: 75, color: "bg-blue-500" },
        { name: "Computer Vision", level: 75, color: "bg-purple-500" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-cinema-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bebas text-cinema-gold mb-4">PRODUCTION CAPABILITIES</h2>
          <p className="text-xl text-gray-300">The tools and technologies behind the magic</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-cinema-navy/50 rounded-lg p-6 hover:bg-cinema-navy/70 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-bebas text-cinema-gold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: skillIndex * 0.05 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-cinema-gold font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className={`h-2 rounded-full ${skill.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-3xl font-bebas text-cinema-gold text-center mb-8">Additional Expertise</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "API Development", "Database Design", "UI/UX Design", "Version Control",
              "Agile Methodologies", "Problem Solving", "Team Collaboration", "Project Management",
              "Code Review", "Testing", "Documentation", "Performance Optimization"
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-cinema-navy/30 hover:bg-cinema-navy/50 p-3 rounded-lg text-center transition-all duration-300"
              >
                <span className="text-gray-300 text-sm font-medium">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
