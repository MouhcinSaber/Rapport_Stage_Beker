import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, Hexagon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAV_LINKS } from '../data';

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <>
      {/* Scroll Progress */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5">
        <motion.div
          className="h-full bg-gradient-to-r from-teal-500 to-brand-orange origin-left"
          style={{ scaleX: progress / 100 }}
          initial={{ scaleX: 0 }}
        />
      </div>

      <header
        className={`fixed top-0.5 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? dark
              ? 'glass-dark border-b border-white/5 shadow-xl'
              : 'glass-light border-b border-gray-200/80 shadow-xl'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="text-teal-500"
            >
              <Hexagon size={26} strokeWidth={1.5} />
            </motion.div>
            <span className={`font-display font-black text-lg tracking-tight ${dark ? 'text-white' : 'text-gray-900'}`}>
              Beker <span className="text-teal-500">Labo</span>
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'text-teal-500'
                        : dark
                          ? 'text-gray-300 hover:text-white hover:bg-white/5'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-indicator"
                          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-teal-500"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggle}
              className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                dark ? 'bg-teal-700' : 'bg-teal-100'
              } border ${dark ? 'border-teal-600' : 'border-teal-200'}`}
              aria-label="Toggle theme"
            >
              <motion.div
                className={`absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center ${
                  dark ? 'bg-teal-400' : 'bg-teal-600'
                }`}
                animate={{ x: dark ? 28 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                {dark
                  ? <Moon size={13} className="text-gray-900" />
                  : <Sun size={13} className="text-white" />
                }
              </motion.div>
            </motion.button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className={`md:hidden p-2 rounded-xl border transition-colors ${
                dark
                  ? 'border-white/10 text-white hover:bg-white/5'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-t ${
                dark ? 'border-white/5 bg-gray-950/95' : 'border-gray-200 bg-white/95'
              } backdrop-blur-xl`}
            >
              <ul className="p-4 flex flex-col gap-1">
                {NAV_LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-teal-500/10 text-teal-500'
                            : dark
                              ? 'text-gray-300 hover:bg-white/5 hover:text-white'
                              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                        }`
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
