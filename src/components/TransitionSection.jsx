import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../i18n';

const TransitionSection = () => {
  const containerRef = useRef(null);
  const { t } = useLanguage();
  
  // We track the scroll just for this short bridge section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Sentence 1 fades in and out
  const sentence1Opacity = useTransform(scrollYProgress, [0.0, 0.15, 0.3], [0, 1, 0]);
  const sentence1Y = useTransform(scrollYProgress, [0.0, 0.15, 0.3], [30, 0, -30]);

  // Sentence 2 fades in and out
  const sentence2Opacity = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [0, 1, 0]);
  const sentence2Y = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [30, 0, -30]);

  // Sentence 3 (The Big Reveal) stays on screen at the end
  const sentence3Opacity = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);
  const sentence3Scale = useTransform(scrollYProgress, [0.6, 0.8], [0.8, 1]);

  // --- NAVIGATION PROMPTS (Just like Section 2) ---
  // The side scroll indicator fills up as you move down
  const sideProgressBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // The final prompt pointing to section 3 appears at the very end
  const nextSectionPromptOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  return (
    <section ref={containerRef} className="relative h-[200vh] w-full bg-black text-white" aria-label="Transition to food production">
      
      {/* The sticky frame that holds the text in the center of the screen */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6 text-center">
        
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

        {/* A very faint, slow-pulsing background glow */}
        <motion.div
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(132,204,22,0.08),rgba(127,29,29,0.16),transparent)] pointer-events-none"
        />

        {/* Sentence 1 */}
        <motion.div 
          style={{ opacity: sentence1Opacity, y: sentence1Y }}
          className="absolute w-full max-w-4xl"
        >
          <h2 className="text-3xl md:text-5xl font-light text-gray-300 text-balance">
            {t('transitionOne')}
          </h2>
        </motion.div>

        {/* Sentence 2 */}
        <motion.div 
          style={{ opacity: sentence2Opacity, y: sentence2Y }}
          className="absolute w-full max-w-4xl"
        >
          <h2 className="text-3xl md:text-5xl font-light text-gray-300 text-balance">
            {t('transitionTwo')}
          </h2>
        </motion.div>

        {/* Sentence 3 */}
        <motion.div 
          style={{ opacity: sentence3Opacity, scale: sentence3Scale }}
          className="absolute w-full max-w-5xl"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-widest leading-tight text-balance">
            {t('transitionRootA')} <br />
            <span className="text-green-500">{t('transitionRootB')}</span>
          </h2>
        </motion.div>

        {/* --- SECTION END PROMPT (Points to the next section) --- */}
        <motion.div 
          style={{ opacity: nextSectionPromptOpacity }}
          className="absolute bottom-8 flex flex-col items-center z-50 cursor-pointer"
        >
          <span className="text-white font-bold tracking-widest uppercase mb-3">
            Next: How it's grown
          </span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center"
          >
            {/* Downward pointing arrow */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default TransitionSection;
