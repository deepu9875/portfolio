import { ArrowUp, Linkedin, Github, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleScrollTo = (id: string) => {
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
    <footer id="main-footer" className="bg-transparent border-t border-[#A2D2FF]/25 dark:border-[#4E353C]/30 duration-300 transition-colors py-12 relative z-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top block split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b border-[#A2D2FF]/25 dark:border-[#4E353C]/30">
          
          <div className="md:col-span-4 text-left">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-[#FF7A90] flex items-center justify-center text-white font-cute font-bold text-base shadow-sm">
                SD
              </div>
              <span className="font-cute font-bold text-lg text-[#2C3E50] dark:text-white">
                Deepika Chandrika
              </span>
            </div>
            
            <p className="text-xs text-[#64748B] dark:text-[#A68F94] font-mono font-bold uppercase mt-2.5 tracking-wider">
              Computer Science & AI Undergraduate
            </p>
          </div>

          {/* Quick Links Nav */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-wrap gap-4 items-center justify-start lg:justify-center text-xs font-semibold text-[#64748B] dark:text-[#A68F94]">
            <button id="footer-link-about" onClick={() => handleScrollTo('about')} className="hover:text-[#FF7A90] transition-colors cursor-pointer font-bold">About</button>
            <button id="footer-link-skills" onClick={() => handleScrollTo('skills')} className="hover:text-[#FF7A90] transition-colors cursor-pointer font-bold">Skills</button>
            <button id="footer-link-projects" onClick={() => handleScrollTo('projects')} className="hover:text-[#FF7A90] transition-colors cursor-pointer font-bold">Projects</button>
            <button id="footer-link-education" onClick={() => handleScrollTo('education')} className="hover:text-[#FF7A90] transition-colors cursor-pointer font-bold">Education</button>
            <button id="footer-link-certifications" onClick={() => handleScrollTo('certifications')} className="hover:text-[#FF7A90] transition-colors cursor-pointer font-bold">Certifications</button>
          </div>

          {/* Social icons */}
          <div className="md:col-span-12 lg:col-span-3 flex items-center justify-start lg:justify-end space-x-3">
            <a
              href="https://linkedin.com/in/deepika-chandrika-siyyadri"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white/40 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 text-[#2C3E50] dark:text-[#D5C2C7] hover:text-[#FF7A90] hover:bg-[#FF7A90]/10 hover:scale-105 duration-200 transition-all"
            >
              <Linkedin size={16} />
            </a>
            
            <a
              href="https://github.com/Deepikachandrikas"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white/40 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 text-[#2C3E50] dark:text-[#D5C2C7] hover:text-[#FF7A90] hover:bg-[#FF7A90]/10 hover:scale-105 duration-200 transition-all"
            >
              <Github size={16} />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 rounded-lg bg-white/40 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 text-[#2C3E50] dark:text-[#D5C2C7] hover:text-[#FF7A90] hover:bg-[#FF7A90]/10 hover:scale-105 duration-200 transition-all"
              referrerPolicy="no-referrer"
            >
              <Mail size={16} />
            </a>
          </div>

        </div>

        {/* Bottom split copyright & scroll to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4 font-sans">
          <div className="text-left font-sans">
            <p className="text-xs text-[#64748B] dark:text-[#A68F94] font-medium font-sans">
              Designed &amp; Developed by <strong className="text-[#2C3E50] dark:text-[#F5ECEF] font-cute font-bold">{PERSONAL_INFO.fullName}</strong>
            </p>
            <p className="text-[10px] text-[#64748B]/85 dark:text-[#A68F94]/85 font-mono mt-1">
              Copyright &copy; 2026. All rights reserved.
            </p>
          </div>

          {/* Scroll to Top Trigger button */}
          <button
            id="footer-scroll-to-top"
            onClick={scrollToTop}
            title="Scroll to Top"
            className="p-3 rounded-xl bg-[#FF7A90]/10 hover:bg-[#FF7A90] dark:bg-[#2B1F23]/40 dark:hover:bg-[#FF7A90] border border-[#A2D2FF]/35 dark:border-[#4E353C]/40 text-[#FF7A90] hover:text-white dark:text-[#5E96FF] dark:hover:text-white shadow-md active:scale-95 duration-200 transition-all cursor-pointer"
          >
            <ArrowUp size={16} className="animate-bounce" />
          </button>
        </div>

      </div>
    </footer>
  );
}
