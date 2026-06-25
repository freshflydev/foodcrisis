import React from 'react';
import { ClipboardCheck, FlaskConical, QrCode, Thermometer, Utensils } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n';

const CHECKS = [
  {
    title: 'Lab Test',
    Icon: FlaskConical,
    text: 'Milk, paneer, oils, spices, and produce need batch-level test records, not only brand trust.',
  },
  {
    title: 'Trace Code',
    Icon: QrCode,
    text: 'A QR trail should show source, date, processor, transporter, and the last verified checkpoint.',
  },
  {
    title: 'Cold Chain',
    Icon: Thermometer,
    text: 'Dairy, fish, and fresh produce need temperature discipline from pickup to counter.',
  },
  {
    title: 'Oil Log',
    Icon: ClipboardCheck,
    text: 'Fried-food kitchens should show oil-change records, TPC checks, and safe used-oil disposal.',
  },
  {
    title: 'Surplus Route',
    Icon: Utensils,
    text: 'Edible surplus should be rescued quickly through verified partners before it becomes waste.',
  },
];

const ProofChecklistSection = () => {
  const { t } = useLanguage();

  return (
  <section className="relative w-full bg-[#030703] px-4 py-24 text-white md:px-12">
    <div className="mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12 max-w-3xl"
      >
        <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-lime-300/80">
          Chapter 08 / What proof looks like
        </p>
        <h2 className="text-4xl font-black uppercase tracking-normal text-balance md:text-6xl">
          {t('proofTitle')}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-white/55 md:text-xl">
          {t('proofBody')}
        </p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-5">
        {CHECKS.map((item, index) => {
          const Icon = item.Icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-lg border border-white/10 bg-black/40 p-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-[0.22em] text-white/30">
                  0{index + 1}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-lime-300 text-black">
                  <Icon size={20} aria-hidden="true" />
                </span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/55">{item.text}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
  );
};

export default ProofChecklistSection;
