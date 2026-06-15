import { motion } from 'motion/react';
import { Trophy, Award, Star, Rocket, Zap, Heart } from 'lucide-react';
import { ACHIEVEMENTS } from '../data';

export default function Achievements() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'trophy': return <Trophy className="text-[#FF7A90]" size={24} />;
      case 'award': return <Award className="text-[#5E96FF]" size={24} />;
      case 'star': return <Star className="text-[#FF7A90]" size={24} />;
      case 'rocket': return <Rocket className="text-[#5E96FF]" size={24} />;
      case 'zap': return <Zap className="text-[#FF7A90] animate-bounce" size={24} />;
      default: return <Heart className="text-[#FF7A90]" size={24} />;
    }
  };

  return (
    <section
      id="achievements"
      className="py-20 lg:py-28 relative bg-transparent transition-colors duration-300 font-sans"
    >
      <div className="absolute right-10 top-1/4 w-80 h-80 bg-[#FFB7C5]/5 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 font-sans">
          <span className="text-xs font-cute font-bold tracking-widest text-[#FF7A90] dark:text-[#5E96FF] uppercase bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full inline-block">
            Milestones Earned
          </span>
          <h2 className="text-3xl sm:text-4xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight mt-3">
            Achievements & Awards
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] mx-auto mt-4 rounded-full" />
          <p className="text-[#64748B] dark:text-[#D5C2C7] text-sm mt-3 max-w-sm mx-auto font-medium">
            Acknowledged for fast-adaptive teamwork, innovation in ideathons, and continuous development loops.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="achievements-grid">
          {ACHIEVEMENTS.map((ach, index) => (
            <motion.div
              key={ach.id}
              id={`achievement-card-${ach.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-6 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-sm hover:shadow-md hover:border-[#FF7A90]/30 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-default text-left font-sans"
            >
              <div className="space-y-4">
                {/* Milestone Icon */}
                <div className="flex items-center justify-between">
                  {getIcon(ach.iconType)}
                  <span className="text-[10px] font-bold font-mono text-[#64748B] dark:text-[#A68F94] tracking-wider bg-[#FF7A90]/10 dark:bg-[#1E1114] px-2.5 py-0.5 rounded-md border border-[#A2D2FF]/10">
                    RECOGNIZED
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-cute font-bold text-[#2C3E50] dark:text-[#F5ECEF] group-hover:text-[#FF7A90] transition-colors leading-snug">
                    {ach.title}
                  </h3>
                  <p className="text-[#2C3E50]/80 dark:text-[#D5C2C7] text-xs sm:text-sm leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>

              <div className="w-full border-t border-[#A2D2FF]/25 dark:border-[#4E353C]/30 mt-6 pt-4 text-[10px] font-mono tracking-wider text-[#64748B] dark:text-[#A68F94] font-bold flex justify-between items-center">
                <span>MILESTONE: {index + 1} / {ACHIEVEMENTS.length}</span>
                <span className="text-[#FF7A90] dark:text-[#5E96FF] flex items-center gap-1">⭐ EXCELLENCE</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
