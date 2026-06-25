import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import India from '@react-map/india';
import { useLanguage } from '../i18n';

const STATE_LENSES = {
  Maharashtra: {
    name: 'Maharashtra',
    theme: 'Dairy + Sweets',
    year: '2019',
    incident: 'FSSAI national milk survey: more than 93% of samples were reported safe, but a large share still missed one or more quality parameters.',
    stat: 'Milk, paneer, khoya, ghee, and sweets are everyday foods, so even “quality” failures scale quickly.',
    adulteration: 'Watch for dilution, low solids, contamination, residues, cold-chain breaks, and festive-season pressure on dairy sweets.',
    health: 'The fix is batch-level proof: source milk, processing date, cold-chain status, lab checks, and license traceability.',
    color: '#f97316',
    source: 'FSSAI dairy standards and national milk-quality survey context',
    link: { url: 'https://www.fssai.gov.in/cms/food-safety-and-standards.php', label: 'FSSAI Dairy Standards' },
  },
  Gujarat: {
    name: 'Gujarat',
    theme: 'Dairy Enforcement',
    year: '2026',
    incident: 'Reported synthetic-milk enforcement in Gujarat renewed attention on dairy testing, paneer, khoya, and ghee supply chains.',
    stat: 'Dairy trust cannot depend only on brand familiarity when local supply chains are fragmented.',
    adulteration: 'The practical risk is substitution: starches, oils, neutralizers, detergents, or non-milk solids imitating dairy texture.',
    health: 'A transparent system should flag failed batch tests before products move into sweets, restaurants, or retail counters.',
    color: '#fb923c',
    source: 'Recent enforcement reporting plus FSSAI dairy standards',
    link: { url: 'https://www.fssai.gov.in/cms/food-safety-and-standards.php', label: 'FSSAI Dairy Standards' },
  },
  Punjab: {
    name: 'Punjab',
    theme: 'Pesticide Residues',
    year: 'Ongoing',
    incident: 'High-input farming makes pesticide-residue monitoring and soil recovery central to consumer trust.',
    stat: 'The question is not whether every crop is unsafe. The question is whether input history and residue status are visible.',
    adulteration: 'Consumers rarely see spray interval, chemical name, harvest date, and residue test status together.',
    health: 'WHO notes pesticide risk depends on toxicity, amount, exposure route, and whether residues stay within maximum limits.',
    color: '#ef4444',
    source: 'WHO pesticide residue fact sheet',
    link: { url: 'https://www.who.int/news-room/fact-sheets/detail/pesticide-residues-in-food', label: 'WHO Residue Guidance' },
  },
  Haryana: {
    name: 'Haryana',
    theme: 'Pesticide + Grain Chain',
    year: 'Ongoing',
    incident: 'As part of the north Indian grain and vegetable belt, safety depends on input discipline and residue verification.',
    stat: 'Traceability should connect field input logs to mandi lots and retail batches.',
    adulteration: 'Without lot-level records, responsible farms and risky lots look identical at the market counter.',
    health: 'Residue monitoring protects both consumers and farmers by making chemical use measurable instead of invisible.',
    color: '#f87171',
    source: 'WHO pesticide residue fact sheet',
    link: { url: 'https://www.who.int/news-room/fact-sheets/detail/pesticide-residues-in-food', label: 'WHO Residue Guidance' },
  },
  'Uttar Pradesh': {
    name: 'Uttar Pradesh',
    theme: 'Festival Foods',
    year: 'Every festive season',
    incident: 'Demand spikes for khoya, paneer, sweets, oils, and spices create predictable windows for shortcuts.',
    stat: 'High-trust foods need high-frequency checks during peak demand, not only annual compliance paperwork.',
    adulteration: 'Visual quality can hide substituted fats, diluted dairy solids, colourants, stale oil, or filler ingredients.',
    health: 'A festival-food dashboard should show test date, vendor license, batch source, and failed-sample alerts.',
    color: '#eab308',
    source: 'FSSAI Eat Right India and food standards ecosystem',
    link: { url: 'https://eatrightindia.gov.in/', label: 'Eat Right India' },
  },
  'West Bengal': {
    name: 'West Bengal',
    theme: 'Fish Freshness',
    year: '2018',
    incident: 'FSSAI issued guidance on formalin in fish, emphasizing detection, prevention, and safer handling.',
    stat: 'Fresh fish is highly perishable, so transport time and temperature discipline decide safety.',
    adulteration: 'Preservation shortcuts become more tempting when cold-chain infrastructure is weak or transport is slow.',
    health: 'Consumers need freshness evidence: landing time, transport temperature, inspection status, and seller accountability.',
    color: '#3b82f6',
    source: 'FSSAI guidance document on formalin in fish',
    link: { url: 'https://fssai.gov.in/upload/uploadfiles/files/Guidance_Document_Formalin_Fish_14_08_2018.pdf', label: 'FSSAI Formalin Guidance' },
  },
  Kerala: {
    name: 'Kerala',
    theme: 'Fish Imports + Formalin Checks',
    year: '2018',
    incident: 'Kerala’s formalin-fish checks made fish preservation a national food-safety conversation.',
    stat: 'Coastal food systems need freshness proof across landing, transport, wholesale, and retail.',
    adulteration: 'The risk is not fish itself. The risk is hiding age or poor handling behind chemical preservation.',
    health: 'Traceability should show catch/source point, ice/cold-chain condition, and inspection status.',
    color: '#2563eb',
    source: 'FSSAI formalin-fish guidance and state enforcement context',
    link: { url: 'https://fssai.gov.in/upload/uploadfiles/files/Guidance_Document_Formalin_Fish_14_08_2018.pdf', label: 'FSSAI Formalin Guidance' },
  },
  'Tamil Nadu': {
    name: 'Tamil Nadu',
    theme: 'Fruit Ripening',
    year: '2018 / 2026',
    incident: 'FSSAI advisories and enforcement warnings target illegal calcium-carbide ripening of fruits such as mango, banana, and papaya.',
    stat: 'Fast-moving wholesale fruit markets need ripening records that distinguish safe ethylene use from banned carbide use.',
    adulteration: 'Uniform colour and fast ripening can hide unsafe handling when ripening chambers and traders are not logged.',
    health: 'A safe market needs chamber logs, trader accountability, and consumer-visible ripening status.',
    color: '#a855f7',
    source: 'FSSAI advisory on artificial ripening of fruits',
    link: { url: 'https://fssai.gov.in/upload/advisories/2018/08/5b850dc86241bLetter_Advisory_Artificial_Ripening_Fruits_28_08_2018.pdf', label: 'FSSAI Ripening Advisory' },
  },
  Telangana: {
    name: 'Telangana',
    theme: 'Fried-Food Oil',
    year: '2018 onward',
    incident: 'FSSAI’s RUCO push focuses on preventing repeated unsafe use of cooking oil and routing used oil to authorized collection.',
    stat: 'Street snacks and quick-service kitchens depend heavily on frying-oil discipline.',
    adulteration: 'Repeated heating degrades oil; Total Polar Compound checks and oil-change logs make the risk measurable.',
    health: 'Consumers need proof: oil-change time, TPC reading, and authorized used-oil disposal trail.',
    color: '#84cc16',
    source: 'FSSAI RUCO / used cooking oil control framework',
    link: { url: 'https://www.fssai.gov.in/', label: 'FSSAI Used Oil Guidance' },
  },
  Delhi: {
    name: 'Delhi',
    theme: 'Street Food + Licensing',
    year: 'Ongoing',
    incident: 'Dense street-food markets make vendor licensing, water quality, oil handling, and hygiene training especially visible.',
    stat: 'A megacity food lane can serve thousands daily from small kitchens with uneven infrastructure.',
    adulteration: 'The practical risks are water, oil reuse, storage, cross-contamination, and missing license visibility.',
    health: 'A consumer-facing QR should show license, hygiene checks, water source, and last inspection date.',
    color: '#14b8a6',
    source: 'FSSAI licensing, hygiene, and Eat Right India framework',
    link: { url: 'https://foscos.fssai.gov.in/', label: 'FSSAI FoSCoS Licensing' },
  },
};

