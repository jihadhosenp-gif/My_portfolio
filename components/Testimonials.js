import React from 'react';

const Testimonials = () => {
  return (
    <div className="glass rounded-3xl p-8 border border-white/5 flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent-cyan/20 rounded-xl flex items-center justify-center">
          <svg className="text-accent-cyan" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        </div>
        <h2 className="text-xl font-bold text-white">What Clients Say</h2>
      </div>
      <div className="flex-1 flex flex-col justify-center relative italic text-gray-400 py-4">
        <span className="absolute top-0 left-0 text-6xl text-white/5 leading-none font-serif">“</span>
        <p className="relative z-10 leading-relaxed text-sm">
          Mahadi is an exceptional developer. Delivered high-quality work on time with great communication.
        </p>
        <span className="absolute bottom-0 right-0 text-6xl text-white/5 leading-none font-serif">”</span>
      </div>
      <div className="mt-8 flex items-center gap-4">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrzZU064pgJxjcrba3jlLMh5vO6T7vaTKgjXGaekUzakIas7U10T_DL5N2nghgDRMng-DpJXAw0en_Hq7Z76mdCxZdaLBazlZHTl9RErHo14Om7yPnCK6u2ZFuRAnVJulueFUrEietczU3NMPLrZmMoQH2Hu_pkCRQrjaA7pGcf4k0usJM6AHQ_HvDP_EzfoQPuFc-S78G05tLtfmq4s-azQ2ClTwg6yzcjeJztKqJFxN7dmGu6X0yoCvz9jFkxEAbAlYDg1JiCO4c" alt="Arafat Rahman" className="w-12 h-12 rounded-full ring-2 ring-accent-cyan" />
        <div>
          <h4 className="text-white font-bold text-sm">Arafat Rahman</h4>
          <p className="text-xs text-gray-500">CEO, BrandBoost</p>
        </div>
      </div>
      <div className="flex gap-2 justify-center mt-8">
        <div className="w-2 h-2 rounded-full bg-accent-purple"></div>
        <div className="w-2 h-2 rounded-full bg-white/10"></div>
        <div className="w-2 h-2 rounded-full bg-white/10"></div>
        <div className="w-2 h-2 rounded-full bg-white/10"></div>
      </div>
    </div>
  );
};

export default Testimonials;
