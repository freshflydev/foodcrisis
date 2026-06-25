import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// --- THE FACTORY FOOD DATA ---
const FACTORY_DATA = [
  {
    id: "paneer",
    brandType: "Packaged Paneer",
    image: "/food/paneer.svg",
    fakeLabel: "Label: 100% Pure Dairy",
    realLabel: "Truth: Needs Batch Testing",
    facts: [
      { heading: "India Staple", text: "Paneer is a high-trust Indian protein, but texture alone cannot prove it was made from safe, compliant milk." },
      { heading: "Batch Proof", text: "A credible paneer pack should connect milk source, date, lab status, cold chain, and FSSAI license details." }
    ],
    reference: { url: "https://www.fssai.gov.in/cms/food-safety-and-standards.php", label: "Read FSSAI Dairy Standards" }
  },
  {
    id: "snacks",
    brandType: "Namkeen & Fried Snacks",
    image: "/food/snacks.svg",
    fakeLabel: "Label: Freshly Fried",
    realLabel: "Truth: Oil Log Required",
    facts: [
      { heading: "Oil Quality", text: "Repeated frying degrades oil. Food operators need controls for Total Polar Compounds and safe used-oil disposal." },
      { heading: "RUCO Link", text: "FSSAI's RUCO initiative pushes used cooking oil away from food reuse and into authorized collection channels." }
    ],
    reference: { url: "https://www.fssai.gov.in/", label: "Read FSSAI / RUCO" }
  },
  {
    id: "chocolate",
    brandType: "Popular Milk Chocolates",
    image: "/food/chocolate.svg",
    fakeLabel: "Label: Cocoa & Milk",
    realLabel: "Truth: Read Ingredients",
    facts: [
      { heading: "Label Literacy", text: "Chocolate quality depends on ingredient order, cocoa solids, added fats, and sugar, not only front-pack claims." },
      { heading: "Claim Check", text: "India's regulator expects food labels and claims to avoid misleading consumers about health or composition." }
    ],
    reference: { url: "https://www.fssai.gov.in/", label: "Check FSSAI Labelling" }
  },
  {
    id: "colddrink",
    brandType: "Carbonated Cold Drinks",
    image: "/food/cola.svg",
    fakeLabel: "Label: Refreshing Energy",
    realLabel: "Truth: Liquid Sugar",
    facts: [
      { heading: "Fast Sugar", text: "Sweetened drinks can deliver sugar quickly without satiety, making portion awareness important." },
      { heading: "Additive Clarity", text: "Colouring, acidity regulators, caffeine, and sweeteners should be visible in a label people can actually understand." }
    ],
    reference: { url: "https://www.fssai.gov.in/", label: "Check Beverage Standards" }
  }
];

