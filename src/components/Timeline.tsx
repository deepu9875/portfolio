import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Calendar, Award, Star } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data';

export default function Timeline() {
  return (
    <section
      id="education"
      className="py-20 lg:py-28 relative bg-transparent transition-colors duration-300 font-sans"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/3 left-10 w-64 h-64 bg-[#FFB7C5]/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-10 w-64 h-64 bg-[#A2D2FF]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Two-Column Grid: Education on left, Experience on right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Education Column */}
          <div id="education-sub-panel" className="space-y-8">
            <div className="text-left space-y-2">
              <div className="inline-flex items-center space-x-2 bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full text-[#FF7A90] dark:text-[#5E96FF]">
                <GraduationCap size={16} />
                <span className="text-xs font-cute font-bold uppercase tracking-wider">Academic Path</span>
              </div>
              <h2 className="text-3xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight">
                Education
              </h2>
              <p className="text-[#64748B] dark:text-[#D5C2C7] text-sm leading-relaxed max-w-md font-medium">
                Continuous academic progress demonstrating excellence in computer science and artificial intelligence areas.
              </p>
            </div>

            {/* Vertical timeline line with items */}
            <div className="relative border-l-2 border-[#A2D2FF]/25 dark:border-[#4E353C]/30 ml-4 pb-2 space-y-8">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={`${edu.id}-${idx}`}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-8 group"
                >
                  {/* Timeline point indicator bullet */}
                  <span className="absolute -left-[9px] top-2.5 w-4 h-4 rounded-full border-2 border-[#FF7A90] bg-[#FAF7F2] dark:bg-[#0B0F19] ring-4 ring-[#FF7A90]/10 group-hover:bg-[#FF7A90] group-hover:scale-110 group-hover:ring-[#FF7A90]/25 transition-all duration-300" />

                  {/* Glass card */}
                  <div className="p-6 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-sm hover:shadow-md transition-all hover:border-[#FF7A90]/30">
                    
                    {/* Period Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF7A90]/10 dark:bg-[#1E1114] text-xs font-semibold text-[#FF7A90] dark:text-[#A2D2FF] font-mono mb-3 border border-[#A2D2FF]/20">
                      <Calendar size={12} />
                      {edu.period}
                    </div>

                    <h3 className="text-lg font-cute font-bold text-[#2C3E50] dark:text-white group-hover:text-[#FF7A90] dark:group-hover:text-[#5E96FF] transition-colors font-cute">
                      {edu.degree}
                    </h3>
                    
                    <p className="text-sm font-semibold text-[#FF7A90] dark:text-[#5E96FF] mt-0.5 leading-tight">
                      {edu.institution}
                    </p>

                    {edu.field && (
                      <p className="text-xs text-[#64748B] dark:text-[#D5C2C7] font-semibold mt-1.5">
                        Specialization: <span className="text-[#2C3E50] dark:text-slate-350">{edu.field}</span>
                      </p>
                    )}

                    {/* Numeric Score Indicator Badge */}
                    <div className="mt-4 flex items-center gap-2 bg-gradient-to-r from-[#FF7A90]/10 to-[#5E96FF]/10 border border-[#A2D2FF]/20 px-4 py-2 rounded-xl w-fit">
                      <Award size={14} className="text-[#FF7A90] dark:text-[#5E96FF]" />
                      <span className="text-xs font-bold text-[#2C3E50] dark:text-[#D5C2C7] font-mono">
                        {edu.scoreType}: <strong className="text-[#FF7A90] font-extrabold">{edu.score}</strong>
                      </span>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div id="experience" className="space-y-8">
            <div className="text-left space-y-2">
              <div className="inline-flex items-center space-x-2 bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full text-[#FF7A90] dark:text-[#5E96FF]">
                <Briefcase size={16} />
                <span className="text-xs font-cute font-bold uppercase tracking-wider">Professional Journey</span>
              </div>
              <h2 className="text-3xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight">
                Work Experience
              </h2>
              <p className="text-[#64748B] dark:text-[#D5C2C7] text-sm leading-relaxed max-w-md font-medium">
                Practical application of machine learning foundations and theoretical frameworks inside project environments.
              </p>
            </div>

            {/* Vertical timeline line with items */}
            <div className="relative border-l-2 border-[#A2D2FF]/25 dark:border-[#4E353C]/30 ml-4 pb-2 space-y-8">
              {EXPERIENCE.map((exp, idx) => (
                <motion.div
                  key={`${exp.id}-${idx}`}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-8 group"
                >
                  {/* Timeline point indicator bullet */}
                  <span className="absolute -left-[9px] top-2.5 w-4 h-4 rounded-full border-2 border-[#FF7A90] bg-[#FAF7F2] dark:bg-[#0B0F19] ring-4 ring-[#FF7A90]/10 group-hover:bg-[#FF7A90] group-hover:scale-110 group-hover:ring-[#FF7A90]/25 transition-all duration-300" />

                  {/* Glass card */}
                  <div className="p-6 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-sm hover:shadow-md transition-all hover:border-[#FF7A90]/30">
                    
                    {/* Period Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF7A90]/10 dark:bg-[#1E1114] text-xs font-semibold text-[#FF7A90] dark:text-[#A2D2FF] font-mono mb-3 border border-[#A2D2FF]/20">
                      <Calendar size={12} />
                      {exp.period}
                    </div>

                    <h3 className="text-lg font-cute font-bold text-[#2C3E50] dark:text-white group-hover:text-[#FF7A90] dark:group-hover:text-[#5E96FF] transition-colors">
                      {exp.role}
                    </h3>
                    
                    <p className="text-sm font-semibold text-[#FF7A90] dark:text-[#5E96FF] mt-0.5 leading-tight">
                      {exp.company}
                    </p>

                    {/* Detailed descriptive responsibilities lists */}
                    <ul className="mt-4 space-y-2.5 text-xs text-[#2C3E50]/90 dark:text-[#D5C2C7] leading-relaxed">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex gap-2 items-start text-left">
                          <Star size={12} className="text-[#FF7A90] dark:text-[#5E96FF] shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
