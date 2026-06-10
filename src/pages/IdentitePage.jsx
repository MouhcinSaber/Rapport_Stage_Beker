import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import SectionWrapper from '../components/SectionWrapper';
import { FICHE, TIMELINE } from '../data';
import PremiumIcon from '../components/PremiumIcon';

export default function IdentitePage() {
  const { dark } = useTheme();

  return (
    <main className={`pt-16 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>

      {/* Identité */}
      <SectionWrapper
        tag="Page 6"
        title="IV. Identité de Beker Laboratoires"
        id="identite"
        className={dark ? 'bg-gray-950' : 'bg-white'}
      >
        <div className="grid md:grid-cols-2 gap-10">
          {/* Fiche table */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`rounded-2xl border overflow-hidden ${dark ? 'border-white/8' : 'border-gray-200 shadow-sm'}`}
          >
            <div className={`px-4 py-3 border-b font-display font-bold text-sm ${
              dark ? 'border-white/5 bg-teal-900/30 text-teal-400' : 'border-gray-100 bg-teal-50 text-teal-700'
            }`}>
              Fiche d'identité
            </div>
            {FICHE.map(([key, val], i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className={`grid grid-cols-1 sm:grid-cols-5 border-b last:border-b-0 ${
                  dark ? 'border-white/4' : 'border-gray-100'
                } ${i % 2 === 0
                  ? dark ? 'bg-gray-900/40' : 'bg-gray-50/60'
                  : dark ? 'bg-transparent' : 'bg-white'
                }`}
              >
                <div className={`col-span-1 sm:col-span-2 px-4 py-2 sm:py-3 text-xs font-bold ${dark ? 'text-teal-400' : 'text-teal-700'}`}>
                  {key}
                </div>
                <div className={`col-span-1 sm:col-span-3 px-4 pb-3 sm:py-3 text-xs ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {val}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Timeline + growth */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className={`font-display font-bold text-lg mb-6 ${dark ? 'text-white' : 'text-gray-900'}`}>
                Trajectoire & croissance
              </h3>
              <div className="space-y-4">
                {TIMELINE.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full border-2 mt-0.5 ${
                        item.active
                          ? 'bg-brand-orange border-brand-orange shadow-orange'
                          : 'bg-teal-500 border-teal-400'
                      }`} />
                      {i < TIMELINE.length - 1 && (
                        <div className={`w-px flex-1 mt-2 ${dark ? 'bg-white/10' : 'bg-gray-200'}`} />
                      )}
                    </div>
                    <div className="pb-4">
                      <div className={`text-xs font-bold mb-0.5 ${
                        item.active ? 'text-brand-orange' : 'text-teal-400'
                      }`}>{item.year}</div>
                      <div className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Growth stat */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className={`rounded-2xl p-8 text-center border ${
                dark
                  ? 'bg-gradient-to-br from-teal-900/30 to-teal-800/10 border-teal-500/20'
                  : 'bg-gradient-to-br from-teal-50 to-teal-100/50 border-teal-200'
              }`}
            >
              <div className="font-display text-6xl font-black gradient-text mb-2">+30%</div>
              <div className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                Croissance annuelle moyenne depuis la fondation (2004)
              </div>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`rounded-2xl p-6 border ${
                dark ? 'bg-gray-900/50 border-white/5' : 'bg-white border-gray-200 shadow-sm'
              }`}
            >
              <h4 className={`font-display font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
                Avantage compétitif clé
              </h4>
              <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                R&D <strong className="text-teal-500">entièrement internalisé</strong> — Beker développe ses formulations sans 
                recourir à des licences ou à des transferts technologiques extérieurs, proposant chaque année environ{' '}
                <strong className="text-brand-orange">20 nouvelles molécules</strong> à l'enregistrement auprès de l'ANPP.
              </p>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Production */}
      <SectionWrapper
        tag="Page 7"
        title="V. Processus de Production"
        id="production"
        className={dark ? 'bg-gray-900/30' : 'bg-gray-50'}
      >
        {/* Note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`rounded-xl border-l-4 border-brand-orange p-5 mb-10 ${
            dark ? 'bg-yellow-900/10' : 'bg-amber-50'
          }`}
        >
          <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-orange mb-1">
            <PremiumIcon name="warning" size={16} className="text-brand-orange" />
            Note préliminaire —
          </span>
          <span className={`block text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            N'ayant pas visité l'usine d'Oued Smar (accès réservé), cette section repose sur une recherche documentaire 
            du processus standard de fabrication conforme aux normes BPF / GMP.
          </span>
        </motion.div>

        <div className="space-y-4 max-w-3xl">
          {[
            { num: '①', name: "R&D & Formulation", desc: "Développement in-house des nouvelles formulations. ~20 nouvelles molécules par an proposées à l'enregistrement. Aucun recours à des licences externes — avantage compétitif majeur." },
            { num: '②', name: "Sourcing API", desc: "Achat des Principes Actifs (API) auprès de fournisseurs certifiés. Contrôle de conformité des lots entrants (certificats d'analyse, tests de pureté)." },
            { num: '③', name: "Fabrication (Formes Sèches)", desc: "Pesée précise → granulation → compression (comprimés) ou encapsulage (gélules). Clean rooms à atmosphère contrôlée." },
            { num: '④', name: "Contrôle Qualité", desc: "Tests de dissolution, de stabilité (accélérés et temps réel), contrôle microbiologique. Vérification de conformité aux spécifications de l'AMM." },
            { num: '⑤', name: "Conditionnement & Libération", desc: "Mise sous blister (PVC/Aluminium), cartonnage, étiquetage. Libération finale par le pharmacien responsable avant expédition." },
          ].map((step, i) => (
            <div key={step.num} className="flex gap-1 flex-col">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ x: 4 }}
                className={`flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300 ${
                  dark
                    ? 'bg-gray-900/60 border-white/5 hover:border-teal-500/30'
                    : 'bg-white border-gray-200 hover:border-teal-300 hover:shadow-md'
                }`}
              >
                <div className="font-display text-2xl font-black text-teal-400 w-10 text-center flex-shrink-0">
                  {step.num}
                </div>
                <div>
                  <div className={`font-display font-bold mb-1 ${dark ? 'text-white' : 'text-gray-900'}`}>
                    {step.name}
                  </div>
                  <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
              {i < 4 && (
                <div className="flex justify-center">
                  <div className={`w-px h-4 ${dark ? 'bg-teal-500/30' : 'bg-teal-300'}`} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Compliance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center gap-4 p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20"
        >
          <PremiumIcon name="check" size={24} className="text-emerald-500 flex-shrink-0" />
          <div>
            <strong className={`font-display font-bold text-emerald-400`}>Conformité réglementaire</strong>
            <p className={`text-sm mt-0.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              L'ensemble du processus est conduit conformément aux BPF (Bonnes Pratiques de Fabrication), 
              équivalentes aux normes GMP internationales.
            </p>
          </div>
        </motion.div>
      </SectionWrapper>
    </main>
  );
}
