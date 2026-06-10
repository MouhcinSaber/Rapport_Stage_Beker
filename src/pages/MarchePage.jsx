import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import SectionWrapper from '../components/SectionWrapper';
import KpiCard from '../components/KpiCard';
import ImportBarChart from '../components/ImportBarChart';
import { KPI_DATA, RANKING } from '../data';
import PremiumIcon from '../components/PremiumIcon';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const rowVariant = {
  hidden: { opacity: 0, x: -20 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export default function MarchePage() {
  const { dark } = useTheme();
  const maxCA = Math.max(...RANKING.map(r => r.ca));

  const renderCountry = (countryStr) => {
    const flagRegex = /([\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF])\s*(.*)/;
    const match = countryStr.match(flagRegex);
    if (match) {
      const flag = match[1];
      const name = match[2];
      return (
        <span className="flex items-center gap-1.5">
          <PremiumIcon name={flag} size={14} className="text-teal-500 flex-shrink-0" />
          <span>{name}</span>
        </span>
      );
    }
    return countryStr;
  };

  return (
    <main className={`pt-16 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <SectionWrapper
        tag="Page 4"
        title="II. Analyse Sectorielle — Marché Pharmaceutique Algérien"
        id="marche"
        className={dark ? 'bg-gray-950' : 'bg-white'}
      >
        <p className={`text-base leading-relaxed max-w-3xl mb-10 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
          L'industrie pharmaceutique algérienne traverse une transformation profonde depuis la création en 2020 d'un ministère dédié. La facture d'importation est passée de{' '}
          <strong className="text-teal-500">1,25 milliard de dollars en 2022</strong> à seulement{' '}
          <strong className="text-teal-500">515 millions en 2024</strong>, soit une réduction de plus de{' '}
          <strong className="text-brand-orange">58 %</strong> en deux ans.
        </p>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {KPI_DATA.map((kpi, i) => (
            <KpiCard key={kpi.lbl} {...kpi} delay={i} />
          ))}
        </div>

        {/* Chart */}
        <ImportBarChart />

        {/* Africa stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`mt-12 rounded-2xl border overflow-hidden ${
            dark ? 'border-white/8' : 'border-gray-200'
          }`}
        >
          <div className={`px-6 py-4 border-b ${dark ? 'border-white/5 bg-gray-900/60' : 'border-gray-100 bg-gray-50'}`}>
            <h3 className={`font-display font-bold text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>
              Leader africain de la production
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/5">
            {[
              { num: '649', label: 'Entreprises africaines totales', sub: 'Recensées dans 54 pays' },
              { num: '230', label: 'En Algérie', sub: '35% du parc continental', highlight: true, icon: '🏆' },
              { num: '46 M$', label: 'Export pharma 2024', sub: 'vs 31 M$ en 2023 (+48%)' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 text-center ${
                  stat.highlight
                    ? dark ? 'bg-teal-900/20' : 'bg-teal-50'
                    : dark ? 'bg-gray-900/40' : 'bg-white'
                }`}
              >
                <div className="flex justify-center mb-1">
                  {stat.icon && <PremiumIcon name={stat.icon} size={28} className="text-teal-400" />}
                </div>
                <div className={`font-display text-4xl font-black mb-1 ${
                  stat.highlight ? 'text-teal-400' : dark ? 'text-white' : 'text-gray-900'
                }`}>
                  {stat.num}
                </div>
                <div className={`text-sm font-semibold mb-1 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {stat.label}
                </div>
                <div className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Classement */}
      <SectionWrapper
        tag="Page 5"
        title="III. Classement des Laboratoires — Algérie 2024"
        id="classement"
        className={dark ? 'bg-gray-900/30' : 'bg-gray-50'}
      >
        <p className={`text-sm italic mb-6 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
          Source : Maghreb Émergent, avril 2025 — données ventes officinales + marché global 2024
        </p>

        {/* Desktop Table View */}
        <div className={`hidden md:block rounded-2xl border overflow-hidden ${dark ? 'border-white/8' : 'border-gray-200 shadow-sm'}`}>
          {/* Header */}
          <div className={`grid grid-cols-12 px-4 py-3 text-xs font-bold uppercase tracking-wider ${
            dark ? 'bg-teal-900/30 text-teal-400' : 'bg-teal-50 text-teal-700'
          }`}>
            <div className="col-span-1 text-center">#</div>
            <div className="col-span-3">Laboratoire</div>
            <div className="col-span-2">Pays</div>
            <div className="col-span-4">CA 2024 (M$)</div>
            <div className="col-span-2">Produit phare</div>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            {RANKING.map((row, i) => (
              <motion.div
                key={row.rank}
                variants={rowVariant}
                className={`grid grid-cols-12 px-4 py-3.5 border-b items-center group transition-colors duration-200 ${
                  row.highlight
                    ? dark
                      ? 'bg-teal-900/25 border-teal-500/20'
                      : 'bg-teal-50/80 border-teal-200'
                    : dark
                      ? i % 2 === 0 ? 'bg-gray-900/40 border-white/4' : 'bg-transparent border-white/4'
                      : i % 2 === 0 ? 'bg-gray-50/80 border-gray-100' : 'bg-white border-gray-100'
                } ${dark ? 'hover:bg-teal-900/15' : 'hover:bg-teal-50/50'}`}
              >
                <div className={`col-span-1 text-center font-display font-black text-lg ${
                  row.highlight ? 'text-brand-orange' : dark ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  {row.rank}
                </div>
                <div className={`col-span-3 font-semibold text-sm ${
                  row.highlight ? 'text-teal-400 font-bold' : dark ? 'text-white' : 'text-gray-900'
                }`}>
                  {row.lab}
                </div>
                <div className={`col-span-2 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {renderCountry(row.pays)}
                </div>
                <div className="col-span-4 flex items-center gap-3">
                  <div className={`flex-1 rounded-lg overflow-hidden h-5 ${dark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(row.ca / maxCA) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.05, ease: 'power3.out' }}
                      className={`h-full rounded-lg ${
                        row.highlight
                          ? 'bg-gradient-to-r from-brand-orange to-yellow-500'
                          : 'bg-gradient-to-r from-teal-600/60 to-teal-500/60'
                      }`}
                    />
                  </div>
                  <span className={`text-xs font-bold font-mono w-10 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {row.ca}
                  </span>
                </div>
                <div className={`col-span-2 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {row.produit}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile List View (320px responsive stack) */}
        <div className="md:hidden space-y-3">
          {RANKING.map((row, i) => (
            <motion.div
              key={row.rank}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`p-4 rounded-xl border flex flex-col gap-2 ${
                row.highlight
                  ? dark
                    ? 'bg-teal-900/25 border-teal-500/30 shadow-sm'
                    : 'bg-teal-50 border-teal-200 shadow-sm'
                  : dark
                    ? 'bg-gray-900/40 border-white/5'
                    : 'bg-white border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`font-display font-black text-sm px-2 py-0.5 rounded ${
                    row.highlight
                      ? 'bg-brand-orange text-white'
                      : dark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>
                    #{row.rank}
                  </span>
                  <span className={`font-bold text-sm ${
                    row.highlight ? 'text-teal-400' : dark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {row.lab}
                  </span>
                </div>
                <span className={`text-xs font-bold font-mono ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {row.ca} M$
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <div>{renderCountry(row.pays)}</div>
                <div className="italic">{row.produit}</div>
              </div>

              {/* Progress bar */}
              <div className={`w-full rounded-lg overflow-hidden h-2 ${dark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(row.ca / maxCA) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`h-full rounded-lg ${
                    row.highlight
                      ? 'bg-gradient-to-r from-brand-orange to-yellow-500'
                      : 'bg-gradient-to-r from-teal-600 to-teal-500'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`text-xs mt-4 italic ${dark ? 'text-gray-500' : 'text-gray-400'}`}
        >
          ★ Beker rivalise avec des multinationales aux ressources considérables (Hikma, Bayer, Sanofi, Novo Nordisk) 
          tout en maintenant une politique de prix axée sur l'accessibilité sociale.
        </motion.p>
      </SectionWrapper>
    </main>
  );
}
