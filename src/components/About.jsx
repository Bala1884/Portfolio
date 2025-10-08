import React from 'react';
import { motion } from 'framer-motion';
import {aboutData} from '@/data';
export default function About({ theme }) {
    const { features, profileImage, aboutTitle, aboutDescription1, aboutDescription2 } = aboutData;
  

  return (
    <section
      id="about"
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
            About <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className={`relative rounded-2xl overflow-hidden ${
                theme === 'dark' ? 'bg-slate-800' : 'bg-slate-100'
              } aspect-square`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20" />
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3
              className={`text-3xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              {aboutTitle}
            </h3>
            <p
              className={`text-lg leading-relaxed ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {aboutDescription1}
            </p>
            <p
              className={`text-lg leading-relaxed ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {aboutDescription2}
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-2xl transition-all ${
                theme === 'dark'
                  ? 'bg-slate-800 hover:bg-slate-750'
                  : 'bg-slate-50 hover:bg-slate-100'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center ${
                  theme === 'dark' ? 'bg-cyan-500/20' : 'bg-cyan-500/10'
                }`}
              >
                <feature.icon className="w-7 h-7 text-cyan-500" />
              </div>
              <h4
                className={`text-xl font-bold mb-3 ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                {feature.title}
              </h4>
              <p
                className={`${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}