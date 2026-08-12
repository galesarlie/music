import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Contact from './components/Contact';
import { Music, Heart, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white antialiased selection:bg-[#1db954] selection:text-black">
      
      {/* Fixed Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <Features />
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-white/[0.06]">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
            
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <Music className="w-5 h-5 text-black" />
                </div>
                <span className="text-white font-bold text-xl tracking-tight">Sonic</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                The music app built for people who actually care about sound. No noise, just music.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Product</h4>
              <ul className="space-y-3">
                {['Features', 'Pricing', 'Download', 'Web Player'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Company</h4>
              <ul className="space-y-3">
                {['About', 'Careers', 'Press', 'Blog'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Legal</h4>
              <ul className="space-y-3">
                {['Privacy', 'Terms', 'Cookies', 'Licenses'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06]">
            <p className="text-gray-600 text-xs">
              © 2026 Sonic. Built with <Heart className="w-3 h-3 inline text-red-500 fill-red-500" /> for music lovers.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-gray-600 text-xs">English (US)</span>
              <span className="text-gray-600 text-xs">🇺🇸</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`
          fixed bottom-6 right-6 z-50 w-11 h-11 bg-[#1db954] text-black rounded-full 
          flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 
          transition-all duration-300
          ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}

export default App;