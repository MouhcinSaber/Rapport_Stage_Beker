import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import SectionWrapper from '../components/SectionWrapper';
import { SKILLS } from '../data';
import PremiumIcon from '../components/PremiumIcon';

const difficulties = [
  { icon: '⏳', title: "Délais AMM", desc: "L'enregistrement auprès de l'ANPP peut prendre 18 à 36 mois, ralentissant la mise sur marché des nouvelles molécules." },
  { icon: '🌍', title: "Concurrence multinationale", desc: "Beker fait face à des géants comme Hikma, Bayer, Sanofi ou Novo Nordisk avec des ressources financières considérables." },
  { icon: '🎯', title: "Guerre des talents", desc: "Retenir des cadres hautement qualifiés dans un secteur très compétitif — solution : véhicules, primes, couverture santé." },
  { icon: '📦', title: "Dépendance API", desc: "Les principes actifs sont encore largement importés. L'Algérie travaille à développer une production locale de matières premières." },
];

const conclusionKpis = [
  { val: '2004',    lbl: 'Fondation Beker' },
  { val: 'Top 9',   lbl: 'Classement officinal 2024' },
  { val: '30 %',    lbl: 'Croissance annuelle moy.' },
  { val: '4 Mds $', lbl: 'Marché pharma algérien 2024' },
];

const signataires = [
  { name: 'Mouhcin Saber',  role: 'Stagiaire — L1 Commerce International' },
  { name: 'Adem Merzeg',    role: 'Stagiaire — L1 Commerce International' },
  { name: 'Amine Sehailia', role: 'Stagiaire — L1 Commerce International' },
];

import KpiCard from '../components/KpiCard';

