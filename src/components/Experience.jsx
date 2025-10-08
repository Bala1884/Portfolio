import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { experienceData } from '@/data';
export default function Experience({ theme }) {
  const {experiences}=experienceData;

  return (
    <section
      id="experience"
      className={`py-20 ${theme === 'dark' ? 'bg-slate-900' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            Work <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div
            className={`hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full ${
              theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'
            }`}
          />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 border-4 border-slate-900" />

                {/* Content */}
                <div
                  className={`${
                    index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12 md:col-start-2'
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className={`p-6 rounded-2xl transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-800 hover:bg-slate-750'
                        : 'bg-slate-50 hover:bg-white hover:shadow-xl'
                    }`}
                  >
                    <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                      <div
                        className={`p-2 rounded-lg ${
                          theme === 'dark' ? 'bg-cyan-500/20' : 'bg-cyan-500/10'
                        }`}
                      >
                        <Briefcase className="w-4 h-4 text-cyan-500" />
                      </div>
                      <span
                        className={`text-sm flex items-center gap-1 ${
                          theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                    </div>

                    <h3
                      className={`text-xl font-bold mb-1 ${
                        theme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {exp.title}
                    </h3>
                    <p className="text-cyan-500 font-medium mb-3">{exp.company}</p>
                    <p
                      className={`mb-4 ${
                        theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {exp.description}
                    </p>

                    <div className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className={`flex items-start gap-2 ${index % 2 === 0 ? 'md:justify-end md:text-right' : ''}`}>
                          <div className={`w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 ${index % 2 === 0 ? 'md:order-2' : ''}`} />
                          <span
                            className={`text-sm ${
                              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                            }`}
                          >
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}