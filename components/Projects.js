"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { StaggerReveal } from './Animation/Reveal';
import Magnetic from './Animation/Magnetic';

const ProjectCard = ({ project }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`glass rounded-3xl overflow-hidden group transition-all duration-500 flex flex-col ${project.accent}`}
    >
      <div className="aspect-video relative overflow-hidden bg-slate-900">
        <motion.img 
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover" 
        />
        {project.featured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-green-500 text-white text-[10px] font-bold uppercase rounded-md">Featured</div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex gap-2 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-400">{tag}</span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-sm text-gray-400 mb-6 flex-1">{project.description}</p>
        <div className="flex justify-end">
          <Magnetic strength={0.5}>
            <a href="#" className={`w-10 h-10 glass rounded-lg flex items-center justify-center transition-colors ${project.btnAccent}`}>
              <svg className="rotate-[-45deg]" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
            </a>
          </Magnetic>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Paypulse – Digital Wallet',
      description: 'A modern digital wallet solution with secure transactions and real-time analytics.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtP0IcumvLPf6i4rMBSHdXMIBH6EoLDh6Ye_WGBEnNUPIe0U10pcyJSyMz8MzrLNEwEfoT2yaQm59bseNhw1VZQ7NEiu7kkvwQo3i7azpROeMcYKpXEpVVRSkNue4wRwghJJmJ-EtLuihmGAEwUvIHszSRhDSZo87wEymqZbuJTeSbWlgN2TdwpkdJLrbSHTFgRkHBTu5V2Vo2Aaekw9eVDR3FGvnNhaGhRJgHT1FKxMRbnagk652kMiXUF5RtZonazcvK70wNYQWj',
      tags: ['Next.js', 'TypeScript', 'TailwindCSS'],
      accent: 'hover:border-accent-purple/50',
      btnAccent: 'hover:bg-accent-purple',
      featured: true
    },
    {
      title: 'TaskFlow – Project Management',
      description: 'Collaborative project management tool with tasks, timelines, and team analytics.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB9CdRPKnPaoJd-RzchdBDApENNj4E7ed2Rx6mY66K9MPs5vVkDcJlHtDblLBPOlhg70kI5Yqk1RcKoZR7oMb9bNtEtpARHSDUQBE4FU83IUcdPKfq--JqFulRpuJ3fslJ8x540xX1ZCVOYGYuMdU0yyofqajqUBa29ALyA0MXJ0OCX0pzcMVojPpHUBn9_QccyndDnrlx95XcYIirKgqGk4t8CyH9WgWzk-pD3lDXkzzQtqN70fPdr4PO9c9rATEjSJFMe-009Vf-',
      tags: ['React', 'Node.js', 'MongoDB'],
      accent: 'hover:border-accent-blue/50',
      btnAccent: 'hover:bg-accent-blue'
    },
    {
      title: 'NexArt – NFT Marketplace',
      description: 'A full-stack NFT marketplace with auctions, wallets and real-time bidding.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsph0pkXTsTyJHnFRYzXwcdsiDCiva9KNupLxHUZJ-78c4prishiFqK1Zw0StWkkiyxpyAjo6jP-HGAySKQT1V7QQBkcCiS3zmV93YEuCX0CJQ7nir8WO3KWUiNTYG2HQ-aYN74W9UWX0Jj7cd5ztvJqQKElBzracNqAAbazlOz_wXJQfuhTCa_YIxSK0y_2W1uz5Q1SDsa9UxdTa5EGf57VJzvPOMS6bbaqa-N4dxknJBicxWRIuWJZYBMGRoCzLuil8PQUwn9XqG',
      tags: ['Next.js', 'Web3.js', 'Solidity'],
      accent: 'hover:border-accent-cyan/50',
      btnAccent: 'hover:bg-accent-cyan'
    }
  ];

  return (
    <section className="py-20 max-w-7xl mx-auto px-6" id="projects">
      <div className="flex justify-between items-end mb-12">
        <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
        <a href="#" className="px-4 py-2 border border-white/10 rounded-lg text-sm hover:bg-white/5 transition-colors">View all projects</a>
      </div>
      <StaggerReveal staggerDelay={0.2}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </StaggerReveal>
    </section>
  );
};

export default Projects;

