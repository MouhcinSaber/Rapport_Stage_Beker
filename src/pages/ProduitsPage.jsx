import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import SectionWrapper from '../components/SectionWrapper';
import { PRODUCTS } from '../data';
import PremiumIcon from '../components/PremiumIcon';

export default function ProduitsPage() {
  const { dark } = useTheme();

  return (
    <main className={`pt-16 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <SectionWrapper
        tag="Page 8"
        title="VI. Portefeuille Produits & Domaines Thérapeutiques"
        id="produits"
        className={dark ? 'bg-gray-950' : 'bg-white'}
      >
        <p className={`text-base leading-relaxed max-w-3xl mb-10 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
          Beker Laboratoires dispose d'un portefeuille couvrant de multiples aires thérapeutiques. 
          Sa spécialisation dans les formes sèches lui permet de proposer des traitements en cardiologie, 
          système nerveux central, gastro-entérologie, hépatologie, urologie, infectiologie et allergologie.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRODUCTS.map((prod, i) => (
            <motion.div
              key={prod.name}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group rounded-2xl border overflow-hidden transition-all duration-300 cursor-default ${
                dark
                  ? 'bg-gray-900/70 border-white/5 hover:shadow-teal'
                  : 'bg-white border-gray-200 hover:shadow-lg'
              }`}
              style={{ borderTop: `3px solid ${prod.accent}` }}
            >
              {/* Card header gradient */}
              <div
                className="px-5 pt-5 pb-4"
                style={{ background: `linear-gradient(135deg, ${prod.accent}15, transparent)` }}
              >
                <div className="mb-3">
                  <PremiumIcon name={prod.icon} size={32} style={{ color: prod.accent }} />
                </div>
                <div
                  className="text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: prod.accent }}
                >
                  {prod.bu}
                </div>
                <h3 className={`font-display font-black text-xl ${dark ? 'text-white' : 'text-gray-900'}`}>
                  {prod.name}
                </h3>
              </div>

              {/* Products list */}
              <div className="px-5 pb-5">
                <ul className="space-y-1.5">
                  {prod.items.map(item => (
                    <li key={item} className={`flex items-center gap-2 text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: prod.accent }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* R&D highlight */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className={`mt-10 rounded-2xl p-8 border relative overflow-hidden ${
            dark
              ? 'bg-gradient-to-br from-teal-900/20 to-teal-800/10 border-teal-500/20'
              : 'bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200'
          }`}
        >
          <div className="absolute right-0 top-0 bottom-0 w-48 opacity-5">
            <div className="text-[200px] leading-none font-display font-black text-teal-400">R&D</div>
          </div>
          <h3 className={`font-display font-black text-2xl mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
            R&D comme moteur d'innovation
          </h3>
          <p className={`text-sm leading-relaxed max-w-2xl ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Ce qui distingue Beker de ses concurrents est son R&D{' '}
            <strong className="text-teal-500">intégralement internalisé</strong>. En travaillant quotidiennement 
            à l'optimisation des formulations, sans dépendance vis-à-vis de transferts technologiques, 
            Beker peut proposer des innovations adaptées aux spécificités cliniques du patient algérien. 
            Résultat : environ <strong className="text-brand-orange">20 nouvelles molécules</strong> proposées 
            à l'enregistrement chaque année auprès de l'ANPP.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            {['Cardiologie', 'SNC', 'Hépatologie', 'Urologie', 'Diabétologie', 'Rhumatologie', 'Allergologie'].map(a => (
              <span
                key={a}
                className={`px-3 py-1 text-xs font-semibold rounded-full ${
                  dark ? 'bg-teal-500/15 text-teal-300' : 'bg-teal-100 text-teal-800'
                }`}
              >
                {a}
              </span>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>
    </main>
  );
}
