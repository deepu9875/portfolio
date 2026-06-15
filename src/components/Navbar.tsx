import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  activeSection: string;
}

const MENU_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isDarkMode, toggleDarkMode, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Background change threshold
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll progress tracking
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF7F2]/85 dark:bg-[#0B0F19]/85 backdrop-blur-md shadow-md border-b border-[#A2D2FF]/25 dark:border-[#4E353C]/30'
          : 'bg-transparent'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div
        id="scroll-progress-indicator"
        className="h-[3px] bg-gradient-to-r from-[#FF7A90] via-[#FFB7C5] to-[#5E96FF] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo / Brand (Soft Cute Theme) */}
          <div
            id="navbar-logo"
            onClick={() => handleScrollTo('home')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#FF7A90] to-[#5E96FF] rounded-xl flex items-center justify-center font-cute font-bold text-white shadow-lg shadow-[#FF7A90]/15 group-hover:scale-105 transition-all">
              SD
            </div>
            <span className="font-cute font-bold tracking-tight text-lg text-[#2C3E50] dark:text-[#E2E8F0] whitespace-nowrap">
              Deepika Chandrika
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav-menu" className="hidden lg:flex items-center space-x-1 text-sm font-medium">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleScrollTo(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs tracking-wider transition-all duration-200 relative cursor-pointer font-semibold ${
                  activeSection === item.id
                    ? 'text-[#FF7A90] dark:text-[#5E96FF]'
                    : 'text-[#2C3E50]/75 hover:text-[#2C3E50] dark:text-[#D5C2C7] dark:hover:text-[#F5ECEF] hover:bg-[#FF7A90]/10 dark:hover:bg-[#5E96FF]/10'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Widgets */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              id="theme-toggler"
              onClick={toggleDarkMode}
              className="p-2 rounded-xl bg-[#FF7A90]/10 hover:bg-[#FF7A90]/20 dark:bg-[#2B1F23] dark:hover:bg-[#3D2D32] text-[#FF7A90] dark:text-yellow-400 transition-all cursor-pointer shadow-sm"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Hire Me CTA (Soft Cute Theme) */}
            <button
              id="cta-hire-me"
              onClick={() => handleScrollTo('contact')}
              className="ml-4 px-5 py-2 bg-[#FF7A90] hover:bg-[#FF5D77] text-white rounded-full transition-all text-xs font-bold uppercase tracking-widest cursor-pointer shadow-md shadow-[#FF7A90]/10"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Menu & Theme Elements */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Theme selector */}
            <button
              id="theme-toggler-mobile"
              onClick={toggleDarkMode}
              className="p-2 rounded-xl bg-[#FF7A90]/10 hover:bg-[#FF7A90]/20 dark:bg-[#2B1F23] dark:hover:bg-[#3D2D32] text-[#FF7A90] dark:text-yellow-400 transition-all"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Hamburger Button */}
            <button
              id="mobile-menu-toggler"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-[#2C3E50] dark:text-[#E2E8F0] bg-[#FF7A90]/10 dark:bg-[#2B1F23] hover:bg-[#FF7A90]/20 dark:hover:bg-[#3D2D32] transition-all cursor-pointer"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#FAF7F2] dark:bg-[#0B0F19] border-b border-[#A2D2FF]/30 dark:border-[#4E353C]/30 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {MENU_ITEMS.map((item) => (
                <button
                  key={item.id}
                  id={`nav-mobile-${item.id}`}
                  onClick={() => handleScrollTo(item.id)}
                  className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#FF7A90]/10 text-[#FF7A90] dark:bg-[#5E96FF]/10 dark:text-[#5E96FF]'
                      : 'text-[#2C3E50] hover:bg-[#FF7A90]/10 dark:text-[#D5C2C7] dark:hover:bg-[#2B1F23]/55'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-[#A2D2FF]/35 dark:border-[#4E353C]/30 mt-3 px-2">
                <button
                  id="cta-hire-me-mobile"
                  onClick={() => handleScrollTo('contact')}
                  className="w-full py-3 rounded-full bg-[#FF7A90] hover:bg-[#FF5D77] text-white font-bold text-center text-xs tracking-wider uppercase shadow-md shadow-[#FF7A90]/10 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Hire Me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
