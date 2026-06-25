import { useMemo, useState } from 'react';
import { ArrowRight, Check, Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import { getLanguageMessage, useLanguage } from '../i18n';

const LanguageGate = () => {
  const { language, languages, needsLanguageSelection, setLanguage, t } = useLanguage();
  const [selectedLanguage, setSelectedLanguage] = useState(language);

  const selected = useMemo(
    () => languages.find((item) => item.code === selectedLanguage) || languages[0],
    [languages, selectedLanguage]
  );
  const selectedCopy = (key) => getLanguageMessage(selected.code, key);

  if (!needsLanguageSelection) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex min-h-screen items-center justify-center overflow-y-auto bg-black px-4 py-6 text-white"
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(132,204,22,0.18),transparent_34rem),linear-gradient(180deg,rgba(127,11,11,0.2),#020202_62%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-red-950/40 to-transparent" />

      <motion.div
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-5xl rounded-lg border border-white/10 bg-black/72 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl md:p-5"
      >
        <div className="mb-4 flex flex-col gap-4 border-b border-white/10 pb-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-lime-300 text-black">
              <Languages size={22} aria-hidden="true" />
            </div>
            <div>
              <p className="mb-2 text-[10px] font-black uppercase tracking-[0.26em] text-lime-200/75">
                FreshFly Food Crisis Lab
              </p>
              <h1 id="language-title" className="text-2xl font-black uppercase tracking-normal text-balance md:text-4xl">
                {selectedCopy('selectTitle')}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/55">
                {t('selectHint')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLanguage(selectedLanguage)}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-white px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-black transition hover:bg-lime-300 md:min-w-44"
          >
            {selectedCopy('continueLabel')}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="mb-4 rounded-lg border border-lime-300/20 bg-lime-300/10 p-4">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-lime-100/60">
            {selected.nativeName} / {selected.name}
          </p>
          <p className="mt-2 text-base font-semibold leading-relaxed text-white md:text-lg" dir={selected.dir}>
            {selectedCopy('nativeLine')}
          </p>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <div className="grid max-h-[48vh] gap-2 overflow-y-auto pr-1 sm:grid-cols-2 md:max-h-[52vh] lg:grid-cols-3 xl:grid-cols-4">
            {languages.map((item) => {
              const active = item.code === selectedLanguage;

              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedLanguage(item.code)}
                  className={`group flex min-h-[4.75rem] items-start justify-between rounded-md border p-3 text-left transition ${
                    active
                      ? 'border-lime-300 bg-lime-300 text-black'
                      : 'border-white/10 bg-white/[0.035] text-white hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  <span>
                    <span className="block text-lg font-black leading-tight" dir={item.dir}>
                      {item.nativeName}
                    </span>
                    <span className={`mt-1 block text-xs font-bold uppercase tracking-[0.18em] ${active ? 'text-black/55' : 'text-white/40'}`}>
                      {item.name}
                    </span>
                  </span>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border ${
                      active ? 'border-black/15 bg-black text-lime-200' : 'border-white/10 bg-black/30 text-transparent group-hover:text-white/60'
                    }`}
                    aria-hidden="true"
                  >
                    <Check size={15} />
                  </span>
                </button>
              );
            })}
          </div>
          </div>
      </motion.div>
    </motion.div>
  );
};

export default LanguageGate;
