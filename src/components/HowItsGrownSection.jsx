import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HowItsGrownSection = () => {
  const containerRef = useRef(null);
  
  // A tall section to give you plenty of time to scroll through the 3 phases
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // --- RIGHT SIDE SCROLL BAR ---
  const sideProgressBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // --- ANIMATION TIMELINES FOR THE STAGE ---
  
  // Phase 1: Seeds falling (Scroll 0% to 30%)
  const seedOpacity = useTransform(scrollYProgress, [0.05, 0.15, 0.3], [0, 1, 0]);
  const seedY = useTransform(scrollYProgress, [0.05, 0.15], [-50, 0]); // Seeds fall down
  const fact1Opacity = useTransform(scrollYProgress, [0.05, 0.15, 0.3], [0, 1, 0]);

  // Phase 2: Chemical Spray (Scroll 35% to 65%)
  const sprayOpacity = useTransform(scrollYProgress, [0.35, 0.45, 0.65], [0, 1, 0]);
  const sprayScale = useTransform(scrollYProgress, [0.35, 0.45], [0.5, 1.2]); // Cloud expands
  const fact2Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.65], [0, 1, 0]);

  // Phase 3: Unnatural Growth (Scroll 70% to 100%)
  const cropScale = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]); // Plants pop up
  const fact3Opacity = useTransform(scrollYProgress, [0.7, 0.85, 1], [0, 1, 1]);

  // Down Arrow only appears at the very end
  const downArrowOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);

  // Scroll down function
  const handleScrollDownClick = () => {
    if (containerRef.current) {
      const bottomOfSection = containerRef.current.getBoundingClientRect().bottom + window.scrollY;
      window.scrollTo({ top: bottomOfSection, behavior: 'smooth' });
    }
  };

  return (
    <section id="grown" ref={containerRef} className="relative h-[350vh] w-full bg-[#071007] text-white scroll-mt-20">
      
      {/* The sticky frame that holds our "stage" perfectly still while we scroll */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* --- GLOBAL SCROLL INDICATOR (Right Side with Text) --- */}
        <div className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 h-48 md:h-64 w-1 bg-zinc-800 rounded-full z-50 hidden sm:block pointer-events-none">
          <motion.div style={{ height: sideProgressBarHeight }} className="w-full bg-green-500 rounded-full" />
          <span className="absolute -left-20 top-1/2 transform -translate-y-1/2 text-xs text-gray-500 tracking-widest uppercase rotate-90 origin-right">
            Scroll
          </span>
        </div>

        {/* --- TITLE --- */}
        <div className="absolute top-24 md:top-24 z-40 text-center w-full px-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-lime-300/80">Chapter 05 / Farm layer</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-widest">
            How it's grown
          </h2>
          <div className="mx-auto mt-4 hidden w-fit items-center gap-2 rounded-lg border border-white/10 bg-black/50 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/45 backdrop-blur-md sm:flex">
            <span className="text-yellow-300">Seed</span>
            <span className="h-px w-6 bg-white/20" />
            <span className="text-lime-300">Input</span>
            <span className="h-px w-6 bg-white/20" />
            <span className="text-red-300">Harvest</span>
          </div>
        </div>

        {/* ================= THE CENTER STAGE (The Farm) ================= */}
        <div className="relative w-full max-w-4xl h-[64vh] flex items-center justify-center mt-24 px-4">
          
          {/* THE DIRT BASE (Always visible) */}
          <div className="absolute bottom-10 w-64 md:w-96 h-24 md:h-32 bg-[#3e2723] rounded-[100%] shadow-[0_10px_50px_rgba(0,0,0,0.8)] border-t-8 border-[#271511] flex justify-center items-center z-10">
            <div className="absolute left-1/2 top-8 h-px w-44 -translate-x-1/2 bg-gradient-to-r from-transparent via-yellow-900 to-transparent" />
            <div className="absolute left-[36%] top-11 h-px w-20 rotate-[-12deg] bg-yellow-950/80" />
            <div className="absolute right-[28%] top-14 h-px w-24 rotate-[10deg] bg-yellow-950/80" />
          </div>

          {/* PHASE 1: Hybrid Seeds Falling */}
          <motion.div 
            style={{ opacity: seedOpacity, y: seedY }}
            className="absolute bottom-24 md:bottom-32 flex gap-4 z-20"
          >
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-3 h-4 bg-yellow-500 rounded-full border border-yellow-300 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
            ))}
          </motion.div>

          {/* PHASE 2: Chemical Pesticide Spray */}
          <motion.div 
            style={{ opacity: sprayOpacity, scale: sprayScale }}
            className="absolute bottom-10 w-80 md:w-[500px] h-64 bg-gradient-to-t from-green-500/40 via-yellow-400/20 to-transparent rounded-full blur-2xl z-20 pointer-events-none"
          />
          <motion.div 
            style={{ opacity: sprayOpacity }}
            className="absolute bottom-32 md:bottom-40 text-6xl z-30"
          >
            🚜
          </motion.div>

          {/* PHASE 3: Unnatural Growth */}
          <motion.div 
            style={{ scale: cropScale, originY: 1 }}
            className="absolute bottom-16 md:bottom-20 flex gap-2 md:gap-6 z-30"
          >
            {/* Giant, unnaturally identical crops */}
            <div className="text-6xl md:text-8xl filter saturate-150 contrast-125">🌽</div>
            <div className="text-7xl md:text-9xl filter saturate-150 contrast-125 pb-4">🍎</div>
            <div className="text-6xl md:text-8xl filter saturate-150 contrast-125">🥕</div>
          </motion.div>


          {/* ================= THE HIGHLIGHTED FACTS ================= */}
          
          {/* Fact 1: Seeds (Appears on the Left) */}
          <motion.div 
            style={{ opacity: fact1Opacity }}
            className="absolute top-0 md:top-20 left-4 md:left-0 max-w-[250px] md:max-w-xs z-40"
          >
            <div className="bg-black/80 backdrop-blur-md p-5 md:p-6 rounded-lg border border-yellow-600 shadow-[0_0_30px_rgba(202,138,4,0.2)]">
              <span className="text-yellow-500 font-bold tracking-widest uppercase text-xs mb-2 block">Step 1</span>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Engineered Seeds</h3>
              <p className="text-sm text-gray-300">
                Seed choice shapes yield, resilience, nutrition, and chemical dependency. Transparency starts before planting.
              </p>
            </div>
          </motion.div>

          {/* Fact 2: Spray (Appears on the Right) */}
          <motion.div 
            style={{ opacity: fact2Opacity }}
            className="absolute top-32 md:top-20 right-4 md:right-0 max-w-[250px] md:max-w-xs z-40"
          >
            <div className="bg-black/80 backdrop-blur-md p-5 md:p-6 rounded-lg border border-green-600 shadow-[0_0_30px_rgba(22,163,74,0.2)]">
              <span className="text-green-500 font-bold tracking-widest uppercase text-xs mb-2 block">Step 2</span>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Toxic Rain</h3>
              <p className="text-sm text-gray-300">
                Overuse of fertilizers and pesticides can damage soil biology and increase residue risk when controls are weak.
              </p>
            </div>
          </motion.div>

          {/* Fact 3: Harvest (Appears at the Top Center) */}
          <motion.div 
            style={{ opacity: fact3Opacity }}
            className="absolute -top-10 md:top-0 left-1/2 transform -translate-x-1/2 max-w-[280px] md:max-w-md z-40 w-full px-4"
          >
            <div className="bg-black/90 backdrop-blur-md p-5 md:p-6 rounded-lg border border-red-900 shadow-[0_0_30px_rgba(153,27,27,0.4)] text-center">
              <span className="text-red-500 font-bold tracking-widest uppercase text-xs mb-2 block">The Result</span>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Hollow Food</h3>
              <p className="text-sm text-gray-300 mb-4">
                Beautiful produce is not the same as trustworthy produce. Lab tests, soil care, and traceability make the invisible visible.
              </p>
              
              <a 
                href="https://www.who.int/news-room/fact-sheets/detail/pesticide-residues-in-food" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-block text-xs text-red-400 hover:text-white border border-red-900/50 hover:border-white px-4 py-2 rounded-lg transition-colors"
              >
                Read WHO Pesticide Report
              </a>
            </div>
          </motion.div>

        </div>

        {/* ================= DOWNWARD SCROLL PROMPT ================= */}
        {/* We moved this lower and made sure z-index is super high so it never overlaps the facts */}
        <motion.button 
          onClick={handleScrollDownClick}
          style={{ opacity: downArrowOpacity }}
          aria-label="Scroll to how food is made"
          className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-50 cursor-pointer group pointer-events-auto"
        >
          <span className="text-white/50 text-xs md:text-sm tracking-widest uppercase mb-2 text-center group-hover:text-white transition-colors">
            Next: How it's made
          </span>
          <motion.div 
            animate={{ y: [0, 8, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </motion.div>
        </motion.button>

      </div>
    </section>
  );
};

export default HowItsGrownSection;
