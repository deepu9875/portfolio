import { motion } from 'motion/react';
import { User, Globe, MessageSquare, Heart, Sparkles, BookOpen, Music, Play } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  const stats = [
    { label: "B.Tech CSE (AI)", val: "Current", desc: "Undergraduate", icon: "🎓" },
    { label: "Projects Completed", val: "6+", desc: "3 AI & 3 Live Deployed", icon: "🚀" },
    { label: "Live Deployed Websites", val: "3", desc: "Verifiable Demos", icon: "🌐" },
    { label: "AI Internship", val: "1", desc: "Data Valley", icon: "💼" },
    { label: "Certifications", val: "5+", desc: "Specialized Accreditations", icon: "📜" },
    { label: "Hackathons Completed", val: "2+", desc: "WOW Hack & Ideathon", icon: "🏆" }
  ];

  const getInterestIcon = (interest: string) => {
    switch (interest.toLowerCase()) {
      case 'reading': return <BookOpen className="text-emerald-500 w-4 h-4" />;
      case 'dancing': return <Sparkles className="text-pink-500 w-4 h-4" />;
      case 'music': return <Music className="text-cyan-500 w-4 h-4" />;
      default: return <Heart className="text-indigo-500 w-4 h-4" />;
    }
  };

  return (
    <section
      id="about"
      className="py-20 lg:py-28 relative bg-transparent transition-colors duration-300"
    >
      {/* Decorative details in background */}
      <div className="absolute right-0 top-1/4 w-32 h-64 bg-[#FFB7C5]/10 dark:bg-[#2B1F23]/20 rounded-l-full blur-2xl" />
      <div className="absolute left-0 bottom-1/4 w-32 h-64 bg-[#A2D2FF]/10 dark:bg-[#A2D2FF]/20 rounded-r-full blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-cute font-bold tracking-widest text-[#FF7A90] dark:text-[#5E96FF] uppercase bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full inline-block">
            About Deepika
          </span>
          <h2 className="text-3xl sm:text-4xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight mt-3">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Bio and Personal Details */}
          <div id="about-bio-panel" className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-cute font-bold text-[#2C3E50] dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="text-[#FF7A90] animate-pulse" size={20} />
              AI & Full-Stack Enthusiast
            </h3>
            
            <p className="text-[#2C3E50]/80 dark:text-[#D5C2C7] leading-relaxed text-base sm:text-lg font-medium">
              {PERSONAL_INFO.aboutText}
            </p>

            {/* Micro details grid card */}
            <div className="p-6 rounded-[1.5rem] bg-white/40 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/35 dark:border-[#4E353C]/40 backdrop-blur-md grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-[#FF7A90]/10 dark:bg-[#2B1F23] text-[#FF7A90] dark:text-[#5E96FF]">
                  <User size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] dark:text-[#A2D2FF] uppercase tracking-wider font-mono">Full Name</p>
                  <p className="text-sm font-semibold text-[#2C3E50] dark:text-[#F5ECEF]">{PERSONAL_INFO.fullName}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-[#FF7A90]/10 dark:bg-[#2B1F23] text-[#FF7A90] dark:text-[#5E96FF]">
                  <Globe size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] dark:text-[#A2D2FF] uppercase tracking-wider font-mono">Nationality</p>
                  <p className="text-sm font-semibold text-[#2C3E50] dark:text-[#F5ECEF]">{PERSONAL_INFO.nationality}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-[#FF7A90]/10 dark:bg-[#2B1F23] text-[#FF7A90] dark:text-[#5E96FF]">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] dark:text-[#A2D2FF] uppercase tracking-wider font-mono">Languages</p>
                  <p className="text-sm font-semibold text-[#2C3E50] dark:text-[#F5ECEF] leading-tight">
                    {PERSONAL_INFO.languages.join(', ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-[#FF7A90]/10 dark:bg-[#2B1F23] text-[#FF7A90] dark:text-[#5E96FF]">
                  <Heart size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] dark:text-[#A2D2FF] uppercase tracking-wider font-mono">Interests</p>
                  <div className="flex flex-wrap gap-1.5 mt-0.5">
                    {PERSONAL_INFO.interests.map((interest, idx) => (
                      <span
                        key={`${interest}-${idx}`}
                        className="inline-flex items-center gap-1 text-[11px] bg-white/70 dark:bg-[#1E1114] px-2.5 py-0.5 rounded-full border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 font-semibold text-[#2C3E50]/90 dark:text-[#F5ECEF]"
                      >
                        {getInterestIcon(interest)}
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bento Grid Stats Display */}
          <div id="about-stats-grid" className="lg:col-span-6 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={`${stat.label}-${idx}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-[2rem] bg-white/40 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-sm hover:shadow-md dark:hover:border-[#5E96FF]/40 hover:-translate-y-1 transition-all flex flex-col justify-between group cursor-default"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl opacity-90 group-hover:scale-120 transition-transform duration-350">{stat.icon}</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-[#64748B] dark:text-[#A68F94]">
                    STAT {idx + 1}
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-2xl sm:text-3xl font-cute font-bold bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] bg-clip-text text-transparent tracking-tight">
                    {stat.val}
                  </p>
                  <p className="text-sm font-bold text-[#2C3E50] dark:text-[#F5ECEF] mt-1 leading-snug">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#A68F94] mt-0.5 leading-normal">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
