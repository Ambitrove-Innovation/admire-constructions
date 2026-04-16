import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface NavProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Navbar = ({ activePage, setActivePage }: NavProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Support', id: 'support' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setActivePage('home')}
        >
          <div className="bg-accent p-2 rounded-lg">
            <Droplets className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-display font-bold text-primary tracking-tight">
            ADMIRE PLUMBING
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActivePage(link.id)}
              className={cn(
                'text-sm font-medium transition-colors hover:text-accent',
                activePage === link.id ? 'text-accent' : 'text-primary/70'
              )}
            >
              {link.name}
            </button>
          ))}
          <a
            href="tel:+27603744873"
            className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all flex items-center gap-2"
          >
            <Phone size={16} />
            060 374 4873
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActivePage(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    'text-lg font-medium text-left py-2',
                    activePage === link.id ? 'text-accent' : 'text-primary'
                  )}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:+27603744873"
                  className="bg-primary text-white w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  Call Now
                </a>
                <a
                  href="https://wa.me/27603744873?text=Hi%20Admire%20Plumbing%2C%20I%20need%20help%20with%20a%20plumbing%20issue."
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] text-white w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-primary text-white pt-20 pb-10">
    <div className="container-custom grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <Droplets className="text-accent w-8 h-8" />
          <span className="text-2xl font-display font-bold">ADMIRE PLUMBING</span>
        </div>
        <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
          Professional plumbing services in Johannesburg. Available 24/7 for all your emergency and maintenance needs. Reliable, fast, and affordable.
        </p>
      </div>
      <div>
        <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-4 text-gray-400">
          <li><button className="hover:text-white transition-colors">Home</button></li>
          <li><button className="hover:text-white transition-colors">Services</button></li>
          <li><button className="hover:text-white transition-colors">Gallery</button></li>
          <li><button className="hover:text-white transition-colors">Contact</button></li>
        </ul>
      </div>
      <div>
        <h4 className="font-display font-bold text-lg mb-6">Contact Info</h4>
        <ul className="space-y-4 text-gray-400">
          <li className="flex items-start gap-3">
            <Phone size={18} className="text-accent mt-1 shrink-0" />
            <span>060 374 4873</span>
          </li>
          <li className="flex items-start gap-3">
            <MessageCircle size={18} className="text-accent mt-1 shrink-0" />
            <span>WhatsApp Available</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="mt-1 shrink-0">📍</div>
            <span>40 Berea Rd, Johannesburg</span>
          </li>
        </ul>
      </div>
    </div>
    <div className="container-custom mt-20 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
      <p>© {new Date().getFullYear()} Admire Plumbing. All rights reserved.</p>
    </div>
  </footer>
);

export const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/27603744873?text=Hi%20Admire%20Plumbing%2C%20I%20need%20help%20with%20a%20plumbing%20issue."
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
    aria-label="WhatsApp Us"
  >
    <div className="absolute right-full mr-4 bg-white text-primary px-4 py-2 rounded-xl shadow-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
      Need Help? WhatsApp Us
    </div>
    <MessageCircle size={32} fill="white" className="text-[#25D366]" />
  </a>
);

// MobileStickyCTA is now deprecated in favor of the floating widget
export const MobileStickyCTA = () => null;
