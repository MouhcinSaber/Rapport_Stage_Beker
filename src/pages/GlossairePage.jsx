import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import SectionWrapper from '../components/SectionWrapper';
import { GLOSSARY } from '../data';

const BIBLIO = [
  {
    category: "Sources terrain — primaires",
    items: [
      "Entretien direct avec M. Smail Merzeg, Directeur National, Beker Laboratoires — mars 2026.",
      "Document de travail interne du groupe (État d\u2019avancement & Checklist, version provisoire, Saber / Merzeg / Sehailia, 2026).",
      "Observations terrain lors de la visite du siège social, Dar El Beïda, Alger — mars/avril 2026.",
    ],
  },
  {
    category: "Références documentaires — sources officielles",
    items: [
      "Ministère de l\u2019Industrie Pharmaceutique — Exposé devant la Commission APN, Wassim Kouidri (novembre 2025).",
      "Agence Nationale des Produits Pharmaceutiques (ANPP) — Données de marché 2024-2025.",
      "Conférence Ministérielle Africaine sur la production locale de médicaments — Alger, novembre 2025.",
    ],
  },
  {
    category: "Presse spécialisée & sources web",
    items: [
      "Maghreb Émergent — Top 10 des laboratoires pharmaceutiques en Algérie (avril 2025).",
      "Site officiel de Beker Laboratoires : bekerlaboratoires.com (consulté mars-avril 2026).",
      "TSA Algérie — Industrie pharmaceutique : l\u2019Algérie domine l\u2019Afrique (novembre 2025).",
      "APS — Diverses dépêches sur l\u2019industrie pharmaceutique algérienne (2024-2025).",
    ],
  },
];

export default function GlossairePage() {
  const { dark } = useTheme();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = GLOSSARY.filter(g =>
    g.term.toLowerCase().includes(query.toLowerCase()) ||
    g.def.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className={`pt-16 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <SectionWrapper
        tag="Page 20"
        title="XVIII. Glossaire"
        id="glossaire"
        className={dark ? 'bg-gray-950' : 'bg-white'}
      >
        <p className={`text-sm mb-8 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
          Les termes suivants apparaissent en gras dans le corps du rapport.
          Ce glossaire centralise leurs définitions pour faciliter la lecture.
        </p>

        {/* Search */}
        <div className="relative mb-8">
          <Search size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 ${dark ? 'text-gray-500' : 'text-gray-400'}`} />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Rechercher un terme..."
            className={`w-full pl-12 pr-10 py-3.5 rounded-2xl border text-sm transition-all outline-none focus:ring-2 focus:ring-teal-500/30 ${
              dark
                ? 'bg-gray-900/60 border-white/8 text-white placeholder-gray-600 focus:border-teal-500/40'
                : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-teal-400 shadow-sm'
            }`}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className={`absolute right-4 top-1/2 -translate-y-1/2 ${dark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-700'}`}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Results count */}
        <div className={`text-xs mb-4 ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
          {filtered.length} terme{filtered.length !== 1 ? 's' : ''} affiché{filtered.length !== 1 ? 's' : ''}
          {query && ` pour "${query}"`}
        </div>

        {/* Glossary grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((g, i) => (
              <motion.div
                key={g.term}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: i * 0.03 }}
                onClick={() => setSelected(selected?.term === g.term ? null : g)}
                className={`flex gap-4 p-4 rounded-2xl border cursor-pointer transition-all duration-200 ${
                  selected?.term === g.term
                    ? dark
                      ? 'bg-teal-900/25 border-teal-500/50'
                      : 'bg-teal-50 border-teal-300'
                    : dark
                      ? 'bg-gray-900/50 border-white/5 hover:border-teal-500/25 hover:bg-gray-900/70'
                      : 'bg-white border-gray-200 hover:border-teal-300 hover:shadow-sm'
                }`}
              >
                <div className="flex-shrink-0">
                  <span className={`font-mono font-black text-sm px-2.5 py-1 rounded-lg ${
                    dark ? 'bg-brand-orange/15 text-brand-orange' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {g.term}
                  </span>
                </div>
                <div className={`text-sm leading-relaxed ${
                  selected?.term === g.term
                    ? dark ? 'text-gray-300' : 'text-gray-800'
                    : dark ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  {selected?.term === g.term ? g.def : g.def.substring(0, 80) + (g.def.length > 80 ? '…' : '')}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Search size={48} className="mx-auto mb-4 text-teal-500/40" />
            <p className={`font-display font-bold text-lg ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
              Aucun terme trouvé pour «{query}»
            </p>
          </motion.div>
        )}

        {/* Bibliographie */}
        <div className="mt-20">
          <div className="section-tag mb-4">Page 19</div>
          <h2 className={`section-heading mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
            XVII. Bibliographie &amp; Sources
          </h2>
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-teal-500 to-brand-orange mb-8" />

          {BIBLIO.map((section, si) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: si * 0.1 }}
              className="mb-6"
            >
              <h3 className="font-display font-bold text-base mb-3 text-teal-500">{section.category}</h3>
              <ul className="space-y-2">
                {section.items.map((item, ii) => (
                  <li
                    key={ii}
                    className={`flex gap-3 items-start text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}
                  >
                    <span className="text-teal-500 mt-0.5 flex-shrink-0">◆</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </main>
  );
}
