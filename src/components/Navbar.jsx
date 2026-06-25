import { useEffect, useState } from 'react';
import { Languages, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n';

const Navbar = () => {
  const [progress, setProgress] = useState(0);
  const { languageMeta, openLanguageSelector, t } = useLanguage();

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-[120] px-3 pt-3 md:px-6">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-white/10 bg-black/55 shadow-2xl shadow-black/30 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between px-4 md:px-5">
          <a href="#main-content" className="flex min-w-0 items-center gap-3 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime-400 text-black">
              <Leaf size={19} strokeWidth={2.4} aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-sm font-black uppercase tracking-[0.22em]">FreshFly</span>
              <span className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:block">
                {t('brandSubtitle')}
              </span>
            </span>
          </a>

          <button
            type="button"
            onClick={openLanguageSelector}
            className="inline-flex h-10 max-w-[52vw] items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 text-xs font-black uppercase tracking-[0.16em] text-white transition hover:border-lime-300/50 hover:bg-lime-300/10"
            aria-label={t('changeLanguage')}
          >
            <Languages size={17} aria-hidden="true" />
            <span className="truncate" dir={languageMeta.dir}>{languageMeta.nativeName}</span>
          </button>
        </div>

        <motion.div className="h-1 bg-white/10" aria-hidden="true">
          <motion.div
            className="h-full bg-lime-400"
            style={{ scaleX: progress, transformOrigin: '0% 50%' }}
          />
        </motion.div>

      </div>
    </header>
  );
};

export default Navbar;
