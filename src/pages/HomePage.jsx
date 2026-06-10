import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import HeroParticles from '../components/HeroParticles';
import KpiCard from '../components/KpiCard';
import { useTheme } from '../context/ThemeContext';
import { KPI_DATA } from '../data';
import PremiumIcon from '../components/PremiumIcon';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function HomePage() {
  const { dark } = useTheme();
  const titleRef = useRef(null);
  const lineRef = useRef(null);

  // GSAP hero timeline
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(lineRef.current,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
  }, []);

  return (
    <main className={dark ? 'bg-gray-950' : 'bg-teal-50/30'}>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className={`relative min-h-screen flex flex-col justify-center overflow-hidden pt-16 ${
        dark ? 'bg-hero-dark' : 'bg-hero-light'
      }`}>
        <HeroParticles />

        {/* Decorative orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full bg-brand-orange/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 text-teal-400 text-xs font-bold tracking-widest uppercase mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse-slow" />
            Stage de Découverte · Mars / Avril 2026
          </motion.div>

          {/* Main Title */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="mb-6"
          >
            <motion.h1
              variants={item}
              ref={titleRef}
              className={`font-display font-black text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none mb-4 ${
                dark ? 'text-white' : 'text-gray-900'
              }`}
            >
              Rapport de{' '}
              <span className="gradient-text">Stage</span>
            </motion.h1>
            <motion.div variants={item} className="flex items-center justify-center gap-4 mb-4">
              <div ref={lineRef} className="h-px w-24 bg-brand-orange origin-left" />
              <p className={`font-display font-black text-3xl md:text-4xl lg:text-5xl ${
                dark ? 'text-teal-400' : 'text-teal-700'
              }`}>
                Beker Laboratoires
              </p>
              <div className="h-px w-24 bg-brand-orange origin-right" />
            </motion.div>
            <motion.p variants={item} className={`text-lg md:text-xl ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Direction des Opérations Commerciales
            </motion.p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-brand-orange text-xl italic font-medium mb-8"
          >
            « Because We Care »
          </motion.p>

          {/* Authors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-3 mb-4"
          >
            {['Mouhcin Saber', 'Adem Merzeg', 'Amine Sehailia'].map((name, i) => (
              <span
                key={name}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${
                  dark
                    ? 'border-teal-500/30 bg-teal-500/10 text-teal-300'
                    : 'border-teal-400/40 bg-teal-50 text-teal-800'
                }`}
              >
                {name}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className={`text-sm mb-12 ${dark ? 'text-gray-500' : 'text-gray-500'}`}
          >
            EFTG Sup Business School · Licence 1 Commerce International · 2025–2026
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-4 mb-20"
          >
            <Link
              to="/marche"
              className="group relative px-8 py-3.5 rounded-2xl font-display font-bold text-white overflow-hidden shadow-teal hover:shadow-teal-lg transition-all duration-300"
              style={{ background: 'linear-gradient(135deg, #0A9396, #005F73)' }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Découvrir le rapport
                <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            <Link
              to="/glossaire"
              className={`px-8 py-3.5 rounded-2xl font-display font-bold border transition-all duration-300 ${
                dark
                  ? 'border-white/20 text-white hover:border-teal-400/50 hover:bg-teal-400/5'
                  : 'border-gray-300 text-gray-700 hover:border-teal-400 hover:bg-teal-50'
              }`}
            >
              Glossaire
            </Link>
          </motion.div>

          {/* KPI Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {KPI_DATA.map((kpi, i) => (
              <KpiCard key={kpi.lbl} {...kpi} delay={i} />
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className={`text-xs tracking-widest uppercase ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
            Défiler
          </span>
          <ChevronDown size={18} className={dark ? 'text-gray-500' : 'text-gray-400'} />
        </motion.div>
      </section>

      {/* ── INTRO ────────────────────────────────────────── */}
      <section className={`py-24 px-4 ${dark ? 'bg-gray-950' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="section-tag mb-4">Page 3 · Introduction</div>
          <h2 className={`section-heading mb-6 ${dark ? 'text-white' : 'text-gray-900'}`}>
            I. Introduction Générale
          </h2>
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-teal-500 to-brand-orange mb-10" />

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: 'graduation-cap',
                title: 'Contexte académique',
                text: "Dans le cadre de notre formation en Licence 1 Commerce International à l'EFTG Sup Business School, le module \u00AB Techniques d'Expression \u00BB supervisé par Mme Djadi intègre un stage de découverte d'entreprise.",
              },
              {
                icon: 'target',
                title: 'Objectif du stage',
                text: "Effectuer un passage concret de la théorie à la pratique dans le secteur pharmaceutique. La D.O.C de Beker Laboratoires représentait un terrain idéal pour observer les concepts de marketing, stratégie commerciale et distribution B2B.",
              },
              {
                icon: 'users',
                title: 'Notre groupe',
                text: "Mouhcin Saber, Adem Merzeg et Amine Sehailia ont bénéficié d'un accès privilégié à la D.O.C, facilité par le lien familial d'Adem Merzeg avec M. Smail Merzeg, Directeur National.",
              },
              {
                icon: 'map',
                title: 'Organisation du rapport',
                text: "Ce rapport suit une progression logique macro → méso → micro : analyse du marché, présentation de l'entreprise, focus sur la D.O.C, puis bilan personnel.",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl p-6 border transition-all duration-300 ${
                  dark
                    ? 'bg-gray-900/60 border-white/5 hover:border-teal-500/30'
                    : 'bg-gray-50 border-gray-200 hover:border-teal-300 hover:shadow-md'
                }`}
              >
                <div className="mb-3 text-teal-500">
                  <PremiumIcon name={card.icon} size={32} className="text-teal-500" />
                </div>
                <h3 className={`font-display font-bold text-lg mb-2 text-teal-500`}>{card.title}</h3>
                <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{card.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Macro → Micro flow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className={`mt-8 rounded-2xl p-6 border ${
              dark ? 'bg-gray-900/40 border-white/5' : 'bg-teal-50 border-teal-100'
            }`}
          >
            <p className={`text-sm font-semibold mb-4 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              Progression logique du rapport
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {[
                { icon: 'bar-chart', text: 'Marché Algérien' },
                { icon: 'factory', text: 'Beker Labo.' },
                { icon: 'clipboard', text: 'Focus D.O.C' },
                { icon: 'graduation-cap', text: 'Bilan Personnel' }
              ].map((step, i, arr) => (
                <div key={step.text} className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-xl text-sm font-semibold border flex items-center gap-2 ${
                    dark
                      ? 'border-teal-500/30 bg-teal-500/10 text-teal-300'
                      : 'border-teal-400/40 bg-white text-teal-800 shadow-sm'
                  }`}>
                    <PremiumIcon name={step.icon} size={16} className={dark ? 'text-teal-300' : 'text-teal-600'} />
                    {step.text}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="text-brand-orange font-bold">→</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
