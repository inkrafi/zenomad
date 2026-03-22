import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Earth } from 'lucide-react';
import { Compare } from './pages/Compare';
import { TaxGuide } from './pages/TaxGuide';
import { ExploreVisas } from './pages/ExploreVisas';
import { Converter } from './pages/Converter';

function App() {
  const location = useLocation();

  const navLink = (path: string, label: string) => {
    const isActive = location.pathname === path;
    return (
      <Link 
        to={path} 
        className={`transition-colors text-sm ${isActive ? 'text-white font-medium' : 'text-neutral-400 hover:text-white'}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-interface selection:bg-neutral-800 pb-20">
      {/* Elegant Header */}
      <header className="w-full border-b border-neutral-900 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Earth className="w-5 h-5 text-neutral-400" />
            <h1 className="text-lg font-medium tracking-tight text-white">Zenomad</h1>
          </Link>
          <nav className="flex items-center gap-6">
            {navLink('/', 'Compare')}
            {navLink('/tax-guide', 'Tax Guide')}
            {navLink('/visas', 'Visas')}
            {navLink('/converter', 'Converter')}
          </nav>
        </div>
      </header>

      <main id="main-content" className="max-w-5xl mx-auto px-6 pt-16">
        <Routes>
          <Route path="/" element={<Compare />} />
          <Route path="/tax-guide" element={<TaxGuide />} />
          <Route path="/visas" element={<ExploreVisas />} />
          <Route path="/converter" element={<Converter />} />
        </Routes>
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-12 mt-20 text-center text-sm text-neutral-500 border-t border-neutral-900">
        <p>&copy; {new Date().getFullYear()} Zentra Labs. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
