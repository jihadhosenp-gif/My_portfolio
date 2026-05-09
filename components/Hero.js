"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from './Animation/Magnetic';
import { Reveal, StaggerReveal } from './Animation/Reveal';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background Glows */}
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }} className="absolute top-1/4 left-1/4 w-96 h-96 glow-purple -z-10"></motion.div>
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }} className="absolute bottom-1/4 right-1/4 w-96 h-96 glow-cyan -z-10"></motion.div>
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-12 pt-10">
        {/* Left Content */}
        <motion.div style={{ y, opacity }} className="lg:col-span-4 order-2 lg:order-1">
          <Reveal delay={0.2}>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-xs text-green-400 font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Available for new projects
            </div>
          </Reveal>
          
          <StaggerReveal>
            <motion.h1 
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight"
            >
              Hi, I'm Mahadi 👋 <br/>
              <span className="text-gradient">Full Stack Developer</span>
            </motion.h1>
            
            <motion.p 
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="text-gray-400 text-lg mb-8 max-w-md"
            >
              I build exceptional digital experiences with modern technologies. Focused on clean code, great design and performance.
            </motion.p>
          </StaggerReveal>

          <div className="flex flex-wrap gap-4 mb-12">
            <Magnetic strength={0.2}>
              <button className="px-8 py-3 bg-gradient-to-r from-accent-purple to-accent-blue rounded-xl text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-accent-purple/25">
                View My Work →
              </button>
            </Magnetic>
            
            <Magnetic strength={0.2}>
              <button className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-semibold flex items-center gap-2 hover:bg-white/10 transition-all">
                Download CV 
                <svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
              </button>
            </Magnetic>
          </div>
          
          <Reveal delay={0.8}>
            <div className="space-y-4">
              <p className="text-sm font-medium text-gray-500">Let's connect</p>
              <div className="flex gap-4">
                <Magnetic strength={0.5}>
                  <a href="#" className="p-2 bg-white/5 border border-white/10 rounded-lg hover:border-accent-purple transition-all block">
                    <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
                  </a>
                </Magnetic>
                <Magnetic strength={0.5}>
                  <a href="#" className="p-2 bg-white/5 border border-white/10 rounded-lg hover:border-accent-purple transition-all block">
                    <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
                  </a>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </motion.div>

        {/* Center Image Area */}
        <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center relative">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border-2 border-accent-purple/30 p-2"
          >
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-800">
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
                src="https://lh3.googleusercontent.com/aida/ADBb0uj4tvoDay5b4ek0kXJg6qbfcISvWvbrkhGDz-799ZBzhDxJP_j6mJAXuYruzaAOsKGOk9wmslO6oka4BPNjpWx2utBgGLplghTDhR2XTQHuNrYJmHMgoMeaId9JgwRywAjHYuoArXgI3pE2eOgwB1Gfa4KtfZermxfD4eRKOi_5s9GxDZWtg7MFQdH8pFjEZ5v3u5C27tpljWfXX1SbQ2RroPlGzZ4swGz0HXLzNH5lqujHS4PivRNc7-HiaQjZlKKo-OZ5TKAr5SE" 
                alt="Mahadi Portrait" 
                className="w-full h-full object-cover" 
              />
            </div>
            {/* Animated rings around portrait */}
            <div className="absolute -inset-4 border border-accent-cyan/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute -inset-8 border border-accent-purple/10 rounded-full animate-[spin_30s_linear_infinite_reverse]"></div>
          </motion.div>
          
          {/* Stats Floating Cards */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -right-4 top-10 glass p-3 rounded-2xl flex items-center gap-3 shadow-2xl"
          >
            <div className="p-2 bg-accent-purple/20 rounded-lg">
              <svg className="text-accent-purple" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </div>
            <div><p className="text-white font-bold leading-none">3+</p><p className="text-[10px] text-gray-400">Years of Experience</p></div>
          </motion.div>
        </div>

        {/* Right Code Snippet */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-4 order-3 hidden lg:block"
        >
          <div className="glass rounded-2xl overflow-hidden shadow-2xl border border-white/5">
            <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <div className="p-6 font-mono text-xs leading-relaxed">
              <span className="code-const">const</span> <span className="text-white">developer</span> = &#123;<br/>
              &nbsp;&nbsp;<span className="code-property">name:</span> <span className="code-string">"Mahadi Hasan"</span>,<br/>
              &nbsp;&nbsp;<span className="code-property">role:</span> <span className="code-string">"Full Stack Developer"</span>,<br/>
              &nbsp;&nbsp;<span className="code-property">passion:</span> <span className="code-string">"Building Digital Solutions"</span>,<br/>
              &nbsp;&nbsp;<span className="code-property">code:</span> <span className="code-string">"Clean & Efficient"</span>,<br/>
              &nbsp;&nbsp;<span className="code-property">availability:</span> <span className="code-string">"Open for work"</span><br/>
              &#125;
            </div>
            <div className="bg-white/5 px-6 py-3 flex items-center gap-3 text-[10px] text-gray-500 italic">
              <span className="w-2 h-2 rounded-full bg-accent-cyan"></span>
              Building amazing things
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
