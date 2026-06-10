import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';

import HomePage from './pages/HomePage';
import MarchePage from './pages/MarchePage';
import IdentitePage from './pages/IdentitePage';
import DocPage from './pages/DocPage';
import ProduitsPage from './pages/ProduitsPage';
import BilanPage from './pages/BilanPage';
import GlossairePage from './pages/GlossairePage';

export default function App() {
  const location = useLocation();

  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"          element={<PageTransition><HomePage /></PageTransition>} />
            <Route path="/marche"    element={<PageTransition><MarchePage /></PageTransition>} />
            <Route path="/identite"  element={<PageTransition><IdentitePage /></PageTransition>} />
            <Route path="/doc"       element={<PageTransition><DocPage /></PageTransition>} />
            <Route path="/produits"  element={<PageTransition><ProduitsPage /></PageTransition>} />
            <Route path="/bilan"     element={<PageTransition><BilanPage /></PageTransition>} />
            <Route path="/glossaire" element={<PageTransition><GlossairePage /></PageTransition>} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
