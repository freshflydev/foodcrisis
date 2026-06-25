import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Text3D, Center, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useLanguage } from '../i18n';

// This makes the background slowly rotate, feeling like an endless 3D space
const MovingBackground = ({ scrollProgress }) => {
  const groupRef = useRef();
  
  // This smoothly spins the stars around us
  useFrame(() => {
    const progress = scrollProgress.get();

    if (groupRef.current) {
      groupRef.current.rotation.y += 0.00035 + progress * 0.001;
      groupRef.current.rotation.x += 0.00015;
    }

  });

  return (
    <group ref={groupRef}>
      <Sparkles count={260} scale={15} size={2} speed={0.45} opacity={0.38} color="#ffffff" />
      <Sparkles count={90} scale={11} size={4} speed={0.25} opacity={0.22} color="#84cc16" />
      <Sparkles count={70} scale={12} size={3} speed={0.18} opacity={0.16} color="#b91c1c" />
    </group>
  );
};

// This makes the 3D text fit any screen perfectly
const CrisisDrips = ({ scale, scrollProgress }) => {
  const groupRef = useRef();
  const drops = useMemo(
    () => [
      [0.45, -0.62, 0.06, 0.48, 0.03],
      [1.15, -0.72, 0.045, 0.32, 0.22],
      [1.95, -0.66, 0.055, 0.5, 0.14],
      [2.8, -0.72, 0.04, 0.34, 0.37],
      [3.75, -0.65, 0.065, 0.58, 0.08],
      [4.55, -0.75, 0.045, 0.38, 0.28],
      [5.35, -0.68, 0.06, 0.52, 0.18],
      [6.05, -0.74, 0.04, 0.31, 0.45],
    ],
    []
  );

  useFrame(({ clock }) => {
    const progress = scrollProgress.get();
    const reveal = THREE.MathUtils.smoothstep(progress, 0.62, 0.95);

    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, index) => {
      const phase = drops[index][4];
      const pulse = 0.72 + Math.sin(clock.elapsedTime * 2.2 + phase * 8) * 0.22;
      child.visible = reveal > 0.02;
      child.scale.y = (0.2 + reveal * drops[index][3] * pulse) * scale;
      child.scale.x = drops[index][2] * scale;
      child.scale.z = drops[index][2] * scale;
      child.position.y = (drops[index][1] - reveal * 0.18 * pulse) * scale;
      child.material.opacity = reveal * (0.55 + pulse * 0.2);
    });
  });

  return (
    <group ref={groupRef} position={[0, -0.08 * scale, 0.16]}>
      {drops.map(([x, y, radius], index) => (
        <mesh key={index} position={[x * scale, y * scale, 0]}>
          <capsuleGeometry args={[radius, 1, 8, 16]} />
          <meshPhysicalMaterial color="#7f0b0b" roughness={0.42} metalness={0.08} transparent opacity={0} />
        </mesh>
      ))}
    </group>
  );
};

