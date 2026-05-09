import React from 'react';

const About = () => {
  return (
    <div className="glass rounded-3xl p-8 border border-white/5" id="about">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent-purple/20 rounded-xl flex items-center justify-center">
          <svg className="text-accent-purple" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </div>
        <h2 className="text-xl font-bold text-white">About Me</h2>
      </div>
      <p className="text-sm text-gray-400 mb-6 leading-relaxed">
        I'm a passionate Full Stack Developer who loves building scalable web applications with beautiful UI and smooth user experience.
      </p>
      <ul className="space-y-4 mb-8">
        <li className="flex items-center gap-3 text-sm">
          <span className="text-accent-purple">🧩</span> Problem solver
        </li>
        <li className="flex items-center gap-3 text-sm">
          <span className="text-accent-purple">🛡️</span> Clean code advocate
        </li>
        <li className="flex items-center gap-3 text-sm">
          <span className="text-accent-purple">⚡</span> Performance focused
        </li>
        <li className="flex items-center gap-3 text-sm">
          <span className="text-accent-purple">🎓</span> Lifelong learner
        </li>
      </ul>
      <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium transition-all">
        More about me →
      </button>
    </div>
  );
};

export default About;

