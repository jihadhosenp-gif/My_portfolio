"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Animation/Magnetic';

const Contact = () => {
  return (
    <section className="py-20 max-w-7xl mx-auto px-6" id="contact">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="glass rounded-[40px] p-8 md:p-12 border border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-12 overflow-hidden relative"
      >
        {/* Floating 3D-ish element */}
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -right-20 -bottom-20 w-80 h-80 opacity-20 pointer-events-none"
        >
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M45,-77.2C58.9,-69.5,71.2,-58.5,80.1,-45.3C89.1,-32.1,94.6,-16.1,95.5,-0.5C96.3,15,92.5,30.1,84.1,43.3C75.7,56.5,62.8,67.8,48.5,75.9C34.3,84,18.7,88.9,3,83.7C-12.7,78.5,-25.3,63.1,-38.3,53.5C-51.3,43.9,-64.7,40.1,-74.6,31.4C-84.5,22.7,-91,9.1,-89.9,-4.3C-88.7,-17.7,-79.9,-30.9,-68.8,-41.3C-57.8,-51.7,-44.4,-59.4,-31.3,-67.6C-18.2,-75.8,-5.4,-84.6,8.7,-88.7C22.8,-92.8,45,-92.2,45,-77.2Z" fill="#8b5cf6" transform="translate(100 100)" />
          </svg>
        </motion.div>
        
        <div className="lg:col-span-4 flex flex-col">
          <h2 className="text-3xl font-bold text-white mb-4">Let's Work Together</h2>
          <p className="text-gray-400 mb-12">Have a project in mind? Let's discuss how I can help you bring your ideas to life.</p>
          <div className="space-y-6">
            <Magnetic strength={0.2}>
              <div className="flex items-center gap-5 group cursor-pointer">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-accent-purple/20 transition-all">
                  <svg className="text-accent-purple" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Email</p>
                  <p className="text-white font-medium">jihadhosenp@gmail.com</p>
                </div>
              </div>
            </Magnetic>
          </div>
        </div>
        <div className="lg:col-span-8">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.input whileFocus={{ scale: 1.02 }} type="text" placeholder="Your Name" className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent-purple focus:border-transparent outline-none transition-all placeholder:text-gray-600 text-white" />
            <motion.input whileFocus={{ scale: 1.02 }} type="email" placeholder="Your Email" className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent-purple focus:border-transparent outline-none transition-all placeholder:text-gray-600 text-white" />
            <div className="md:col-span-2">
              <motion.input whileFocus={{ scale: 1.01 }} type="text" placeholder="Subject" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent-purple focus:border-transparent outline-none transition-all placeholder:text-gray-600 text-white" />
            </div>
            <div className="md:col-span-2">
              <motion.textarea whileFocus={{ scale: 1.01 }} placeholder="Your Message" rows="5" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent-purple focus:border-transparent outline-none transition-all placeholder:text-gray-600 text-white resize-none"></motion.textarea>
            </div>
            <div className="md:col-span-2">
              <Magnetic strength={0.3}>
                <button className="w-full py-4 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-xl text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-accent-purple/20 hover:opacity-90 transition-all">
                  Send Message
                  <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" xmlns="http://www.w3.org/2000/svg"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