export default function BilanPage() {
  const { dark } = useTheme();

  return (
    <main className={`pt-16 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>

      {/* Difficultés */}
      <SectionWrapper
        tag="Page 16"
        title="XIV. Difficultés Constatées"
        id="difficultes"
        className={dark ? 'bg-gray-950' : 'bg-white'}
      >
        <div className="grid md:grid-cols-2 gap-5">
          {difficulties.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-6 border transition-all duration-300 ${
                dark
                  ? 'bg-amber-900/10 border-amber-500/20 hover:border-amber-500/40'
                  : 'bg-amber-50/60 border-amber-200 hover:border-amber-300 hover:shadow-md'
              }`}
            >
              <div className="mb-3">
                <PremiumIcon name={d.icon} size={32} className="text-amber-500" />
              </div>
              <div className="text-xs font-bold tracking-wider text-brand-orange uppercase mb-2 flex items-center gap-1">
                <PremiumIcon name="warning" size={14} className="text-brand-orange" />
                Problème constaté
              </div>
              <h3 className={`font-display font-bold text-lg mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
                {d.title}
              </h3>
              <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Apprentissages */}
      <SectionWrapper
        tag="Page 17"
        title="XV. Apprentissages & Compétences Acquises"
        id="apprentissages"
        className={dark ? 'bg-gray-900/30' : 'bg-gray-50'}
      >
        <p className={`text-base leading-relaxed max-w-3xl mb-8 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
          Ce stage a permis une compréhension concrète de la force de vente dans le secteur pharmaceutique.
          Nous avons appris que <strong className="text-brand-orange">80 % de la performance terrain repose
          sur le relationnel et la négociation</strong> — leçon fondamentale pour notre futur parcours.
        </p>

        <div className={`rounded-2xl border overflow-hidden ${dark ? 'border-white/8' : 'border-gray-200 shadow-sm'}`}>
          <div className={`hidden md:grid grid-cols-5 px-5 py-3 text-xs font-bold uppercase tracking-wider border-b ${
            dark ? 'bg-teal-900/30 text-teal-400 border-white/5' : 'bg-teal-50 text-teal-700 border-gray-100'
          }`}>
            <div className="col-span-2">Compétence / Apprentissage</div>
            <div className="col-span-3">Ce que nous avons compris et intégré</div>
          </div>
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.key}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`grid grid-cols-1 md:grid-cols-5 px-5 py-4 border-b last:border-b-0 transition-colors ${
                dark
                  ? 'border-white/4 hover:bg-teal-900/10'
                  : 'border-gray-100 hover:bg-teal-50/50'
              } ${i % 2 === 0 ? (dark ? 'bg-gray-900/30' : 'bg-gray-50/50') : ''}`}
            >
              <div className={`col-span-1 md:col-span-2 text-sm font-bold pr-4 mb-1 md:mb-0 ${dark ? 'text-teal-400' : 'text-teal-700'}`}>
                {skill.key}
              </div>
              <div className={`col-span-1 md:col-span-3 text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                {skill.val}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className={`mt-8 p-6 rounded-2xl border ${
            dark ? 'bg-gray-900/50 border-white/5' : 'bg-white border-gray-200 shadow-sm'
          }`}
        >
          <h3 className={`font-display font-bold text-lg mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
            Bilan & projection professionnelle
          </h3>
          <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            {"Au terme de cette immersion, chacun repart avec une conviction renforcée : le Commerce International ne se résume pas à des flux de marchandises — il s'agit avant tout de relations humaines, de compréhension des marchés locaux et d'adaptation à des environnements réglementaires complexes."}
          </p>
        </motion.div>
      </SectionWrapper>

      {/* Conclusion */}
      <SectionWrapper
        tag="Page 18"
        title="XVI. Conclusion"
        id="conclusion"
        className={dark ? 'bg-gray-950' : 'bg-white'}
      >
        <div className="space-y-4 mb-10">
          {[
            "Ce stage de découverte au sein de la D.O.C de Beker Laboratoires a constitué une expérience fondatrice pour notre parcours en Commerce International à l'EFTG. En nous immergeant durant les vacances de printemps (mars/avril 2026), nous avons mesuré l'écart — parfois vertigineux — qui sépare les concepts théoriques de la réalité opérationnelle.",
            "Beker Laboratoires s'impose comme un modèle de réussite entrepreneuriale algérienne. L'entreprise a démontré en deux décennies de croissance soutenue — à un rythme annuel moyen de 30 % — qu'une vision industrielle ambitieuse, doublée d'un R&D internalisé et d'une force de vente bien structurée, peut permettre à une entreprise privée algérienne de rivaliser avec des multinationales.",
            "La dimension humaine, incarnée par la philosophie de M. Smail Merzeg — « 80 % de la performance terrain repose sur le relationnel » — restera l'enseignement le plus précieux de cette expérience.",
            "L'avenir de Beker s'oriente résolument vers l'international. Les nouvelles lignes certifiées BPF ouvrent la voie à l'exportation vers l'Europe, les États-Unis et les marchés africains.",
          ].map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}
            >
              {para}
            </motion.p>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {conclusionKpis.map((kpi, i) => (
            <KpiCard key={kpi.lbl} {...kpi} delay={i} />
          ))}
        </div>
      </SectionWrapper>

      {/* Signature */}
      <SectionWrapper
        tag="Page 21"
        title="XIX. Page de Signature"
        id="signature"
        className={dark ? 'bg-gray-900/30' : 'bg-gray-50'}
      >
        <p className={`text-sm text-center max-w-2xl mx-auto mb-10 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
          {"Nous, soussignés, attestons que le présent rapport de stage de découverte a été rédigé de manière honnête et rigoureuse, en s'appuyant sur les observations effectuées lors de notre immersion au sein de la D.O.C de Beker Laboratoires, durant les vacances de printemps (mars/avril 2026)."}
        </p>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {signataires.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`rounded-2xl p-6 text-center border ${
                i === 1
                  ? dark ? 'bg-teal-900/20 border-teal-500/30' : 'bg-teal-50 border-teal-200'
                  : dark ? 'bg-gray-900/60 border-white/5' : 'bg-white border-gray-200 shadow-sm'
              }`}
            >
              <div className="font-display font-black text-xl mb-1 text-teal-400">{s.name}</div>
              <div className={`text-xs italic mb-1 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{s.role}</div>
              <div className={`text-xs mb-6 ${dark ? 'text-gray-600' : 'text-gray-400'}`}>EFTG Sup Business School</div>
              <div className={`border-t pt-4 text-xs ${dark ? 'border-white/5 text-gray-600' : 'border-gray-200 text-gray-400'}`}>
                Signature : _____________________
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            { role: "Encadrante académique", name: "Mme Djadi", org: "EFTG Sup Business School — L1 CI", alt: false },
            { role: "Encadrant entreprise", name: "M. Smail Merzeg", org: "Directeur National — D.O.C, Beker Laboratoires", alt: true },
          ].map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`rounded-2xl p-6 border ${
                v.alt
                  ? dark ? 'bg-teal-900/15 border-teal-500/20' : 'bg-teal-50 border-teal-200'
                  : dark ? 'bg-gray-900/50 border-white/5' : 'bg-white border-gray-200 shadow-sm'
              }`}
            >
              <div className="text-xs font-bold tracking-wider text-teal-500 uppercase mb-2">{v.role}</div>
              <div className={`font-display font-black text-xl mb-1 ${dark ? 'text-white' : 'text-gray-900'}`}>{v.name}</div>
              <div className={`text-xs mb-6 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{v.org}</div>
              <div className={`space-y-3 text-xs ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
                <div className="pb-2 border-b border-dashed border-current/30">Appréciation : _______________________</div>
                <div className="pb-2 border-b border-dashed border-current/30">Date & Signature : ___________________</div>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </main>
  );
}
