"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from './Animation/Magnetic';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 py-4"
        >
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            <Magnetic strength={0.2}>
              <div className="flex items-center gap-2 cursor-pointer">
                <div className="text-2xl font-bold tracking-tighter text-white">
                  <span className="text-accent-cyan">MR</span> MAHADI<span className="text-accent-blue">.</span>
                </div>
              </div>
            </Magnetic>
            
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
              {navLinks.map((link) => (
                <Magnetic key={link.name} strength={0.3}>
                  <a 
                    className="hover:text-white transition-colors relative group" 
                    href={link.href}
                  >
                    {link.name}
                    <motion.span 
                      className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent-purple transition-all group-hover:w-full"
                      layoutId="navUnderline"
                    />
                  </a>
                </Magnetic>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Magnetic strength={0.4}>
                <a className="hidden sm:inline-block px-5 py-2 border border-white/20 rounded-full text-sm font-medium hover:bg-white/10 transition-all" href="#contact">
                  Let's Talk →
                </a>
              </Magnetic>
              
              <button aria-label="Toggle dark mode" className="p-2 rounded-full hover:bg-white/5">
                <svg className="text-gray-400" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="5"></circle>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>
                </svg>
              </button>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default Navbar;

