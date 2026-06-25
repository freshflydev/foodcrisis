import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// --- THE FOOD DATA ---
const FOOD_DATA = [
  {
    id: "mango",
    title: '"King of fruits"',
    healthySubtitle: "India's summer fruit, sold by colour, fragrance, and trust.",
    image: "/food/mango.svg",
    facts: [
      { heading: "Ripening Risk", text: "FSSAI prohibits calcium carbide for fruit ripening and permits controlled ethylene use within prescribed limits." },
      { heading: "Looks Can Mislead", text: "A bright, uniform peel does not prove safe handling. Ripening logs and market checks matter before the fruit reaches home." }
    ],
    sourceLink: { url: "https://fssai.gov.in/upload/advisories/2018/08/5b850dc86241bLetter_Advisory_Artificial_Ripening_Fruits_28_08_2018.pdf", label: "FSSAI Ripening Advisory" }
  },
  {
    id: "palak",
    title: '"Eat your greens"',
    healthySubtitle: "Palak looks simple, but its safety begins in the soil and water.",
    image: "/food/palak.svg",
    facts: [
      { heading: "Residue Control", text: "WHO notes pesticides are intrinsically toxic and residue monitoring is needed to keep exposure below safe limits." },
      { heading: "Water & Handling", text: "Leafy greens can carry farm-water and market-handling risks, so washing helps but cannot replace clean production." }
    ],
    sourceLink: { url: "https://www.who.int/news-room/fact-sheets/detail/pesticide-residues-in-food", label: "WHO Pesticide Residues" }
  },
  {
    id: "milk",
    title: '"Doodh in every home"',
    healthySubtitle: "Morning chai, curd, paneer, sweets: dairy is woven into Indian kitchens.",
    image: "/food/milk.svg",
    facts: [
      { heading: "Quality Gap", text: "FSSAI's national milk survey reported most samples safe, but many still failed at least one quality parameter." },
      { heading: "Cold Chain", text: "Testing for contaminants, adulterants, antibiotics, and cold-chain breaks is what turns trust into evidence." }
    ],
    sourceLink: { url: "https://www.fssai.gov.in/cms/food-safety-and-standards.php", label: "FSSAI Food Standards" }
  }
];

