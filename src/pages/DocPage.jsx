import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import SectionWrapper from '../components/SectionWrapper';
import KpiCard from '../components/KpiCard';
import { DOC_POLES } from '../data';
import PremiumIcon from '../components/PremiumIcon';

const depts = [
  { name: 'Direction R&D',     sub: '~20 mol./an',        focus: false },
  { name: 'Production',        sub: 'Oued Smar · GMP',    focus: false },
  { name: 'Qualité & Régl.',   sub: 'AMM / ANPP',         focus: false },
  { name: 'D.O.C ★',          sub: 'M. Merzeg · 60 del.', focus: true  },
  { name: 'Directions Support', sub: 'RH · Finance · SI',  focus: false },
];

const docKpis = [
  { val: '60',  lbl: 'Délégués au national' },
  { val: '3',   lbl: 'Directeurs Régionaux' },
  { val: '3–5', lbl: 'Superviseurs / DR' },
  { val: '≥6',  lbl: 'Délégués / Superviseur' },
];

const regions = [
  { name: 'Est',    cities: 'Constantine · Annaba · Sétif', color: 'from-teal-600 to-teal-500' },
  { name: 'Centre', cities: 'Alger · Blida · Tizi Ouzou',  color: 'from-brand-deep to-teal-600', main: true },
  { name: 'Ouest',  cities: 'Oran · Tlemcen · Mostaganem', color: 'from-teal-700 to-teal-600' },
];