const DEFAULT_LENS = {
  name: 'Select a State',
  theme: 'Evidence Gap',
  year: 'Needs local data',
  incident: 'This state is selectable on the map. Add verified local inspection, lab, or enforcement data before making a claim.',
  stat: 'The platform should separate verified state evidence from national-level guidance.',
  adulteration: 'Do not generalize a national issue into a state accusation without inspection data, dates, and source links.',
  health: 'The honest next step is state-wise testing, licensing, and incident logging.',
  color: '#94a3b8',
  source: 'Awaiting verified state-level source',
  link: { url: 'https://www.fssai.gov.in/', label: 'FSSAI Home' },
};

const HIGHLIGHT_COLORS = Object.fromEntries(
  Object.entries(STATE_LENSES).map(([state, lens]) => [state, lens.color])
);

const IndiaImpactSection = () => {
  const containerRef = useRef(null);
  const { t } = useLanguage();
  
  const [activeStateName, setActiveStateName] = useState('Maharashtra');
  const activeState = STATE_LENSES[activeStateName] || {
    ...DEFAULT_LENS,
    name: activeStateName || DEFAULT_LENS.name,
  };
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const sideProgressBarHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const downArrowOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  const handleScrollDownClick = () => {
    if (containerRef.current) {
      const bottomOfSection = containerRef.current.getBoundingClientRect().bottom + window.scrollY;
      window.scrollTo({ top: bottomOfSection, behavior: 'smooth' });
    }
  };

  return (
    <section id="impact" ref={containerRef} className="relative min-h-[150vh] w-full bg-[#050505] text-white scroll-mt-20">

      <div className="sticky top-0 h-screen w-full flex flex-col items-center overflow-hidden pt-12 md:pt-16">
        
        {/* DESKTOP LEFT SIDE INDICATOR */}
        <div className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 h-48 md:h-64 w-1 bg-zinc-800 rounded-full z-50 hidden md:block pointer-events-none">
          <motion.div style={{ height: sideProgressBarHeight }} className="w-full bg-red-600 rounded-full" />
        </div>

        {/* --- FIXED TITLE: Top Left Corner --- */}
        <div className="absolute top-24 left-4 md:top-24 md:left-24 z-40 pointer-events-none">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-red-300/70">Chapter 07 / National map</p>
          <h2 className="mt-1 text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-widest">
            The National Crisis
          </h2>
        </div>

        {/* HEADER TEXT */}
        <div className="z-40 text-center w-full px-4 mb-2 md:mb-6 mt-20 md:mt-8 pointer-events-none">
          <h3 className="text-2xl md:text-5xl font-bold text-gray-200 text-balance">
            {t('impactTitle')}
          </h3>
          <p className="text-sm md:text-base text-gray-400 mt-2 text-balance">
            {t('impactBody')}
          </p>
        </div>

        {/* ================= THE MAP & UI ================= */}
        <div className="relative w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-3 lg:gap-12 px-4 h-full pb-16">
          
          <div className="relative flex w-full max-w-[14rem] items-center justify-center sm:max-w-xs lg:max-w-md">
            <div className="india-map-shell relative z-10 w-full rounded-lg border border-white/10 bg-black/25 p-2 shadow-2xl shadow-black/40 md:p-4">
              <India
                type="select-single"
                size="100%"
                mapColor="rgba(255,255,255,0.16)"
                strokeColor="rgba(255,255,255,0.32)"
                strokeWidth={0.85}
                hoverColor="rgba(190,242,100,0.38)"
                selectColor={activeState.color}
                cityColors={HIGHLIGHT_COLORS}
                hints
                hintBackgroundColor="rgba(0,0,0,0.9)"
                hintTextColor="#ffffff"
                hintPadding="8px 10px"
                hintBorderRadius={6}
                onSelect={(state) => {
                  if (state) {
                    setActiveStateName(state);
                  }
                }}
              />
            </div>
            <div className="pointer-events-none absolute -inset-5 rounded-full bg-red-900/10 blur-3xl" />
          </div>

          {/* THE DATA PANEL */}
          <div className="w-full max-w-xl lg:w-1/2 h-auto md:h-[450px] relative z-30">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeState.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex h-full max-h-[340px] min-h-0 w-full flex-col rounded-lg border border-zinc-800 bg-black/70 p-4 shadow-2xl backdrop-blur-xl md:max-h-none md:p-8"
              >
                
                <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4 border-b border-zinc-800 pb-3 md:pb-4">
                  <div
                    className="h-4 w-4 rounded-full shadow-[0_0_15px_currentColor]"
                    style={{ backgroundColor: activeState.color, color: activeState.color }}
                  />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/35">
                      {activeState.theme} / {activeState.year}
                    </p>
                    <h3 className="text-xl md:text-3xl font-bold text-white uppercase tracking-wider">
                    {activeState.name}
                    </h3>
                  </div>
                </div>

                <div className="hide-scrollbar flex min-h-0 flex-grow flex-col gap-3 overflow-y-auto pb-3 pr-2 md:gap-4 md:pb-4">
                  
                  {/* Statistic Highlight */}
                  <div className="bg-zinc-900/80 p-3 md:p-4 rounded-lg border border-zinc-700">
                    <h4 className="text-zinc-400 font-bold text-xs uppercase mb-1 tracking-widest">Incident / Year</h4>
                    <p className="mb-3 text-sm font-semibold leading-relaxed text-white">
                      {activeState.incident}
                    </p>
                    <h4 className="text-zinc-400 font-bold text-xs uppercase mb-1 tracking-widest">Why it matters</h4>
                    <p className="text-sm md:text-base font-semibold text-white leading-relaxed">
                      {activeState.stat}
                    </p>
                  </div>

                  {/* Fact 1: Adulteration */}
                  <div className="bg-black/50 p-3 md:p-4 rounded-lg border-l-4 border-red-500">
                    <h4 className="text-red-400 font-bold text-sm uppercase mb-1 tracking-widest flex items-center gap-2">
                      <span className="text-lg">⚠️</span> The Threat
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {activeState.adulteration}
                    </p>
                  </div>

                  {/* Fact 2: Health Issue */}
                  <div className="bg-black/50 p-3 md:p-4 rounded-lg border-l-4 border-orange-500 mb-4">
                    <h4 className="text-orange-400 font-bold text-sm uppercase mb-1 tracking-widest flex items-center gap-2">
                      <span className="text-lg">🏥</span> Health Impact
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {activeState.health}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-xs font-semibold leading-relaxed text-white/45">
                    Source lens: {activeState.source}
                  </div>
                </div>

                {/* Resource Link Button */}
                <a 
                  href={activeState.link.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="mt-auto pointer-events-auto bg-zinc-900 hover:bg-black text-gray-300 hover:text-white border border-gray-700 px-4 py-3 rounded-lg text-xs md:text-sm flex items-center justify-center gap-2 transition-colors w-full"
                >
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  {activeState.link.label}
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* DOWNWARD SCROLL PROMPT */}
        <motion.button 
          onClick={handleScrollDownClick}
          style={{ opacity: downArrowOpacity }}
          aria-label="Scroll to solutions"
          className="absolute bottom-4 left-1/2 hidden transform -translate-x-1/2 flex-col items-center z-50 cursor-pointer group pointer-events-auto md:flex"
        >
          <span className="text-white/50 text-xs tracking-widest uppercase mb-2 group-hover:text-white transition-colors">
            Next: The Solution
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

export default IndiaImpactSection;
