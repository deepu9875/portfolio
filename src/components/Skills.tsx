import { motion } from 'motion/react';
import { BrainCircuit, CodeXml, Database } from 'lucide-react';
import { SKILLS } from '../data';

export default function Skills() {
  // Let's group skills into 3 straightforward, logical columns
  const groups = [
    {
      title: "AI, Data & Languages",
      icon: <BrainCircuit className="text-[#FF7A90]" size={20} />,
      items: SKILLS.filter(s => s.category === 'programming' || s.category === 'ai_ds'),
      accent: "from-[#FF7A90] to-[#FF8E9C]"
    },
    {
      title: "Web Engineering",
      icon: <CodeXml className="text-[#5E96FF]" size={20} />,
      items: SKILLS.filter(s => s.category === 'web_dev'),
      accent: "from-[#5E96FF] to-[#7EA9FF]"
    },
    {
      title: "Foundations & Teamwork",
      icon: <Database className="text-[#FFB7C5]" size={20} />,
      items: SKILLS.filter(s => s.category === 'concepts' || s.category === 'soft_skills'),
      accent: "from-[#FF7A90] via-[#5E96FF] to-[#A2D2FF]"
    }
  ];

  return (
    <section
      id="skills"
      className="py-20 lg:py-28 relative bg-transparent transition-colors duration-300 font-sans"
    >
      <div className="absolute right-1/4 top-10 w-80 h-80 bg-[#FFB7C5]/5 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-cute font-bold tracking-widest text-[#FF7A90] dark:text-[#5E96FF] uppercase bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full inline-block">
            My Toolbox
          </span>
          <h2 className="text-3xl sm:text-4xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight mt-3">
            Core Skills & Strengths
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] mx-auto mt-4 rounded-full" />
          <p className="text-[#64748B] dark:text-[#D5C2C7] text-sm mt-3 max-w-md mx-auto font-medium">
            A simplified overview of my technical capabilities in artificial intelligence and web engineering, alongside communication and core computer science competencies.
          </p>
        </div>

        {/* Simplified Skills Grouping Grid - No redundant tabs, direct display */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="skills-deck">
          {groups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              id={`skills-group-column-${groupIndex}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="p-6 sm:p-8 rounded-[2.2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-sm flex flex-col justify-between group hover:border-[#FF7A90]/20 hover:shadow-md transition-all duration-300"
            >
              <div>
                {/* Group Header */}
                <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#A2D2FF]/20 dark:border-[#4E353C]/30">
                  <div className="p-2.5 rounded-xl bg-white/60 dark:bg-[#1E1114]/80 shadow-inner">
                    {group.icon}
                  </div>
                  <h3 className="text-lg font-cute font-bold text-[#2C3E50] dark:text-white">
                    {group.title}
                  </h3>
                </div>

                {/* Group Skills List - Clean elegant tags instead of arbitrary percentages */}
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill, skillIndex) => (
                    <motion.div
                      key={`${groupIndex}-${skill.name}-${skillIndex}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      className="px-3.5 py-1.5 text-xs font-cute font-semibold rounded-full bg-white/70 dark:bg-[#1E1114]/50 border border-[#A2D2FF]/20 dark:border-[#4E353C]/40 text-[#2C3E50] dark:text-[#F5ECEF] hover:border-[#FF7A90]/30 dark:hover:border-[#FF7A90]/30 transition-all duration-200 cursor-default shadow-sm hover:shadow-md"
                    >
                      {skill.name}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Group Footer hint */}
              <div className="text-[9px] font-mono tracking-widest text-[#64748B]/60 dark:text-[#A68F94]/50 font-bold uppercase mt-8 text-right">
                Group {groupIndex + 1} of {groups.length}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
