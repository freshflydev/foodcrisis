import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, QrCode } from 'lucide-react';
import { useLanguage } from '../i18n';

const ConnectSection = () => {
  const { t } = useLanguage();

  return (
    <section id="connect" className="relative min-h-[75vh] w-full bg-black text-white flex flex-col items-center justify-center py-24 px-4 md:px-12 border-t border-zinc-900 overflow-hidden scroll-mt-20">
      
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none flex justify-center items-center">
        <div className="h-[1px] w-[90vw] bg-green-500/20 blur-[90px]" />
      </div>

      {/* Title */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500 text-balance">
          {t('connectTitle')}
        </h2>
        <p className="mt-4 text-sm md:text-base text-gray-400 uppercase tracking-[0.22em] text-balance">
          {t('connectSubtitle')}
        </p>
      </motion.div>

      {/* Content Container (Split Left/Right) */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
        
        {/* LEFT SIDE: Local access tile */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center group"
        >
          <div className="bg-zinc-900/50 p-6 rounded-lg border border-zinc-800 shadow-2xl backdrop-blur-sm group-hover:border-green-500/50 transition-colors duration-300">
            <div className="grid h-32 w-32 grid-cols-5 gap-1 rounded-lg bg-white p-3 md:h-48 md:w-48">
              {Array.from({ length: 25 }).map((_, index) => (
                <span
                  key={index}
                  className={`rounded-sm ${
                    [0, 1, 2, 5, 10, 12, 14, 18, 20, 22, 23, 24].includes(index)
                      ? 'bg-black'
                      : index % 3 === 0
                        ? 'bg-lime-500'
                        : 'bg-zinc-200'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2 text-gray-400">
            <QrCode size={20} className="text-green-500" aria-hidden="true" />
            <span className="text-sm md:text-base tracking-widest uppercase font-semibold">FreshFly Access</span>
          </div>
        </motion.div>

        {/* CENTER DIVIDER (Hidden on mobile, vertical line on desktop) */}
        <div className="hidden md:block w-px h-48 bg-gradient-to-b from-transparent via-zinc-700 to-transparent" />
        
        {/* OR Divider (Visible only on mobile) */}
        <div className="md:hidden flex items-center w-full max-w-[200px]">
          <div className="h-px bg-zinc-800 flex-1" />
          <span className="px-4 text-zinc-600 font-bold uppercase tracking-widest text-xs">OR</span>
          <div className="h-px bg-zinc-800 flex-1" />
        </div>

        {/* RIGHT SIDE: Hyperlink */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <a 
            href="https://freshfly.in" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center"
          >
            {/* Background glowing aura on hover */}
            <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* The Link Text */}
            <span className="relative text-3xl md:text-5xl lg:text-6xl font-bold text-white group-hover:text-green-400 transition-colors duration-300 tracking-normal">
              freshfly.in
            </span>
            
            {/* The animated underline */}
            <div className="absolute -bottom-2 md:-bottom-4 left-0 w-0 h-1 bg-green-500 rounded-full group-hover:w-full transition-all duration-500 ease-out" />
          </a>
          
          <div className="mt-8 flex items-center gap-2 text-gray-500 text-xs md:text-sm tracking-widest uppercase">
            <span>Click to launch platform</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </div>
        </motion.div>

      </div>
      
      {/* Footer / Copyright */}
      <div className="absolute bottom-6 w-full text-center text-zinc-600 text-xs tracking-widest uppercase">
        © {new Date().getFullYear()} FreshFly. Revolutionizing the Food Supply Chain.
      </div>

    </section>
  );
};

export default ConnectSection;
