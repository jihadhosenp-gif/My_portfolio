"use client";

import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-xl font-bold tracking-tighter text-white">
          <span className="text-accent-cyan">MR</span> MAHADI<span className="text-accent-blue">.</span>
        </div>
        <p className="text-sm text-gray-500">© 2026 Mahadi Hasan. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <p className="text-sm text-gray-500">Designed & Built with <span className="text-red-500">❤️</span> by Mahadi</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-white/10 transition-all group"
          >
            <svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="18" xmlns="http://www.w3.org/2000/svg"><polyline points="18 15 12 9 6 15"></polyline></svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
