import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero({ theme }) {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center relative overflow-hidden ${
        theme === 'dark' ? 'bg-slate-950' : 'bg-gradient-to-br from-slate-50 to-blue-50'
      }`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className={`absolute -top-1/2 -right-1/2 w-full h-full rounded-full ${
            theme === 'dark'
              ? 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10'
              : 'bg-gradient-to-br from-cyan-200/30 to-blue-200/30'
          } blur-3xl`}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className={`absolute -bottom-1/2 -left-1/2 w-full h-full rounded-full ${
            theme === 'dark'
              ? 'bg-gradient-to-tr from-purple-500/10 to-pink-500/10'
              : 'bg-gradient-to-tr from-purple-200/30 to-pink-200/30'
          } blur-3xl`}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Balamurugan R
            </span>
          </motion.h1>

          <motion.p
            className={`text-2xl md:text-3xl mb-8 ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Full Stack Developer & Tech Enthusiast
          </motion.p>

          <motion.p
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Crafting beautiful, functional digital experiences with modern technologies.
            Passionate about clean code and elegant design.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <Mail className="w-5 h-5 mr-2" />
              Get In Touch
            </Button>
            <a
              href="/Balamurugan Resume.pdf"
              download="Balamurugan Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                className={`px-8 py-6 text-lg rounded-xl ${
                  theme === 'dark'
                    ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Download className="w-5 h-5 mr-2" />
                Download CV
              </Button>
            </a>
          </motion.div>

          <motion.div
            className="flex justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {[
              { icon: Github, href: 'https://github.com/Bala1884' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/balamurugan-r-74612b263' },
              { icon: Mail, href: 'mailto:shakthibala1884@gmail.com' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className={`p-3 rounded-full transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-800 text-slate-300 hover:bg-cyan-500 hover:text-white'
                    : 'bg-white text-slate-700 hover:bg-cyan-500 hover:text-white shadow-lg'
                }`}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown
            className={`w-8 h-8 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}
          />
        </motion.button>
      </div>
    </section>
  );
}