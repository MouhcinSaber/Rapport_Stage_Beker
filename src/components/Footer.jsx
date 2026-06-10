import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { dark } = useTheme();

  return (
    <footer className={`border-t py-12 px-4 ${
      dark ? 'border-white/5 bg-gray-950' : 'border-gray-200 bg-white'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className={`font-display font-black text-xl mb-2 gradient-text`}>
              Beker Laboratoires
            </div>
            <p className={`text-xs leading-relaxed ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
              Rapport de Stage de Découverte · Mars/Avril 2026<br />
              Direction des Opérations Commerciales
            </p>
            <div className="mt-3 italic text-brand-orange text-sm">« Because We Care »</div>
          </div>

          {/* Navigation */}
          <div>
            <div className={`font-display font-bold text-sm mb-3 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              Navigation
            </div>
            <ul className="space-y-1.5">
              {[
                ['/','Accueil'],
                ['/marche','Marché Pharmaceutique'],
                ['/identite','Identité Beker'],
                ['/doc','D.O.C'],
                ['/produits','Produits'],
                ['/bilan','Bilan'],
                ['/glossaire','Glossaire'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`text-xs transition-colors ${
                      dark ? 'text-gray-500 hover:text-teal-400' : 'text-gray-400 hover:text-teal-600'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Signataires */}
          <div>
            <div className={`font-display font-bold text-sm mb-3 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              Signataires
            </div>
            <ul className="space-y-1">
              {['Mouhcin Saber', 'Adem Merzeg', 'Amine Sehailia'].map(name => (
                <li key={name} className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{name}</li>
              ))}
            </ul>
            <div className={`mt-4 text-xs ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
              Encadrante : <span className="text-teal-500">Mme Djadi</span><br />
              EFTG Sup Business School<br />
              L1 Commerce International · 2025–2026
            </div>
          </div>
        </div>

        <div className={`border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-3 ${
          dark ? 'border-white/5' : 'border-gray-100'
        }`}>
          <p className={`text-xs ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
            © 2026 · Rapport de Stage · Beker Laboratoires · EFTG Sup Business School
          </p>
          <p className={`text-xs ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
            Construit avec React · Tailwind · Framer Motion · GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}
