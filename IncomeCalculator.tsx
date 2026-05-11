import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#management' },
    { name: 'ROI Calculator', href: '#calculator' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-royal-green/95 backdrop-blur-md shadow-xl py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 scale-90 md:scale-100">
          <Logo light={true} />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${isScrolled ? 'text-white/80 hover:text-gold' : 'text-white/80 hover:text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-gold text-royal-green px-8 py-2.5 rounded-sm text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-gold-light transition-all shadow-lg shadow-black/20">
            Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="text-white" />
          ) : (
            <Menu className="text-white" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-0 left-0 right-0 h-screen bg-royal-green py-20 px-10 md:hidden flex flex-col gap-8 text-center"
        >
          <X className="absolute top-6 right-6 text-white" onClick={() => setIsMobileMenuOpen(false)} />
          <Logo light={true} />
          <div className="flex flex-col gap-6 mt-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif text-white hover:text-gold tracking-widest"
              >
                {link.name}
              </a>
            ))}
          </div>
          <button className="bg-gold text-royal-green px-6 py-4 rounded-sm text-sm font-bold tracking-[0.2em] uppercase mt-10">
            Get Free Consultation
          </button>
        </motion.div>
      )}
    </nav>
  );
}
