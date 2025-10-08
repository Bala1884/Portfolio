import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer({ theme }) {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Bala1884', label: 'GitHub' },
    { icon: Linkedin, href: 'www.linkedin.com/in/balamurugan-r-74612b263', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:shakthibala1884@gmail.com', label: 'Email' },
  ];

  return (
    <footer
      className={`py-12 border-t ${
        theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3
              className={`text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent mb-3`}
            >
              Portfolio
            </h3>
            <p
              className={`${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Crafting digital experiences with passion and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className={`font-bold mb-3 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(link.toLowerCase());
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className={`hover:text-cyan-500 transition-colors ${
                      theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4
              className={`font-bold mb-3 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 rounded-lg transition-all ${
                    theme === 'dark'
                      ? 'bg-slate-800 text-slate-300 hover:bg-cyan-500 hover:text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-cyan-500 hover:text-white'
                  }`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className={`pt-8 border-t text-center ${
            theme === 'dark'
              ? 'border-slate-800 text-slate-400'
              : 'border-slate-200 text-slate-600'
          }`}
        >
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> Balamurugan R © 2025
          </p>
        </div>
      </div>
    </footer>
  );
}