export default function DocPage() {
  const { dark } = useTheme();

  return (
    <main className={`pt-16 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>

      {/* Organisation générale */}
      <SectionWrapper
        tag="Pages 9–10"
        title="VII–VIII. Organisation & Organigramme"
        id="org"
        className={dark ? 'bg-gray-950' : 'bg-white'}
      >
        {/* Org chart */}
        <div className="mb-10">
          {/* DG */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-0"
          >
            <div className="px-8 py-4 rounded-2xl text-center shadow-teal-lg" style={{ background: 'linear-gradient(135deg, #005F73, #003D47)' }}>
              <div className="text-xs font-bold tracking-widest text-white/60 uppercase mb-1">Direction Générale</div>
              <div className="font-display font-black text-white text-lg">M. Rachid Kerrar</div>
              <div className="text-teal-300 text-sm">PDG & Fondateur</div>
            </div>
          </motion.div>

          {/* Connector */}
          <div className="flex justify-center">
            <div className={`w-px h-8 ${dark ? 'bg-teal-500/30' : 'bg-teal-300'}`} />
          </div>

          {/* Depts */}
          <div className="flex flex-wrap justify-center gap-3">
            {depts.map((dept, i) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className={`rounded-xl px-4 py-3 text-center border transition-all duration-300 min-w-[130px] ${
                  dept.focus
                    ? 'shadow-teal border-teal-500'
                    : dark
                      ? 'border-white/10 bg-gray-900/60'
                      : 'border-gray-200 bg-white shadow-sm'
                }`}
                style={dept.focus ? { background: 'linear-gradient(135deg, rgba(10,147,150,0.2), rgba(0,95,115,0.15))' } : {}}
              >
                <div className={`font-display font-bold text-sm ${
                  dept.focus ? 'text-teal-300' : dark ? 'text-white' : 'text-gray-900'
                }`}>{dept.name}</div>
                <div className={`text-xs mt-0.5 ${
                  dept.focus ? 'text-teal-400/70' : dark ? 'text-gray-500' : 'text-gray-400'
                }`}>{dept.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {docKpis.map((kpi, i) => (
            <KpiCard key={kpi.lbl} {...kpi} delay={i} />
          ))}
        </div>
      </SectionWrapper>

      {/* Focus D.O.C */}
      <SectionWrapper
        tag="Page 11"
        title="IX. Focus : La Direction Commerciale (D.O.C)"
        id="doc"
        className={dark ? 'bg-gray-900/30' : 'bg-gray-50'}
      >
        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`border-l-4 border-teal-500 pl-6 py-4 mb-10 rounded-r-2xl ${
            dark ? 'bg-teal-900/10' : 'bg-teal-50'
          }`}
        >
          <p className={`text-xl font-display font-bold italic ${dark ? 'text-teal-200' : 'text-teal-900'}`}>
            « 80 % de la performance commerciale dépend du relationnel »
          </p>
          <footer className="text-teal-500 text-sm font-semibold mt-2">
            — M. Smail Merzeg, Directeur National · D.O.C, Beker Laboratoires
          </footer>
        </motion.blockquote>

        <p className={`text-sm leading-relaxed mb-8 max-w-3xl ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
          La D.O.C constitue l'interface stratégique entre la production industrielle et le marché pharmaceutique national. 
          Sous la responsabilité de M. Smail Merzeg, Directeur National, elle pilote 60 collaborateurs répartis sur tout le territoire, 
          couvrant les opérations terrain et les fonctions support administratif et marketing.
        </p>

        {/* Poles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {DOC_POLES.map((pole, i) => (
            <motion.div
              key={pole.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`rounded-2xl p-5 border transition-all duration-300 ${
                dark
                  ? 'bg-gray-900/60 border-white/5 hover:border-teal-500/30'
                  : 'bg-white border-gray-200 hover:border-teal-300 hover:shadow-md'
              }`}
            >
              <div className="mb-3 text-teal-500">
                <PremiumIcon name={pole.icon} size={32} className="text-teal-500" />
              </div>
              <h3 className={`font-display font-bold text-base mb-2 text-teal-500`}>{pole.name}</h3>
              <p className={`text-xs leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{pole.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Fidelisation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`rounded-2xl p-6 border ${
            dark ? 'bg-gray-900/50 border-white/5' : 'bg-white border-gray-200 shadow-sm'
          }`}
        >
          <h3 className={`font-display font-bold text-lg mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>
            Politique de fidélisation & avantages en nature
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: '🚗', title: 'Véhicules de fonction', desc: 'Parc automobile interne — type Hyundai Creta' },
              { icon: '📈', title: 'Prime de performance', desc: 'Indexée sur les résultats commerciaux de chaque délégué' },
              { icon: '🏥', title: 'Couverture santé', desc: 'Complémentaire performante — réduit le turnover' },
            ].map((av, i) => (
              <div key={av.title} className={`flex gap-3 p-4 rounded-xl ${dark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                <PremiumIcon name={av.icon} size={28} className="text-teal-500 flex-shrink-0" />
                <div>
                  <div className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{av.title}</div>
                  <div className={`text-xs mt-0.5 ${dark ? 'text-gray-500' : 'text-gray-500'}`}>{av.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Couverture Géographique */}
      <SectionWrapper
        tag="Page 12"
        title="X. Couverture Géographique — 3 Régions"
        id="geo"
        className={dark ? 'bg-gray-950' : 'bg-white'}
      >
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {regions.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className={`rounded-2xl p-6 text-center border overflow-hidden relative ${
                r.main
                  ? 'border-teal-500 shadow-teal'
                  : dark ? 'border-white/8' : 'border-gray-200 shadow-sm'
              }`}
              style={r.main ? { background: 'linear-gradient(135deg, rgba(10,147,150,0.15), rgba(0,63,71,0.1))' } : {}}
            >
              {r.main && (
                <div className="absolute top-3 right-3 text-xs bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded-full font-bold">
                  Siège
                </div>
              )}
              <div className={`font-display text-4xl font-black mb-2 ${r.main ? 'text-teal-400' : dark ? 'text-white' : 'text-gray-900'}`}>
                {r.name}
              </div>
              <div className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{r.cities}</div>
            </motion.div>
          ))}
        </div>

        {/* Distribution flow */}
        <div>
          <h3 className={`font-display font-bold text-lg mb-6 ${dark ? 'text-white' : 'text-gray-900'}`}>
            Circuit de distribution — 100 % indirect
          </h3>

          {/* Desktop view (horizontal flow) */}
          <div className={`hidden md:flex flex-wrap items-stretch gap-0 rounded-2xl border overflow-hidden ${
            dark ? 'border-white/8' : 'border-gray-200 shadow-sm'
          }`}>
            {[
              { icon: '🏭', name: 'Beker Laboratoires', sub: 'Production · Oued Smar', highlight: true },
              { arrow: '→', label: 'Sell-in' },
              { icon: '🏢', name: 'Grossiste agréé', sub: 'KAM Interface · Répartiteur' },
              { arrow: '→', label: 'Sell-out' },
              { icon: '🏥', name: 'Pharmacie', sub: 'Officine · VP' },
              { arrow: '→', label: '' },
              { icon: '👤', name: 'Patient', sub: 'Accès au médicament' },
            ].map((node, i) => (
              node.arrow
                ? (
                  <div key={i} className={`flex flex-col items-center justify-center px-3 ${dark ? 'text-brand-orange' : 'text-teal-600'}`}>
                    <span className="text-xl font-bold">{node.arrow}</span>
                    {node.label && <span className="text-xs text-teal-500 font-bold">{node.label}</span>}
                  </div>
                )
                : (
                  <motion.div
                    key={i}
                    whileHover={{ backgroundColor: 'rgba(10,147,150,0.1)' }}
                    className={`flex-1 min-w-[120px] p-5 text-center transition-colors ${
                      node.highlight
                        ? dark ? 'bg-teal-900/20' : 'bg-teal-50'
                        : dark ? 'bg-gray-900/40' : 'bg-white'
                    }`}
                  >
                    <div className="mb-2 text-teal-500 flex justify-center">
                      <PremiumIcon name={node.icon} size={32} className="text-teal-500" />
                    </div>
                    <div className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{node.name}</div>
                    <div className={`text-xs mt-0.5 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{node.sub}</div>
                  </motion.div>
                )
            ))}
          </div>

          {/* Mobile view (320px responsive stacked flow) */}
          <div className="md:hidden space-y-3">
            {[
              { icon: '🏭', name: 'Beker Laboratoires', sub: 'Production · Oued Smar', highlight: true },
              { icon: '🏢', name: 'Grossiste agréé', sub: 'KAM Interface · Répartiteur', arrowLabel: 'Sell-in' },
              { icon: '🏥', name: 'Pharmacie', sub: 'Officine · VP', arrowLabel: 'Sell-out' },
              { icon: '👤', name: 'Patient', sub: 'Accès au médicament', arrowLabel: 'Usage' },
            ].map((node, i) => (
              <div key={i} className="flex flex-col items-center w-full">
                {i > 0 && (
                  <div className="flex flex-col items-center my-2 text-teal-600">
                    <span className="text-xs font-bold text-teal-500">{node.arrowLabel}</span>
                    <span className="text-xl font-bold">↓</span>
                  </div>
                )}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className={`w-full p-4 rounded-xl border text-center transition-colors ${
                    node.highlight
                      ? dark ? 'bg-teal-900/20 border-teal-500/30' : 'bg-teal-50 border-teal-200'
                      : dark ? 'bg-gray-900/40 border-white/5' : 'bg-white border-gray-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-4 text-left">
                    <div className="p-3 rounded-lg bg-teal-500/10 flex-shrink-0">
                      <PremiumIcon name={node.icon} size={28} className="text-teal-500" />
                    </div>
                    <div>
                      <div className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{node.name}</div>
                      <div className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{node.sub}</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

        </div>
      </SectionWrapper>
    </main>
  );
}
