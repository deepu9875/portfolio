import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ParticleBg from './components/ParticleBg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  /* 1. Theme Configuration Toggler Hook */
  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio_theme');
    const isDark = savedTheme ? savedTheme === 'dark' : false; // Light mode by default as requested
    setIsDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const newVal = !prev;
      localStorage.setItem('portfolio_theme', newVal ? 'dark' : 'light');
      if (newVal) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return newVal;
    });
  };

  /* 2. Cursor glow tracking */
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  /* 3. Cinematic Loading Splash Handler */
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  /* 4. Active Anchor Section Identification via Scroll Intersection */
  useEffect(() => {
    const sections = [
      'home',
      'about',
      'education',
      'skills',
      'projects',
      'experience',
      'certifications',
      'achievements',
      'resume',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200; // Offset for navbar

      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div id="portfolio-app-root" className="min-h-screen relative antialiased transition-colors duration-300 bg-[#FAF7F2] text-[#2C3E50] dark:bg-[#0B0F19] dark:text-[#E2E8F0] overflow-x-hidden selection:bg-[#A2D2FF]/40 selection:text-[#2C3E50]">
      
      {/* Decorative Background Elements from Soft Pinterest Aesthetic */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#FFB7C5]/15 dark:bg-[#FFB7C5]/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-[#A2D2FF]/20 dark:bg-[#A2D2FF]/10 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-[#FFC6FF]/15 dark:bg-[#FFC6FF]/10 rounded-full blur-[80px] pointer-events-none z-0" />

      {/* 5. Custom cursor glow effect follow mouse */}
      <div
        id="cursor-ambient-glow"
        className="pointer-events-none fixed z-30 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#FFB7C5]/15 via-[#A2D2FF]/15 to-[#FFC6FF]/15 blur-[80px] transition-transform duration-75 mix-blend-screen"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      {/* Cinematic Splash Loading Page screen */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            id="loading-splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF7F2] text-[#2C3E50] dark:bg-[#0B0F19]"
          >
            {/* Spinning background cute soft rings */}
            <div className="absolute w-52 h-52 border border-[#A2D2FF]/40 rounded-full animate-spin-slow" />
            <div className="absolute w-40 h-40 border-2 border-dashed border-[#FFB7C5]/50 rounded-full animate-spin" />

            <div className="relative text-center space-y-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-tr from-[#FF7A90] to-[#5E96FF] flex items-center justify-center mx-auto shadow-lg shadow-[#FF7A90]/20"
              >
                <span className="font-cute font-bold text-2xl tracking-tight text-white">SD</span>
              </motion.div>
              
              <div className="space-y-1">
                <h2 className="text-xl font-cute font-bold tracking-tight text-[#2C3E50] dark:text-[#E2E8F0] bg-clip-text">
                  Deepika Chandrika
                </h2>
                <p className="text-[11px] font-sans tracking-widest text-[#FF7A90] font-semibold uppercase animate-pulse">
                  Sprinkling magic & creativity...
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Layout Sections */}
      {!loading && (
        <>
          {/* Neural networking high-perf canvas particles in body background */}
          <ParticleBg isDarkMode={isDarkMode} />

          {/* Floating glassmorphic header navbar */}
          <Navbar
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
            activeSection={activeSection}
          />

          {/* Scrolling sections panels */}
          <main className="relative z-10">
            <Hero onNavigate={handleNavigate} />
            <About />
            <Timeline />
            <Skills />
            <Projects />
            <Certifications />
            <Achievements />
            <Resume />
            <Contact />
          </main>

          {/* Clean metadata footer */}
          <Footer />
        </>
      )}
    </div>
  );
}