const IsItSafeSection = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0); 
  
  // Track vertical scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // --- ANIMATION TRIGGERS BASED ON SCROLL ---
  const sideProgressBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const healthyOpacity = useTransform(scrollYProgress, [0.1, 0.35], [1, 0]);
  const toxicOpacity = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);
  const sourceButtonOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);
  const downArrowOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);
  
  const bgColor = useTransform(
    scrollYProgress, 
    [0.3, 0.7], 
    [
      "radial-gradient(circle, rgba(34,197,94,0.1) 0%, rgba(0,0,0,1) 70%)", 
      "radial-gradient(circle, rgba(220,38,38,0.15) 0%, rgba(0,0,0,1) 70%)"
    ]
  );

  const imageFilter = useTransform(
    scrollYProgress, 
    [0.4, 0.7], 
    ["grayscale(0%)", "grayscale(50%) sepia(40%) hue-rotate(-20deg) contrast(1.2)"]
  );

  const currentFood = FOOD_DATA[activeIndex];

  // --- NAVIGATION CONTROLS ---
  const handleNext = () => {
    if (activeIndex < FOOD_DATA.length - 1) {
      setActiveIndex(prev => prev + 1);
      resetScroll();
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveIndex(prev => prev - 1);
      resetScroll();
    }
  };

  const resetScroll = () => {
    if (containerRef.current) {
      window.scrollTo({ top: containerRef.current.offsetTop, behavior: 'smooth' });
    }
  };

  const handleScrollDownClick = () => {
    if (containerRef.current) {
      const bottomOfSection = containerRef.current.getBoundingClientRect().bottom + window.scrollY;
      window.scrollTo({ top: bottomOfSection, behavior: 'smooth' });
    }
  };

  return (
    <section id="safety" ref={containerRef} className="relative h-[250vh] w-full bg-black text-white scroll-mt-20">
      
      {/* Sticky view */}
      <motion.div style={{ background: bgColor }} className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute top-24 left-4 right-4 z-40 flex flex-col items-center gap-3 md:left-12 md:right-12 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-lime-300/80">Chapter 04 / Surface vs source</p>
            <h2 className="mt-1 text-xl font-black uppercase tracking-[0.18em] text-white/90 md:text-2xl">Is it safe?</h2>
          </div>

          <div className="flex rounded-lg border border-white/10 bg-black/55 p-1 backdrop-blur-md">
            {FOOD_DATA.map((food, index) => (
              <button
                key={food.id}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  resetScroll();
                }}
                className={`rounded-md px-3 py-2 text-[10px] font-black uppercase tracking-[0.16em] transition ${
                  activeIndex === index
                    ? 'bg-lime-300 text-black'
                    : 'text-white/50 hover:bg-white/10 hover:text-white'
                }`}
              >
                {food.id}
              </button>
            ))}
          </div>
        </div>
        
        {/* RIGHT SIDE VERTICAL SCROLL INDICATOR */}
        <div className="absolute right-4 md:right-6 top-1/2 transform -translate-y-1/2 h-48 md:h-64 w-1 bg-zinc-800 rounded-full z-50 hidden sm:block pointer-events-none">
          <motion.div style={{ height: sideProgressBarHeight }} className="w-full bg-white rounded-full" />
        </div>

        {/* LEFT & RIGHT NAVIGATION BUTTONS */}
        {activeIndex > 0 && (
          <button 
            onClick={handlePrev}
            aria-label="Previous food"
            className="absolute left-4 md:left-12 top-[58%] md:top-1/2 transform -translate-y-1/2 z-50 bg-black/70 p-3 md:p-4 rounded-lg border border-gray-600 hover:bg-white hover:text-black transition-all cursor-pointer"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
        )}
        
        {activeIndex < 2 && (
          <button 
            onClick={handleNext}
            aria-label="Next food"
            className="absolute right-4 md:right-24 top-[58%] md:top-1/2 transform -translate-y-1/2 z-50 bg-black/70 p-3 md:p-4 rounded-lg border border-gray-600 hover:bg-white hover:text-black transition-all cursor-pointer"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        )}

        {/* --- MAIN CONTENT AREA --- */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentFood.id} // This key makes Framer Motion animate the change when activeIndex updates
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="relative w-full h-full flex flex-col items-center justify-center"
          >
            
            {/* THE IMAGE CENTERPIECE */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-96 md:h-96 z-0 rounded-full flex items-center justify-center shadow-2xl mb-8 md:mb-0">
              <div className="absolute -inset-5 rounded-full border border-white/10 bg-[conic-gradient(from_180deg,rgba(132,204,22,0.14),rgba(239,68,68,0.22),rgba(132,204,22,0.14))] blur-sm" />
              <motion.img 
                src={currentFood.image} 
                alt={currentFood.title}
                style={{ filter: imageFilter }}
                className="w-full h-full object-cover rounded-full shadow-[0_0_50px_rgba(0,0,0,0.8)] pointer-events-none"
              />
              <motion.div 
                style={{ opacity: toxicOpacity }}
                className="absolute inset-0 rounded-full bg-red-900/50 mix-blend-multiply pointer-events-none"
              />
            </div>

            {/* HEALTHY STATE: FIX - Added background blur for perfect visibility */}
            <motion.div 
              style={{ opacity: healthyOpacity }}
              className="absolute z-10 text-center w-full px-4 max-w-2xl pointer-events-none"
            >
              <div className="bg-black/65 backdrop-blur-md p-5 md:p-6 rounded-lg border border-green-900/30 shadow-2xl">
                <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.24em] text-green-200/70">what the label promises</span>
                <h2 className="text-3xl md:text-6xl font-bold text-green-400 mb-4 tracking-wider uppercase text-balance">
                  {currentFood.title}
                </h2>
                <p className="text-lg md:text-2xl text-green-50 drop-shadow-lg text-balance">
                  {currentFood.healthySubtitle}
                </p>
              </div>
            </motion.div>

            {/* TOXIC STATE: The Hidden Reality */}
            <motion.div 
              style={{ opacity: toxicOpacity }}
              className="absolute z-10 w-full h-full flex flex-col md:block items-center justify-center pointer-events-none"
            >
              <div className="md:absolute top-20 md:top-1/4 left-4 md:left-24 max-w-[280px] text-center md:text-left mb-5 md:mb-0 bg-black/75 p-5 md:p-6 rounded-lg backdrop-blur-md border border-red-900/50">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-red-200/60">hidden variable</span>
                <h3 className="text-2xl md:text-3xl font-bold text-red-500 mb-2">{currentFood.facts[0].heading}</h3>
                <p className="text-sm md:text-base text-gray-200">{currentFood.facts[0].text}</p>
              </div>

              <div className="md:absolute bottom-32 md:bottom-1/4 right-4 md:right-32 max-w-[280px] text-center md:text-right bg-black/75 p-5 md:p-6 rounded-lg backdrop-blur-md border border-red-900/50">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-red-200/60">chain effect</span>
                <h3 className="text-2xl md:text-3xl font-bold text-red-500 mb-2">{currentFood.facts[1].heading}</h3>
                <p className="text-sm md:text-base text-gray-200">{currentFood.facts[1].text}</p>
              </div>
            </motion.div>

            {/* SOURCE BUTTON: Appears Bottom Left ONLY at the end of the scroll */}
            <motion.a 
              style={{ opacity: sourceButtonOpacity }}
              href={currentFood.sourceLink.url} 
              target="_blank" 
              rel="noreferrer" 
              className="absolute bottom-32 md:bottom-12 left-1/2 md:left-12 -translate-x-1/2 md:translate-x-0 z-50 max-w-[72vw] text-xs md:text-sm text-gray-300 border border-gray-600 px-4 md:px-6 py-3 rounded-lg pointer-events-auto hover:text-white hover:border-white hover:bg-black transition-all bg-black/80 backdrop-blur-md flex items-center gap-2 shadow-lg"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              {currentFood.sourceLink.label}
            </motion.a>

          </motion.div>
        </AnimatePresence>

        {/* DOWNWARD SCROLL PROMPT (Clickable) */}
        <motion.button 
          onClick={handleScrollDownClick}
          style={{ opacity: downArrowOpacity }}
          aria-label="Scroll to how food is grown"
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-50 cursor-pointer group pointer-events-auto"
        >
          <span className="text-white/50 text-xs md:text-sm tracking-widest uppercase mb-3 text-center group-hover:text-white transition-colors">
            Next: How it's grown
          </span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </motion.div>
        </motion.button>

      </motion.div>
    </section>
  );
};

export default IsItSafeSection;
