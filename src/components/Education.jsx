import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { educationData } from '@/data';
export default function Education({ theme }) {
    const {education,certifications} = educationData;

  return (
    <section
      id="education"
      className={`py-20 ${theme === 'dark' ? 'bg-slate-950' : 'bg-gradient-to-br from-slate-50 to-blue-50'}`}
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
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-2xl transition-all ${
                theme === 'dark'
                  ? 'bg-slate-900 hover:bg-slate-800'
                  : 'bg-white hover:shadow-2xl'
              } shadow-xl`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`p-3 rounded-xl ${
                    theme === 'dark' ? 'bg-cyan-500/20' : 'bg-cyan-500/10'
                  }`}
                >
                  <GraduationCap className="w-6 h-6 text-cyan-500" />
                </div>
                <div className="flex-1">
                  <h3
                    className={`text-2xl font-bold mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {edu.degree}
                  </h3>
                  <p className="text-cyan-500 font-medium mb-1">{edu.school}</p>
                  <p
                    className={`text-sm ${
                      theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {edu.period}
                  </p>
                </div>
              </div>
              <p
                className={`mb-4 ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {edu.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {edu.achievements.map((achievement, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-full text-sm ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-slate-300'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {achievement}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`p-8 rounded-2xl ${
            theme === 'dark' ? 'bg-slate-900' : 'bg-white'
          } shadow-xl`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div
              className={`p-3 rounded-xl ${
                theme === 'dark' ? 'bg-cyan-500/20' : 'bg-cyan-500/10'
              }`}
            >
              <Award className="w-6 h-6 text-cyan-500" />
            </div>
            <h3
              className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Achievements & Certifications
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`p-4 rounded-xl flex items-center gap-3 ${
                  theme === 'dark' ? 'bg-slate-800' : 'bg-slate-50'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                <span
                  className={`${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {cert}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}