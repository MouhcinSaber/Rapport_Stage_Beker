import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { useTheme } from '../context/ThemeContext';

export default function KpiCard({ val, lbl, delay = 0, numericVal = null }) {
  const { dark } = useTheme();
  const ref = useRef(null);
  const numRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  useEffect(() => {
    if (inView && numericVal !== null && numRef.current) {
      gsap.fromTo(
        numRef.current,
        { innerText: 0 },
        {
          innerText: numericVal,
          duration: 2,
          delay: delay * 0.3,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate() {
            if (numRef.current) {
              numRef.current.innerText = Math.floor(parseFloat(numRef.current.innerText)).toLocaleString();
            }
          },
        }
      );
    }
  }, [inView, numericVal, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: delay * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.02, boxShadow: '0 20px 60px rgba(10,147,150,0.3)' }}
      className={`relative overflow-hidden rounded-2xl p-6 text-center border transition-colors group cursor-default ${
        dark
          ? 'bg-gray-900/80 border-white/8 hover:border-teal-500/40'
          : 'bg-white border-gray-200 hover:border-teal-400 shadow-sm hover:shadow-teal'
      }`}
    >
      {/* Shimmer overlay on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-500/5 to-transparent shimmer" />
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-teal-500/5 rounded-bl-3xl" />

      <div className={`font-display text-3xl md:text-4xl font-black mb-2 gradient-text`}>
        {val}
      </div>
      <div className={`text-sm leading-tight ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
        {lbl}
      </div>
    </motion.div>
  );
}
