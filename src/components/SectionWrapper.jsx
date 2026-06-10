import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function SectionWrapper({ children, tag, title, id, className = '' }) {
  const { dark } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id={id} ref={ref} className={`py-20 px-4 ${className}`}>
      <div className="max-w-6xl mx-auto">
        {/* Tag */}
        {tag && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="section-tag mb-4"
          >
            {tag}
          </motion.div>
        )}

        {/* Title */}
        {title && (
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`section-heading mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}
          >
            {title}
          </motion.h2>
        )}

        {/* Divider line */}
        {title && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="origin-left w-16 h-1 rounded-full bg-gradient-to-r from-teal-500 to-brand-orange mb-8"
          />
        )}

        {children}
      </div>
    </section>
  );
}
