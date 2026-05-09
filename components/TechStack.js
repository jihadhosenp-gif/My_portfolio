"use client";

import React from 'react';
import { motion } from 'framer-motion';

const TechStack = () => {
  const techs = [
    { name: 'HTML5', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAz0ZYLDPLoV4-ss0fR0esvDo6iqRV2dksgjGuoUlrXLoTchsu182DUCVR-SltqLB04iA-k90IRIXOr9MGyD7Zh-U8bPGdncFV2W231xTDhtHnM_NT7D4ezGlCUm6czU5Gg4HeVRzJ2Dd7NpywXW08gtdOXg-zIHsQygQj8yvCJYlL5R0WShqnXDbA430uQfo_xkhSuTPDGWFuR-3yFs9if3jpQNkPSr0RNPP7gprCFQqeE_Zmzm36mWcct1SoAoAhguds8y9kYbog2', border: 'group-hover:border-orange-500/50' },
    { name: 'CSS3', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjkoKfVi4Di99fOw5kYjQONKWjODjexWB8u5BdIHH5VV58mgXULs2yW1fmd7gqp9cGzaDozRtQgBZlUEeK3rQXrxEZq5V9A2Mz0F34duAY1dCPsiZLqHzd-KTZL_aZQGlYLS1FmgWv0KKvGVdHja5XqVdedsggzqjuQXNfxdJMRtxrR-mmMbKA-OSQEEbZbsfqwt70UeFWADtuL8aGHhr7LRhbF1UnPUpSF4M83CeqlzWFpnM3TF2atMdHiB5CdbZv4A-uvGXumxke', border: 'group-hover:border-blue-500/50' },
    { name: 'JavaScript', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOGtKC9GMGAw7yNEnA0O8r0B-iPPvxVts2desVucDK3uODTx3LLauwXPTuV--SY354Wz8a9wmyCKUx5wWa10y4ZMCrXRU-0mNSedJxk-nd1eQi3SX2MTeXgTlvXsfOfvJH5uzQBc0LOqS2WNBlpD2r32xEKAJJUWbXo10CrFthLZxUDAB8nLrWrAs9ky7gvMFQPNo7Nv6o-DC7MXLWevMWiyEj5c0SWz3116BohpkASx7LtYIsOEj8flF_TyjK407tTYjYJgY96SyH', border: 'group-hover:border-yellow-500/50' },
    { name: 'TypeScript', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJBKJGf_5UR4R1R1WU9Qn1Os9pgFCPHHxQg47zAkhrNFTFi5kSOGLYTKXgsykT_qB1RtKSJCZQEObBSUd2MgFY9m3YGqtLvkOMnR0FQNvBPWt1vu2oTtEti_Y0CaIBYPQYJRRWj5QN5qjMj_N0ewCyHYxQx4-lqLjKF63m-NYUriav9on-K0EzT7_G3k-RSjhNfTMeSdU8xEig4cLySFOf9m17m_ivqV5FTmLGCwf_2Mv1lnIpEgEOoCGtvdjDKi1XwUQftKZoLEOh', border: 'group-hover:border-blue-600/50' },
    { name: 'React', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCipw0Hco-cpnrJvi3vNjPzDlNNynyrg-aHddUfUvV852TNeMl0u0er7_vxyISk5T49FPVSQ8yVD_Pqcd-CGXAl_29_c0Xaa4ZCfo1isfEtUviculiQSoXYcyb339XeOCn0oiW_SlVW_b3lo9KwucWMEYMdzxcVFW6b_-agjD_r5eOrjjaU9djZQswQBehwYJHfUjsJQNSX_pqZU0tmXwQN8dSVRJfIcLTBlqLOQikGQnpouWm5mwsOUXri3Bh70Dy9XvvcrGncC_sD', border: 'group-hover:border-cyan-400/50' },
    { name: 'Next.js', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIIpfFRuYY8B8sfHTFZrCqTLrz9JqB2GUJZ5TGrDthow_UOXs0Ctyy3q0nFM9EIE2jq1Ba7kDbMRupZlpv6ebKzr8icDDvL_NWeH56dbjHq1Ddd6umUw_Y4FHJ2ou6-mtzlsn4TvIsetmDxLOGUzfZmPSpDmfsl5Yn4_qxLGKAzNhNjfpv6rTAspOkezVqRT9QvZtYRBnpC8qch6Nb7I6MQDLYAH8tiDw3Xxx9zFRhu82RB6ZCxhJsyzqKYj-Kkl1pQ7LMJIpblX_g', border: 'group-hover:border-white/50', invert: true },
  ];

  const marqueeVariants = {
    animate: {
      x: [0, -1035],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        },
      },
    },
  };

  return (
    <section className="py-20 max-w-7xl mx-auto px-6 overflow-hidden" id="skills">
      <div className="flex justify-between items-end mb-12">
        <h2 className="text-2xl font-bold text-white">Tech Stack</h2>
        <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">View all</a>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        <motion.div 
          className="flex whitespace-nowrap gap-8"
          variants={marqueeVariants}
          animate="animate"
        >
          {[...techs, ...techs, ...techs].map((tech, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.1, y: -5 }}
              className="flex flex-col items-center gap-3 group cursor-pointer"
            >
              <div className={`w-20 h-20 glass rounded-3xl flex items-center justify-center transition-all duration-300 ${tech.border}`}>
                <img src={tech.icon} alt={tech.name} className={`w-10 h-10 ${tech.invert ? 'invert' : ''}`} />
              </div>
              <span className="text-xs font-medium text-gray-500 group-hover:text-white">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;

