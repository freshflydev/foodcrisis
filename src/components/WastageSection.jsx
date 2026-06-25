import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../i18n';

const WastageSection = () => {
  const containerRef = useRef(null);
  const { t } = useLanguage();
  
  // We track the scroll progress from the top of this section to the bottom
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // --- SCENE 1: HOUSEHOLD SCROLL ANIMATIONS ---
  // The scene fades in and out
  const householdOpacity = useTransform(scrollYProgress, [0.05, 0.1, 0.4, 0.45], [0, 1, 1, 0]);
  
  // The person walks from the house (left) to the dustbin (right)
  const personWalkX = useTransform(scrollYProgress, [0.1, 0.25], [0, 200]);
  
  // The food is thrown in an arc into the bin
  // It moves forward (X) and up-then-down (Y)
  const foodThrowX = useTransform(scrollYProgress, [0.25, 0.3], [0, 44]);
  const foodThrowY = useTransform(scrollYProgress, [0.25, 0.275, 0.3], [0, -60, 40]);
  const foodOpacity = useTransform(scrollYProgress, [0.29, 0.3], [1, 0]); // Disappears into the bin

  // --- SCENE 2: RESTAURANT (Fades in after Household) ---
  const restaurantOpacity = useTransform(scrollYProgress, [0.45, 0.5, 0.75, 0.8], [0, 1, 1, 0]);

  // --- SCENE 3: THE STATS ---
  const statsOpacity = useTransform(scrollYProgress, [0.8, 0.85, 1], [0, 1, 1]);

  // --- NAVIGATION PROMPTS ---
  // The side scroll indicator fills up as you move down
  const sideProgressBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // The final prompt pointing to section 3 appears at the very end
  const nextSectionPromptOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);
  const sectionTint = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "radial-gradient(circle at center, rgba(132,204,22,0.08), transparent 55%)",
      "radial-gradient(circle at center, rgba(239,68,68,0.12), transparent 58%)",
      "radial-gradient(circle at center, rgba(255,255,255,0.05), transparent 60%)",
    ]
  );

  const handleScrollDownClick = () => {
    if (containerRef.current) {
      const bottomOfSection = containerRef.current.getBoundingClientRect().bottom + window.scrollY;
      window.scrollTo({ top: bottomOfSection, behavior: 'smooth' });
    }
  };

  return (
    <section id="waste" ref={containerRef} className="relative h-[500vh] w-full bg-black text-white scroll-mt-20">
      
      {/* The sticky camera that holds the view steady while you scroll through the tall section */}
      <motion.div style={{ background: sectionTint }} className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 md:px-12">
        
        {/* --- GLOBAL SCROLL INDICATOR (Right Side) --- */}
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 h-64 w-1 bg-zinc-800 rounded-full z-50 hidden md:block">
          <motion.div 
            style={{ height: sideProgressBarHeight }} 
            className="w-full bg-white rounded-full"
          />
          <span className="absolute -left-24 top-1/2 transform -translate-y-1/2 text-xs text-gray-500 tracking-widest uppercase rotate-90 origin-right">
            {t('scroll')}
          </span>
        </div>

        {/* --- SCENE 1: THE HOUSEHOLD --- */}
        <motion.div 
          style={{ opacity: householdOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center w-full"
        >
          <div className="mb-10 text-center px-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-lime-300/80">Chapter 01 / Waste starts small</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white text-balance">{t('wasteTitle')}</h2>
            <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto text-balance">
              {t('wasteBody')}
            </p>
          </div>

          {/* The Interactive Scroll Stage */}
          <div className="relative w-full max-w-3xl h-64 border-b-2 border-zinc-800 flex items-end justify-between px-4 sm:px-8 pb-2 overflow-hidden">
            <div className="absolute left-0 right-0 top-4 mx-auto flex w-fit gap-2 rounded-lg border border-white/10 bg-black/50 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
              <span className="text-lime-300">Buy</span>
              <span>Store</span>
              <span>Forget</span>
              <span className="text-red-300">Throw</span>
            </div>
            
            {/* 1. The House (Left) */}
            <div className="relative w-24 sm:w-32 h-40 flex flex-col items-center justify-end z-10">
              <div className="w-0 h-0 border-l-[64px] border-r-[64px] border-b-[60px] border-l-transparent border-r-transparent border-b-zinc-700" />
              <div className="w-28 h-24 bg-zinc-800 flex items-end justify-center">
                <div className="w-8 h-12 bg-zinc-900 border-t border-l border-r border-zinc-700" />
              </div>
            </div>

            {/* 2. The Walking Person (Scroll Driven) */}
            <motion.div
              style={{ x: personWalkX }}
              className="absolute left-[32%] sm:left-40 bottom-2 flex flex-col items-center z-20"
            >
              {/* Person Body */}
              <div className="w-6 h-6 bg-blue-400 rounded-full mb-1" />
              <div className="w-8 h-16 bg-blue-500 rounded-t-full" />
              
              {/* 3. The Food Being Thrown (Follows person, then arcs on scroll) */}
              <motion.div 
                style={{ x: foodThrowX, y: foodThrowY, opacity: foodOpacity }}
                className="absolute top-6 left-6 text-3xl z-30"
              >
                🥪
              </motion.div>
            </motion.div>

            {/* 4. The Dustbin (Right) */}
            <div className="relative w-20 h-28 border-2 border-gray-600 rounded-b-xl flex justify-center bg-black z-10 ml-auto">
              <div className="w-24 h-4 bg-gray-600 rounded-sm absolute -top-4" />
              <span className="mt-8 text-gray-500 text-xs tracking-widest uppercase">Waste</span>
            </div>

          </div>
        </motion.div>


        {/* --- SCENE 2: THE RESTAURANT (Static Loop as before, fading in next) --- */}
        <motion.div 
          style={{ opacity: restaurantOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center w-full pointer-events-none"
        >
          <div className="mb-10 text-center px-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-red-300/80">Chapter 02 / Systems amplify it</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-red-400 text-balance">{t('restaurantTitle')}</h2>
            <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto text-balance">
              {t('restaurantBody')}
            </p>
          </div>
          
          <div className="relative w-full max-w-3xl h-64 flex items-end justify-between gap-5 px-3 sm:px-10 pb-4 border-b-2 border-zinc-800 overflow-hidden">
            <div className="absolute left-1/2 top-3 z-20 -translate-x-1/2 rounded-lg border border-red-900/40 bg-black/60 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-red-200/70">
              Forecast miss → edible surplus → disposal
            </div>
            {/* Restaurant */}
            <div className="relative w-32 sm:w-48 h-40 sm:h-48 shrink-0 bg-zinc-900 rounded-t-lg flex flex-col items-center justify-end border-t-4 border-red-800">
              <span className="mb-auto mt-4 text-xs sm:text-base text-white tracking-widest font-bold">BISTRO</span>
              <div className="w-12 sm:w-16 h-20 sm:h-24 border border-zinc-700 flex">
                <div className="w-1/2 h-full border-r border-zinc-700"></div>
              </div>
              
              {/* Waste moving to truck */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ x: [0, 92, 112], y: [0, 0, 34], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 3, delay: i * 1 }}
                  className="absolute bottom-4 right-[-20px] w-8 h-10 bg-zinc-600 rounded-b-lg"
                >
                  <span className="absolute top-1 left-2 text-[10px]">🗑️</span>
                </motion.div>
              ))}
            </div>

            {/* Garbage Truck */}
            <div className="relative w-36 sm:w-56 h-28 sm:h-32 shrink-0 flex items-end">
              <div className="w-24 sm:w-40 h-20 sm:h-24 bg-green-900 rounded-l-lg border border-green-800 flex items-center justify-center">
                  <span className="text-green-500/30 text-xs sm:text-base font-bold tracking-widest rotate-[-10deg]">WASTE</span>
              </div>
              <div className="w-12 sm:w-16 h-16 sm:h-20 bg-gray-300 rounded-tr-xl rounded-br-md ml-1" />
              <div className="absolute -bottom-3 sm:-bottom-4 left-4 sm:left-6 w-8 sm:w-10 h-8 sm:h-10 bg-black rounded-full border-4 border-zinc-600" />
              <div className="absolute -bottom-3 sm:-bottom-4 right-5 sm:right-10 w-8 sm:w-10 h-8 sm:h-10 bg-black rounded-full border-4 border-zinc-600" />
            </div>
          </div>
        </motion.div>


        {/* --- SCENE 3: THE HARD FACTS --- */}
        <motion.div 
          style={{ opacity: statsOpacity }}
          className="absolute z-10 w-full max-w-6xl flex flex-col items-center"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-white/40">Chapter 03 / The contradiction</p>
          <h3 className="text-3xl md:text-5xl font-bold mb-10 uppercase tracking-wider text-center px-4 text-balance">
            The food is there.<br/>We just don't eat it.
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full px-4">
            <div className="bg-zinc-900/80 p-6 md:p-8 rounded-lg border border-white/10 flex flex-col items-center text-center">
              <span className="text-6xl md:text-8xl font-black text-white mb-4">78M</span>
              <h4 className="text-2xl font-bold text-gray-300 mb-2">Tonnes in India</h4>
              <p className="text-sm text-gray-500">UNEP's 2024 estimate puts Indian household food waste at roughly 78 million tonnes per year.</p>
            </div>

            <div className="bg-zinc-900/80 p-6 md:p-8 rounded-lg border border-white/10 flex flex-col items-center text-center">
              <span className="text-6xl md:text-8xl font-black text-white mb-4">55kg</span>
              <h4 className="text-2xl font-bold text-gray-300 mb-2">Per Person</h4>
              <p className="text-sm text-gray-500">India's per-capita household waste is lower than many countries, but scale makes the national impact huge.</p>
            </div>
          </div>
        </motion.div>

        {/* --- SECTION END PROMPT (Points to Section 3) --- */}
        <motion.button
          type="button"
          onClick={handleScrollDownClick}
          aria-label="Scroll to how food is grown"
          style={{ opacity: nextSectionPromptOpacity }}
          className="absolute bottom-8 flex flex-col items-center z-50 cursor-pointer group"
        >
          <span className="text-white/70 group-hover:text-white font-bold tracking-widest uppercase mb-3 transition-colors">
            Next: How it's grown
          </span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </motion.div>
        </motion.button>

      </motion.div>
    </section>
  );
};

export default WastageSection;
