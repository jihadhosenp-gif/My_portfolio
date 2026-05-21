"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const items = [
    { year: '2026 – Present', title: 'Fifth semester student', company: 'CST Department', color: 'bg-accent-purple' },
    { year: '2025 – 2023', title: 'Third semester student', company: 'CST Department', color: 'bg-accent-blue' },
    { year: '2024 – 2022', title: 'First semester student', company: 'CST Department', color: 'bg-accent-cyan' },
  ];

  return (
    <div ref={containerRef} className="glass rounded-3xl p-8 border border-white/5" id="experience">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center">
          <svg className="text-accent-blue" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" xmlns="http://www.w3.org/2000/svg"><rect height="14" rx="2" ry="2" width="20" x="2" y="7"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
        </div>
        <h2 className="text-xl font-bold text-white">Education</h2>
      </div>
      
      <div className="space-y-8 relative">
        <motion.div 
          style={{ scaleY }}
          className="absolute left-[11px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-accent-purple via-accent-blue to-accent-cyan origin-top"
        />
        
        {items.map((item, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative pl-8"
          >
            <div className={`absolute left-0 top-1.5 w-6 h-6 ${item.color} rounded-full border-4 border-dark-bg z-10`}></div>
            <p className="text-[10px] text-gray-500 font-bold mb-1 uppercase tracking-wider">{item.year}</p>
            <h4 className="text-white font-bold text-sm">{item.title}</h4>
            <p className="text-xs text-gray-500">{item.company}</p>
          </motion.div>
        ))}
      </div>
      <button className="w-full mt-10 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium transition-all">
        View full education  →
      </button>
    </div>
  );
};

export default Experience;

