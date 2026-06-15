import { useState, useEffect } from 'react';
import { Linkedin, Github, Mail, ArrowRight, Download, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import avatarImg from '../assets/images/portfolio_avatar_1781504672886.jpg';

interface HeroProps {
  onNavigate: (id: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [taglineText, setTaglineText] = useState('');
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const taglines = [
    "AI Enthusiast",
    "Python Developer",
    "Machine Learning Learner",
    "Web Developer",
    "Problem Solver"
  ];

  /* Premium typing effect */
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentTagline = taglines[taglineIndex];

    if (!isDeleting) {
      // Typing
      timer = setTimeout(() => {
        setTaglineText(currentTagline.substring(0, taglineText.length + 1));
        if (taglineText === currentTagline) {
          // Pause at the end
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }, 80);
    } else {
      // Deleting
      timer = setTimeout(() => {
        setTaglineText(currentTagline.substring(0, taglineText.length - 1));
        if (taglineText === '') {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % taglines.length);
        }
      }, 40);
    }

    return () => clearTimeout(timer);
  }, [taglineText, taglineIndex, isDeleting]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden bg-transparent transition-colors duration-300"
    >
      {/* Soft Elegant Background Blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#FFB7C5]/10 dark:bg-[#FFB7C5]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#A2D2FF]/15 dark:bg-[#A2D2FF]/8 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-10 right-1/4 w-80 h-80 bg-[#FFC6FF]/10 dark:bg-[#FFC6FF]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side Content Column */}
          <motion.div
            id="hero-left-content"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left"
          >
            {/* Status Pill Indicator */}
            <div className="inline-flex items-center space-x-2 bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full w-fit">
              <span className="flex h-2 w-2 relative bg-transparent">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7A90] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF7A90]"></span>
              </span>
              <span className="text-xs font-bold text-[#FF7A90] dark:text-[#5E96FF] font-cute tracking-wider uppercase">
                Available for Summer Internships
              </span>
            </div>

            {/* Main Greeting */}
            <div className="space-y-4">
              <span className="text-[#FF7A90] dark:text-[#5E96FF] font-cute text-sm sm:text-base font-semibold tracking-wider block">
                Hello, I am
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cute font-bold tracking-tight text-[#2C3E50] dark:text-white leading-none">
                Siyyadri VVNSS <br className="hidden sm:inline" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF7A90] via-[#FFB7C5] to-[#5E96FF]">
                  Deepika Chandrika
                </span>
              </h1>
              <p className="text-xs sm:text-sm font-bold text-[#64748B] dark:text-[#D5C2C7] uppercase tracking-widest font-mono">
                ✦ Computer Science & Artificial Intelligence Student ✦
              </p>
            </div>

            {/* Dynamic Typing Subtitle */}
            <div className="h-10 flex items-center" id="typing-effect-wrapper">
              <span className="text-[#FF7A90] dark:text-[#5E96FF] font-cute text-xl sm:text-2xl font-semibold">
                ✨ {taglineText}
                <span className="animate-blink font-light text-[#FF7A90] dark:text-[#5E96FF] border-r-2 border-[#FF7A90] dark:border-[#5E96FF] ml-1" />
              </span>
            </div>

            {/* Profile Intro Paragraph */}
            <p className="text-[#2C3E50]/80 dark:text-[#D5C2C7] leading-relaxed max-w-xl text-base sm:text-lg font-medium">
              Passionate CS & AI student at Vignan&apos;s Institute dedicated to building intelligent solutions through Machine Learning, Computer Vision, and Web Development.
            </p>

            {/* CTA Actions (Soft Cute Pinterest style buttons) */}
            <div className="flex flex-wrap gap-4 items-center" id="hero-actions-container">
              <button
                id="hero-btn-projects"
                onClick={() => onNavigate('projects')}
                className="px-6 py-3.5 bg-[#FF7A90] hover:bg-[#FF5D77] text-white font-cute font-bold rounded-[1.5rem] flex items-center gap-2 shadow-lg shadow-[#FF7A90]/15 transition-transform hover:scale-105 duration-250 cursor-pointer"
              >
                <Eye size={16} />
                View Projects
              </button>

              <button
                id="hero-btn-resume"
                onClick={() => onNavigate('resume')}
                className="px-6 py-3.5 border border-[#5E96FF]/30 bg-[#E8F0FE]/70 dark:bg-[#2B1F23]/60 text-[#5E96FF] dark:text-[#A2D2FF] font-cute font-bold rounded-[1.5rem] backdrop-blur-sm transition-all hover:bg-[#5E96FF]/15 cursor-pointer flex items-center gap-2"
              >
                <Download size={14} className="inline" />
                Download Resume
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-4" id="hero-socials">
              <span className="text-xs font-cute font-bold uppercase tracking-widest text-[#64748B] dark:text-[#A68F94]">
                Connect:
              </span>
              <a
                href="https://linkedin.com/in/deepika-chandrika-siyyadri"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#2B1F23] border border-[#A2D2FF]/35 dark:border-[#4E353C]/40 text-[#64748B] dark:text-[#D5C2C7] hover:text-[#FF7A90] dark:hover:text-[#5E96FF] transition-all hover:scale-110 shadow-sm"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/Deepikachandrikas"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#2B1F23] border border-[#A2D2FF]/35 dark:border-[#4E353C]/40 text-[#64748B] dark:text-[#D5C2C7] hover:text-[#FF7A90] dark:hover:text-[#5E96FF] transition-all hover:scale-110 shadow-sm"
              >
                <Github size={18} />
              </a>
              <a
                href="mailto:siyyadrichandrikadeepika@gmail.com"
                className="p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#2B1F23] border border-[#A2D2FF]/35 dark:border-[#4E353C]/40 text-[#64748B] dark:text-[#D5C2C7] hover:text-[#FF7A90] dark:hover:text-[#5E96FF] transition-all hover:scale-110 shadow-sm"
                referrerPolicy="no-referrer"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right Side Visual Image Column */}
          <motion.div
            id="hero-right-media"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            {/* Profile Card Glassmorphism from Soft Cute Theme */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#FF7A90] to-[#5E96FF] rounded-full blur-2xl opacity-25"></div>
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full border-2 border-[#FF7A90]/30 p-2 relative z-10">
                <div className="w-full h-full rounded-full bg-[#FAF7F2] dark:bg-[#2B1F23] border border-[#A2D2FF]/25 dark:border-white/10 flex items-center justify-center overflow-hidden">
                  <img
                    src={PERSONAL_INFO.avatar || avatarImg}
                    alt="Siyyadri VVNSS Deepika Chandrika - Portrait"
                    className="w-full h-full object-cover select-none pointer-events-none transform transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-2 -right-2 bg-[#5E96FF] px-4 py-1.5 rounded-full text-[10px] font-black tracking-tighter uppercase border border-white/20 shadow-lg text-white">
                  Available for Hire ✨
                </div>
              </div>

              {/* Technical Indicator Badges Floating Around Column */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 -left-6 bg-[#FAF7F2] dark:bg-[#25181D] px-3.5 py-1.5 rounded-xl shadow-md border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 flex items-center space-x-2 pointer-events-none z-20"
              >
                <span className="text-xl">🤖</span>
                <div className="text-left">
                  <p className="text-[10px] text-[#64748B] dark:text-[#A68F94] font-cute font-medium leading-none">ALGORITHMS</p>
                  <p className="text-[12px] font-bold text-[#2C3E50] dark:text-white leading-none mt-1">PyTorch & ML</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-6 -right-4 bg-[#FAF7F2] dark:bg-[#25181D] px-3.5 py-1.5 rounded-xl shadow-md border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 flex items-center space-x-2 pointer-events-none z-20"
              >
                <span className="text-xl">💻</span>
                <div className="text-left">
                  <p className="text-[10px] text-[#64748B] dark:text-[#A68F94] font-cute font-medium leading-none">FRONTEND</p>
                  <p className="text-[12px] font-bold text-[#2C3E50] dark:text-white leading-none mt-1">React & Tailwind</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