const Responsive3DText = ({ scrollProgress }) => {
  const { viewport } = useThree();
  const materialRef = useRef();
  const backMaterialRef = useRef();
  const textFitScale = viewport.width < 4 ? viewport.width / 12.5 : viewport.width / 17;
  const perfectScale = Math.min(textFitScale, viewport.height / 4.6, 0.86); 
  const green = useMemo(() => new THREE.Color('#84cc16'), []);
  const amber = useMemo(() => new THREE.Color('#facc15'), []);
  const red = useMemo(() => new THREE.Color('#b91c1c'), []);
  const blackRed = useMemo(() => new THREE.Color('#3f0505'), []);

  useFrame(({ clock }) => {
    const progress = scrollProgress.get();
    const danger = THREE.MathUtils.smoothstep(progress, 0.68, 0.92);
    const sickly = THREE.MathUtils.smoothstep(progress, 0.56, 0.72);
    const base = green.clone().lerp(amber, sickly).lerp(red, danger);
    const pulse = Math.sin(clock.elapsedTime * 3.2) * 0.08 * danger;

    if (materialRef.current) {
      materialRef.current.color.copy(base);
      materialRef.current.emissive.copy(red).multiplyScalar(0.05 + danger * (0.55 + pulse));
      materialRef.current.roughness = THREE.MathUtils.lerp(0.28, 0.58, danger);
      materialRef.current.metalness = THREE.MathUtils.lerp(0.12, 0.02, danger);
    }

    if (backMaterialRef.current) {
      backMaterialRef.current.color.copy(blackRed);
      backMaterialRef.current.opacity = THREE.MathUtils.lerp(0.22, 0.66, danger);
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.14}>
      <Center>
        <group>
          <Text3D
            font="/fonts/Inter_Bold.json"
            size={perfectScale}
            height={perfectScale * 0.24}
            curveSegments={36}
            bevelEnabled
            bevelThickness={perfectScale * 0.022}
            bevelSize={perfectScale * 0.018}
            position={[0.04 * perfectScale, -0.04 * perfectScale, -0.13 * perfectScale]}
          >
            FOOD CRISIS
            <meshStandardMaterial ref={backMaterialRef} color="#3f0505" transparent opacity={0.28} />
          </Text3D>
          <Text3D
            font="/fonts/Inter_Bold.json"
            size={perfectScale}
            height={perfectScale * 0.22}
            curveSegments={36}
            bevelEnabled
            bevelThickness={perfectScale * 0.02}
            bevelSize={perfectScale * 0.018}
          >
            FOOD CRISIS
            <meshStandardMaterial
              ref={materialRef}
              color="#84cc16"
              emissive="#111500"
              roughness={0.28}
              metalness={0.12}
            />
          </Text3D>
          <CrisisDrips scale={perfectScale} scrollProgress={scrollProgress} />
        </group>
      </Center>
    </Float>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // INITIAL PROMPT: Appears when page loads, disappears as soon as they start scrolling
  const initialPromptOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const topIntroOpacity = useTransform(scrollYProgress, [0, 0.5, 0.66], [1, 1, 0.08]);

  // Step 1: "What ?"
  const whatOpacity = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const whatScale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1.2]);

  // Step 2: "Is"
  const isOpacity = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.5], [0, 1, 1, 0]);
  const isScale = useTransform(scrollYProgress, [0.25, 0.45], [0.8, 1.2]);

  // Step 3: "FOOD CRISIS ?"
  const foodCrisisOpacity = useTransform(scrollYProgress, [0.5, 0.6, 1], [0, 1, 1]);
  const foodCrisisScale = useTransform(scrollYProgress, [0.5, 0.7], [0.5, 1]);
  const redFloodOpacity = useTransform(scrollYProgress, [0.58, 0.78, 1], [0, 0.55, 0.9]);
  const redFloodY = useTransform(scrollYProgress, [0.58, 1], ["-55%", "120%"]);
  const truthLineOpacity = useTransform(scrollYProgress, [0.68, 0.82], [0, 1]);

  // SECTION END PROMPT: Appears at the very end to move them to Section 2
  const continuePromptOpacity = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]);

  // RIGHT SIDE PROGRESS BAR
  const sideProgressBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative h-[320vh] w-full bg-black" aria-label="Food crisis introduction">
      
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* RIGHT SIDE INDICATOR: Consistent with all sections */}
        <div className="absolute right-4 md:right-6 top-1/2 transform -translate-y-1/2 h-48 md:h-64 w-1 bg-zinc-800 rounded-full z-50 hidden sm:block">
          <motion.div 
            style={{ height: sideProgressBarHeight }} 
            className="w-full bg-white rounded-full"
          />
        </div>

        {/* 3D Background */}
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <MovingBackground scrollProgress={scrollYProgress} />
          </Canvas>
        </div>

        <motion.div
          style={{ opacity: redFloodOpacity }}
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-full bg-[radial-gradient(circle_at_center,rgba(127,11,11,0.35),transparent_44%),linear-gradient(180deg,transparent,rgba(127,11,11,0.3),transparent)]"
          aria-hidden="true"
        />

        {/* TOP FIXED TEXT */}
        <motion.div style={{ opacity: topIntroOpacity }} className="absolute top-28 md:top-28 w-full flex flex-col items-center z-20 px-4">
          <p className="mb-4 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.28em] text-lime-200/80">
            {t('heroKicker')}
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-widest text-white text-center text-balance">
            {t('heroLead')}
          </h1>
          
          {/* INITIAL SCROLL PROMPT: Sits right under "Do you know" */}
          <motion.div 
            style={{ opacity: initialPromptOpacity }}
            className="mt-6 flex flex-col items-center"
          >
            <span className="text-gray-400 text-xs md:text-sm tracking-widest uppercase mb-2">
              {t('heroScroll')}
            </span>
            <motion.div 
              animate={{ y: [0, 8, 0] }} 
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-5 h-8 border-2 border-gray-400 rounded-full flex justify-center p-1"
            >
              <div className="w-1 h-2 bg-gray-400 rounded-full" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* CENTER ANIMATING WORDS */}
        <div className="z-10 relative w-full flex items-center justify-center h-full px-4">
          
          <motion.h2
            style={{ opacity: whatOpacity, scale: whatScale }}
            className="absolute text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-widest text-white text-center"
          >
            {t('heroWhat')}
          </motion.h2>

          <motion.h2
            style={{ opacity: isOpacity, scale: isScale }}
            className="absolute text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-widest text-white text-center"
          >
            {t('heroIs')}
          </motion.h2>

          <motion.div
            style={{ opacity: foodCrisisOpacity, scale: foodCrisisScale }}
            className="absolute inset-0 w-full h-full flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="relative w-full h-[54vh] md:h-[80vh]">
              <motion.div
                style={{ y: redFloodY, opacity: redFloodOpacity }}
                className="absolute left-1/2 top-1/2 z-10 h-32 w-[82vw] max-w-5xl -translate-x-1/2 rounded-[50%] bg-red-700/30 blur-2xl mix-blend-screen"
              />
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 10]} intensity={1.15} />
                <pointLight position={[-3, -2, 3]} color="#84cc16" intensity={1.2} />
                <pointLight position={[3, 1, 4]} color="#dc2626" intensity={2.2} />
                <Responsive3DText scrollProgress={scrollYProgress} />
              </Canvas>
            </div>
          </motion.div>

        </div>

        <motion.div
          style={{ opacity: truthLineOpacity }}
          className="absolute bottom-28 z-30 max-w-xl px-6 text-center"
        >
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.24em] text-red-200/80">
            {t('heroTruth')}
          </p>
        </motion.div>

        {/* FINAL SCROLL PROMPT: Takes them to the next section */}
        <motion.div 
          style={{ opacity: continuePromptOpacity }}
          className="absolute bottom-10 flex flex-col items-center z-30"
        >
          <span className="text-gray-400 text-xs md:text-sm tracking-widest uppercase mb-3">
            {t('heroUncover')}
          </span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