const HowItsMadeSection = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0); 
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const sideProgressBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const healthyOpacity = useTransform(scrollYProgress, [0.1, 0.3], [1, 0]); 
  const toxicOpacity = useTransform(scrollYProgress, [0.35, 0.55], [0, 1]); 
  const scannerLaserY = useTransform(scrollYProgress, [0.2, 0.6], ["0%", "100%"]);
  
  const imageFilter = useTransform(
    scrollYProgress, 
    [0.2, 0.5], 
    ["grayscale(0%) contrast(1)", "grayscale(80%) sepia(30%) contrast(1.2) hue-rotate(-10deg)"]
  );

  const downArrowOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  const currentProduct = FACTORY_DATA[activeIndex];

  const handleNext = () => {
    if (activeIndex < FACTORY_DATA.length - 1) {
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
    <section id="made" ref={containerRef} className="relative h-[250vh] w-full bg-[#080808] text-white scroll-mt-20">

      <div className="sticky top-0 h-screen w-full flex flex-col items-center overflow-hidden">
        
        <div className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 h-48 md:h-64 w-1 bg-zinc-800 rounded-full z-50 hidden md:block pointer-events-none">
          <motion.div style={{ height: sideProgressBarHeight }} className="w-full bg-red-600 rounded-full" />
        </div>

        <div className="absolute top-24 left-4 right-4 md:top-24 md:left-24 md:right-24 z-40 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="pointer-events-none">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-red-300/70">Chapter 06 / Processing layer</p>
            <h2 className="mt-1 text-xl md:text-2xl font-black text-white uppercase tracking-[0.18em]">
              How it's made
            </h2>
          </div>

          <div className="flex max-w-full overflow-x-auto rounded-lg border border-white/10 bg-black/55 p-1 backdrop-blur-md hide-scrollbar">
            {FACTORY_DATA.map((product, index) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  resetScroll();
                }}
                className={`shrink-0 rounded-md px-3 py-2 text-[10px] font-black uppercase tracking-[0.16em] transition ${
                  activeIndex === index
                    ? 'bg-red-500 text-white'
                    : 'text-white/45 hover:bg-white/10 hover:text-white'
                }`}
              >
                {product.id}
              </button>
            ))}
          </div>
        </div>

        {activeIndex > 0 && (
          <button onClick={handlePrev} aria-label="Previous product" className="absolute left-4 md:left-24 top-[56%] md:top-1/2 transform -translate-y-1/2 z-50 bg-black/80 p-3 md:p-4 rounded-lg border border-gray-600 hover:border-red-500 hover:bg-red-900 transition-all cursor-pointer shadow-lg">
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
        )}
        {activeIndex < FACTORY_DATA.length - 1 && (
          <button onClick={handleNext} aria-label="Next product" className="absolute right-4 md:right-24 top-[56%] md:top-1/2 transform -translate-y-1/2 z-50 bg-black/80 p-3 md:p-4 rounded-lg border border-gray-600 hover:border-red-500 hover:bg-red-900 transition-all cursor-pointer shadow-lg">
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        )}

        <div className="relative w-full h-full flex flex-col items-center justify-center mt-10 md:mt-0">
          <div className="relative z-20 w-full max-w-5xl px-4 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 pb-[10vh] md:pb-[15vh]">
            
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentProduct.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col md:flex-row items-center justify-center w-full relative"
              >
                
                <motion.div style={{ opacity: toxicOpacity }} className="hidden md:block flex-1 max-w-xs bg-black/80 p-6 rounded-lg border-l-4 border-red-600 z-40">
                  <h3 className="text-xl lg:text-2xl font-bold text-red-500 mb-2">{currentProduct.facts[0].heading}</h3>
                  <p className="text-sm text-gray-300">{currentProduct.facts[0].text}</p>
                </motion.div>

                <motion.div style={{ opacity: toxicOpacity }} className="md:hidden w-full max-w-xs bg-black/80 p-4 rounded-lg border border-red-900/50 mb-4 z-40 text-center">
                  <h3 className="text-lg font-bold text-red-500 mb-1">{currentProduct.facts[0].heading}</h3>
                  <p className="text-xs text-gray-300">{currentProduct.facts[0].text}</p>
                </motion.div>

                {/* --- THE CENTER IMAGE WITH FIXES --- */}
                <div className="relative flex flex-col items-center mx-auto z-20">
                  
                  <motion.div style={{ opacity: healthyOpacity }} className="absolute -top-10 md:-top-12 bg-green-900/80 text-green-100 px-4 py-1.5 rounded-md text-xs md:text-sm shadow-lg whitespace-nowrap z-50 border border-green-500">
                    {currentProduct.fakeLabel}
                  </motion.div>

                  {/* Image wrapper */}
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-lg border-4 border-zinc-800 overflow-hidden relative bg-black shadow-2xl">
                    <div className="absolute inset-x-0 top-0 z-20 flex justify-between px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                      <span>scan</span>
                      <span>batch</span>
                    </div>
                    <motion.img 
                      src={currentProduct.image} 
                      alt={currentProduct.brandType} 
                      style={{ filter: imageFilter }}
                      className="w-full h-full object-cover" 
                    />
                    
                    <motion.div style={{ opacity: toxicOpacity }} className="absolute inset-0 border-[6px] border-red-600 rounded-lg pointer-events-none" />
                    <motion.div style={{ top: scannerLaserY }} className="absolute left-0 w-full h-1 bg-red-500 shadow-[0_0_20px_rgba(239,68,68,1)] z-30" />
                    <motion.div style={{ opacity: toxicOpacity }} className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(239,68,68,0.12),transparent)] pointer-events-none" />
                  </div>

                  {/* FIXED WARNING STAMP: Moved completely outside the overflow-hidden wrapper */}
                  <motion.div 
                    style={{ opacity: toxicOpacity }} 
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50 w-full flex justify-center"
                  >
                    <div className="text-white font-bold text-center text-sm md:text-base uppercase animate-pulse bg-red-600 px-6 py-2 rounded-md shadow-[0_0_30px_rgba(239,68,68,1)] -rotate-12 border-2 border-white whitespace-nowrap">
                      Warning: Mismatch
                    </div>
                  </motion.div>

                  <motion.div style={{ opacity: toxicOpacity }} className="absolute -bottom-8 md:-bottom-10 bg-red-900 text-white font-bold px-4 py-2 rounded-md shadow-xl whitespace-nowrap border border-red-500 z-50 text-sm md:text-base">
                    {currentProduct.realLabel}
                  </motion.div>
                </div>

                <motion.div style={{ opacity: toxicOpacity }} className="hidden md:block flex-1 max-w-xs bg-black/80 p-6 rounded-lg border-r-4 border-red-600 z-40 text-right">
                  <h3 className="text-xl lg:text-2xl font-bold text-red-500 mb-2">{currentProduct.facts[1].heading}</h3>
                  <p className="text-sm text-gray-300">{currentProduct.facts[1].text}</p>
                </motion.div>

                <motion.div style={{ opacity: toxicOpacity }} className="md:hidden w-full max-w-xs bg-black/80 p-4 rounded-lg border border-red-900/50 mt-10 z-40 text-center">
                  <h3 className="text-lg font-bold text-red-500 mb-1">{currentProduct.facts[1].heading}</h3>
                  <p className="text-xs text-gray-300">{currentProduct.facts[1].text}</p>
                </motion.div>

              </motion.div>
            </AnimatePresence>
          </div>

          <motion.a 
            style={{ opacity: toxicOpacity }}
            href={currentProduct.reference.url} 
            target="_blank" 
            rel="noreferrer" 
            className="absolute bottom-[10%] md:bottom-20 md:left-24 z-50 pointer-events-auto bg-zinc-900 hover:bg-black text-gray-300 hover:text-white border border-gray-700 px-5 py-3 rounded-lg text-xs md:text-sm flex items-center gap-2 transition-colors shadow-lg"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            {currentProduct.reference.label}
          </motion.a>

        </div>

        <motion.button 
          onClick={handleScrollDownClick}
          style={{ opacity: downArrowOpacity }}
          aria-label="Scroll to national impact"
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-50 cursor-pointer group pointer-events-auto"
        >
          <span className="text-white/50 text-xs tracking-widest uppercase mb-2 group-hover:text-white transition-colors">
            Next: National impact
          </span>
          <motion.div 
            animate={{ y: [0, 8, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-8 h-8 md:w-10 md:h-10 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)]"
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

export default HowItsMadeSection;
