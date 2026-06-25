import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { FlaskConical, HandHeart, Route, Sprout } from 'lucide-react';
import { useLanguage } from '../i18n';

// --- THE SOLUTION TOOLS ---
const TOOLS_DATA = [
  {
    id: "foodtest",
    name: "FoodTest",
    Icon: FlaskConical,
    subtitle: "Transparent Safety Checks",
    description: "A lab booking and verification layer for farms, brands, restaurants, and retailers, turning safety testing into a visible routine.",
    link: "https://freshfly.in"
  },
  {
    id: "foodflow",
    name: "FoodFlow",
    Icon: Route,
    subtitle: "End-to-End Traceability",
    description: "A batch timeline from field to plate, showing origin, handling, testing, and freshness signals in one readable trail.",
    link: "https://freshfly.in"
  },
  {
    id: "farmguide",
    name: "FarmGuide",
    Icon: Sprout,
    subtitle: "Natural Growth Companion",
    description: "A field companion that nudges better soil care, safer inputs, and practical crop decisions before problems reach the market.",
    link: "https://freshfly.in"
  },
  {
    id: "freshshare",
    name: "FreshShare",
    Icon: HandHeart,
    subtitle: "Surplus Rescue Network",
    description: "A local rescue loop that routes edible surplus from events, kitchens, and stores to verified community partners quickly.",
    link: "https://freshfly.in"
  }
];

const SolutionsSection = () => {
  const containerRef = useRef(null);
  const [hoveredTool, setHoveredTool] = useState(null);
  const { t } = useLanguage();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Background glow effect that intensifies as you scroll into the section
  const bgGlowOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="solutions" ref={containerRef} className="relative min-h-screen w-full bg-[#020502] text-white pb-24 pt-32 px-4 md:px-12 flex flex-col items-center justify-center overflow-hidden scroll-mt-20">
      
      {/* --- BACKGROUND EFFECTS --- */}
      <motion.div 
        style={{ opacity: bgGlowOpacity }}
        className="absolute inset-0 pointer-events-none flex justify-center items-center"
      >
        <div className="h-[1px] w-[80vw] bg-lime-400/20 blur-[80px]" />
      </motion.div>

      {/* --- THE LARGE HEADER --- */}
      <div className="relative z-10 w-full max-w-6xl text-center mb-16 md:mb-24">
        <h2 className="text-sm md:text-base font-bold text-green-500 uppercase tracking-[0.3em] mb-4">
          The Repair Kit
        </h2>
        {/* Massive overlapping text */}
        <div className="relative inline-block">
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-normal text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
            FOOD CRISIS
          </h1>
          {/* A green strike-through line to symbolize "ending" the crisis */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.5, ease: "circOut" }}
            className="absolute top-1/2 left-0 h-2 md:h-4 bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.8)] rounded-full transform -translate-y-1/2"
          />
        </div>
        <p className="mt-8 text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto text-balance">
          {t('solutionsBody')}
        </p>
        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-2 rounded-lg border border-white/10 bg-black/40 p-2 text-[10px] font-black uppercase tracking-[0.16em] text-white/45 backdrop-blur-md md:grid-cols-4">
          <span className="rounded-md bg-white/5 px-3 py-2 text-lime-200">Test</span>
          <span className="rounded-md bg-white/5 px-3 py-2 text-sky-200">Trace</span>
          <span className="rounded-md bg-white/5 px-3 py-2 text-yellow-200">Guide</span>
          <span className="rounded-md bg-white/5 px-3 py-2 text-rose-200">Rescue</span>
        </div>
      </div>

      {/* --- THE INTERACTIVE TOOL GRID --- */}
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {TOOLS_DATA.map((tool, index) => {
          const Icon = tool.Icon;

          return (
          <a 
            key={tool.id}
            href={tool.link}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredTool(tool.id)}
            onMouseLeave={() => setHoveredTool(null)}
            className="group relative block rounded-lg border border-white/10 bg-zinc-950/80 p-1 transition-all duration-300 hover:border-lime-400/60 hover:bg-lime-400/10"
          >
            {/* Inner Card */}
            <div className="relative w-full h-full bg-[#0a0f0a] rounded-md p-6 md:p-8 flex flex-col overflow-hidden">
              
              {/* Background Glow on Hover */}
              <div className={`absolute inset-0 bg-green-900/10 transition-opacity duration-300 ${hoveredTool === tool.id ? 'opacity-100' : 'opacity-0'}`} />
              <div className="absolute right-5 top-5 text-5xl font-black leading-none text-white/[0.03]">
                0{index + 1}
              </div>
              
              <div className="relative z-10 flex items-start gap-4 mb-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-zinc-900 text-lime-300 transition-all duration-300 group-hover:scale-105 group-hover:bg-green-900/30">
                  <Icon size={30} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-green-400 transition-colors text-balance">
                    {tool.name}
                  </h3>
                  <p className="text-sm md:text-base text-gray-500 font-semibold uppercase tracking-wider mt-1">
                    {tool.subtitle}
                  </p>
                </div>
              </div>

              {/* The Description (Expands/Highlights on Hover) */}
              <div className="relative z-10 mt-2">
                <p className={`text-gray-400 leading-relaxed transition-all duration-300 ${hoveredTool === tool.id ? 'text-gray-200' : ''}`}>
                  {tool.description}
                </p>
              </div>

              {/* Action Prompt */}
              <div className="relative z-10 mt-6 flex items-center gap-2 text-green-500 font-bold opacity-100 md:opacity-0 md:group-hover:opacity-100 transform md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-300">
                <span>Explore Platform</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </a>
        )})}
      </div>

    </section>
  );
};

export default SolutionsSection;
