import { motion } from 'motion/react';
import { Award, ShieldCheck, ExternalLink, Calendar } from 'lucide-react';
import { CERTIFICATIONS } from '../data';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 lg:py-28 relative bg-transparent transition-colors duration-300 font-sans"
    >
      <div className="absolute left-1/3 bottom-10 w-80 h-80 bg-[#FFB7C5]/5 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-cute font-bold tracking-widest text-[#FF7A90] dark:text-[#5E96FF] uppercase bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full inline-block font-sans">
            Accredited Knowledge
          </span>
          <h2 className="text-3xl sm:text-4xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight mt-3">
            Certifications & Training
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] mx-auto mt-4 rounded-full" />
          <p className="text-[#64748B] dark:text-[#D5C2C7] text-sm mt-3 max-w-sm mx-auto font-medium">
            Professional micro-credentials and participation milestones completed alongside academic studies.
          </p>
        </div>

        {/* Certifications Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="certifications-grid">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              id={`cert-card-${cert.id}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`p-6 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/40 border backdrop-blur-md transition-all duration-300 flex flex-col justify-between group relative overflow-hidden cursor-default ${
                cert.featured
                  ? 'border-[#FF7A90]/50 dark:border-[#FF7A90]/50 shadow-md ring-1 ring-[#FF7A90]/10'
                  : 'border-[#A2D2FF]/30 dark:border-[#4E353C]/40 shadow-sm hover:border-[#FF7A90]/30'
              }`}
            >
              {/* Highlight ribbon for featured credentials */}
              {cert.featured && (
                <div className="absolute right-0 top-0 h-16 w-16 overflow-hidden">
                  <div className="absolute top-2.5 right-[-24px] rotate-45 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] text-white text-[8px] font-black font-mono py-1 px-8 text-center uppercase tracking-widest leading-none shadow-md">
                    PRO
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {/* Visual Header */}
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl shrink-0 border ${
                    cert.featured
                      ? 'bg-[#FF7A90]/10 dark:bg-[#201619] text-[#FF7A90] dark:text-[#5E96FF] border-[#A2D2FF]/20'
                      : 'bg-[#FAF7F2] dark:bg-[#1E1114] text-[#FF7A90] dark:text-[#A2D2FF] border-[#A2D2FF]/10'
                  }`}>
                    <Award size={20} />
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs text-[#64748B] dark:text-[#A68F94] font-mono font-bold">
                    <Calendar size={12} />
                    {cert.year || '2024'}
                  </span>
                </div>

                {/* Info details */}
                <div className="text-left space-y-1.5">
                  <h3 className="text-base sm:text-lg font-cute font-bold text-[#2C3E50] dark:text-white leading-snug group-hover:text-[#FF7A90] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#A68F94] font-semibold flex items-center gap-1">
                    <ShieldCheck size={14} className="text-[#5E96FF]" />
                    Issued by: {cert.organization}
                  </p>
                </div>
              </div>

              {/* Bottom Footer Details */}
              <div className="mt-6 pt-4 border-t border-[#A2D2FF]/25 dark:border-[#4E353C]/30 flex items-center justify-between text-xs font-semibold text-[#64748B] dark:text-[#A68F94]">
                <span className="font-mono tracking-wider font-bold text-[10px]">CREDENTIAL VERIFIED</span>
                
                <span className="text-[#FF7A90] dark:text-[#5E96FF] font-bold flex items-center gap-1 hover:underline cursor-pointer group-hover:translate-x-0.5 transition-transform font-sans">
                  Online Sync
                  <ExternalLink size={12} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
