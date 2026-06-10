import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '../context/ThemeContext';
import { IMPORT_CHART } from '../data';

gsap.registerPlugin(ScrollTrigger);

export default function ImportBarChart() {
  const { dark } = useTheme();
  const containerRef = useRef(null);
  const barsRef = useRef([]);
  const inView = useInView(containerRef, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    barsRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          delay: 0.3 + i * 0.12,
          ease: 'power3.out',
        }
      );
    });
  }, [inView]);

  const max = Math.max(...IMPORT_CHART.map(d => d.val));

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl border p-6 ${
        dark ? 'bg-gray-900/70 border-white/8' : 'bg-white border-gray-200 shadow-sm'
      }`}
    >
      <h3 className={`font-display font-bold text-lg mb-6 ${dark ? 'text-white' : 'text-gray-900'}`}>
        Évolution de la facture d'importation pharmaceutique (M$)
      </h3>

      <div className="space-y-4">
        {IMPORT_CHART.map((d, i) => (
          <div key={d.year} className="flex items-center gap-4">
            <span className={`text-sm font-bold w-12 text-right font-mono ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              {d.year}
            </span>
            <div className={`flex-1 rounded-lg overflow-hidden h-8 ${dark ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <div
                ref={el => (barsRef.current[i] = el)}
                className={`h-full flex items-center pl-3 rounded-lg origin-left ${
                  d.badge ? 'bg-gradient-to-r from-teal-700 to-teal-500' : 'bg-gradient-to-r from-teal-800/60 to-teal-600/60'
                }`}
                style={{ width: `${(d.val / max) * 100}%`, transform: 'scaleX(0)' }}
              >
                <span className="text-xs font-bold text-white/90">{d.val.toLocaleString()}</span>
              </div>
            </div>
            <div className="w-24 text-right flex items-center justify-end gap-2">
              <span className={`text-sm font-bold font-mono ${dark ? 'text-white' : 'text-gray-900'}`}>
                {d.val.toLocaleString()}
              </span>
              {d.badge && (
                <span className="text-xs font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">
                  {d.badge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className={`text-xs mt-4 italic ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
        Source : Ministère de l'Industrie Pharmaceutique — APN (novembre 2025)
      </p>
    </div>
  );
}
