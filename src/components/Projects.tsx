import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, FolderOpen, CircuitBoard, Globe, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data';

export default function Projects() {
  const [activeTab, setActiveTab ] = useState<'all' | 'ai' | 'web'>('all');

  const filteredProjects = activeTab === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeTab);

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 relative bg-transparent transition-colors duration-300 font-sans"
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#FFB7C5]/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#A2D2FF]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-cute font-bold tracking-widest text-[#FF7A90] dark:text-[#5E96FF] uppercase bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full inline-block">
            Featured Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight mt-3">
            Projects Portfolio
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] mx-auto mt-4 rounded-full" />
          <p className="text-[#64748B] dark:text-[#D5C2C7] text-sm sm:text-base leading-relaxed mt-4 max-w-2xl mx-auto font-medium">
            A showcasing blend of experimental Artificial Intelligence structures and practical, cute, fully deployed web applications.
          </p>
        </div>

        {/* Dynamic Project Statistics Counters Banner */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12" id="projects-dashboard-counters">
          <div className="p-5 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/45 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 shadow-sm flex items-center space-x-4 backdrop-blur-md">
            <div className="p-3 rounded-2xl bg-[#FF7A90]/10 dark:bg-[#1E1114] text-[#FF7A90] dark:text-[#5E96FF] shrink-0 border border-[#A2D2FF]/25">
              <CircuitBoard size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#64748B] dark:text-[#A68F94] uppercase font-mono tracking-wider">AI & ML Dev</p>
              <h3 className="text-xl font-cute font-bold text-[#2C3E50] dark:text-white">3 Core Projects</h3>
            </div>
          </div>

          <div className="p-5 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/45 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 shadow-sm flex items-center space-x-4 backdrop-blur-md">
            <div className="p-3 rounded-2xl bg-[#5E96FF]/10 dark:bg-[#1E1114] text-[#5E96FF] dark:text-[#A2D2FF] shrink-0 border border-[#A2D2FF]/25">
              <Globe size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#64748B] dark:text-[#A68F94] uppercase font-mono tracking-wider">Live Websites</p>
              <h3 className="text-xl font-cute font-bold text-[#2C3E50] dark:text-white">3 Live Deployed</h3>
            </div>
          </div>

          <div className="p-5 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/45 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 shadow-sm flex items-center space-x-4 backdrop-blur-md">
            <div className="p-3 rounded-2xl bg-[#FF7A90]/10 dark:bg-[#1E1114] text-[#FF7A90] dark:text-[#5E96FF] shrink-0 border border-[#A2D2FF]/25">
              <Sparkles size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#64748B] dark:text-[#A68F94] uppercase font-mono tracking-wider">Combined Total</p>
              <h3 className="text-xl font-cute font-bold text-[#2C3E50] dark:text-white">6+ Completed</h3>
            </div>
          </div>
        </div>

        {/* Filtering Tabs Buttons */}
        <div className="flex justify-center items-center gap-2 mb-12" id="projects-tab-panel">
          <button
            id="proj-tab-all"
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#FF7A90] text-white shadow-md shadow-[#FF7A90]/15'
                : 'bg-[#FAF7F2] dark:bg-[#2B1F23] text-[#2C3E50] dark:text-[#D5C2C7] hover:bg-[#FF7A90]/10 hover:text-[#FF7A90] border border-[#A2D2FF]/20 dark:border-[#4E353C]/30'
            }`}
          >
            All Projects
          </button>
          
          <button
            id="proj-tab-ai"
            onClick={() => setActiveTab('ai')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'ai'
                ? 'bg-[#FF7A90] text-white shadow-md shadow-[#FF7A90]/15'
                : 'bg-[#FAF7F2] dark:bg-[#2B1F23] text-[#2C3E50] dark:text-[#D5C2C7] hover:bg-[#FF7A90]/10 hover:text-[#FF7A90] border border-[#A2D2FF]/20 dark:border-[#4E353C]/30'
            }`}
          >
            <CircuitBoard size={14} />
            AI & Academic
          </button>

          <button
            id="proj-tab-web"
            onClick={() => setActiveTab('web')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'web'
                ? 'bg-[#FF7A90] text-white shadow-md shadow-[#FF7A90]/15'
                : 'bg-[#FAF7F2] dark:bg-[#2B1F23] text-[#2C3E50] dark:text-[#D5C2C7] hover:bg-[#FF7A90]/10 hover:text-[#FF7A90] border border-[#A2D2FF]/20 dark:border-[#4E353C]/30'
            }`}
          >
            <Globe size={14} />
            Live Web Projects
          </button>
        </div>

        {/* High-Fidelity Project Deck */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="projects-grid-deck">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.article
                key={`${proj.id}-${idx}`}
                id={`project-card-${proj.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md overflow-hidden shadow-sm hover:shadow-xl hover:border-[#FF7A90]/30 transition-all cursor-pointer"
              >
                {/* Visual Header Image Container */}
                <div className="relative h-48 w-full overflow-hidden bg-[#FAF7F2] dark:bg-[#0B0F19]">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/90 via-transparent to-transparent z-10" />
                  
                  {proj.image && (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {/* Top Category Badge Overlay */}
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 text-[10px] font-bold font-mono tracking-wider uppercase rounded-full bg-[#FF7A90]/95 text-white backdrop-blur-sm border border-white/20 shadow-sm">
                    {proj.category === 'ai' ? '🧠 AI & ML' : '🌐 Deployed Web'}
                  </span>
                </div>

                {/* Body Details Context */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    {/* Category Label */}
                    <p className="text-[10px] font-bold font-mono text-[#FF7A90] dark:text-[#5E96FF] uppercase tracking-widest leading-none">
                      {proj.categoryLabel}
                    </p>

                    <h3 className="text-xl font-cute font-bold text-[#2C3E50] dark:text-white leading-tight group-hover:text-[#FF7A90] transition-colors leading-snug">
                      {proj.title}
                    </h3>

                    <p className="text-[#2C3E50]/80 dark:text-[#D5C2C7] text-xs sm:text-sm leading-relaxed">
                      {proj.description}
                    </p>

                    {/* Features Lists */}
                    <div className="space-y-1.5 pt-2">
                      <p className="text-[10px] font-bold text-[#64748B] dark:text-[#A68F94] uppercase tracking-widest font-mono">Key Features</p>
                      <ul className="grid grid-cols-1 gap-1">
                        {proj.features.map((feat, fIdx) => (
                          <li key={`${feat}-${fIdx}`} className="flex items-center space-x-1.5 text-xs text-[#2C3E50]/90 dark:text-[#D5C2C7] text-left">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A90] justify-center flex-shrink-0" />
                            <span className="truncate">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tech stack badges */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.map((tech, tIdx) => (
                        <span
                          key={`${tech}-${tIdx}`}
                          className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-[#FF7A90]/10 dark:bg-[#1E1114] text-[#FF7A90] dark:text-[#A2D2FF] border border-[#A2D2FF]/20 dark:border-[#4E353C]/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="w-full border-t border-[#A2D2FF]/25 dark:border-[#4E353C]/30 pt-4 flex items-center justify-between" id="project-links">
                      {/* Live Demo button OR Github Button */}
                      {proj.liveDemo ? (
                        <a
                          href={proj.liveDemo}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-xl bg-[#FF7A90] hover:bg-[#FF5D77] text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md shadow-[#FF7A90]/15 transition-colors"
                        >
                          <ExternalLink size={12} />
                          Live Demo
                        </a>
                      ) : (
                        <span className="text-[11px] text-[#64748B] dark:text-[#A68F94] font-mono tracking-tight flex items-center gap-1">
                          <FolderOpen size={12} />
                          Academic Proof
                        </span>
                      )}

                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#FF7A90]/10 dark:bg-[#1E1114] dark:hover:bg-[#2B1F23] text-[#2C3E50] dark:text-[#D5C2C7] border border-[#A2D2FF]/20 dark:border-[#4E353C]/30 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Github size={12} />
                          Code Repo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
