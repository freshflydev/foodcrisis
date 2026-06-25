import React from 'react';
import { motion, useTransform } from 'framer-motion';

// It takes the 'scrollYProgress' from the section it lives inside
const ScrollPrompt = ({ scrollProgress, nextText = "Keep Scrolling" }) => {
  // Only fades in when the section is 85% to 100% complete
  const promptOpacity = useTransform(scrollProgress, [0.85, 0.95], [0, 1]);

  return (
    <motion.div 
      style={{ opacity: promptOpacity }}
      className="absolute bottom-8 right-8 flex flex-col items-center z-50 pointer-events-none"
    >
      <span className="text-white/50 text-xs md:text-sm tracking-widest uppercase mb-3">
        {nextText}
      </span>
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-xl shadow-[0_0_15px_rgba(255,255,255,0.1)]"
      >
        👇
      </motion.div>
    </motion.div>
  );
};

export default ScrollPrompt;