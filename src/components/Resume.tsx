import { useState } from 'react';
import { Download, Mail, Phone, MapPin, Printer, Copy, Check, FileText, Sparkles, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EDUCATION, EXPERIENCE, CERTIFICATIONS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

type LayoutTemplate = 'classic' | 'tech' | 'creative';

export default function Resume() {
  const [layoutTemplate, setLayoutTemplate] = useState<LayoutTemplate>('creative');
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  const handlePrint = () => {
    // Show instruction tips first to ensure user knows how to select 'Save as PDF'
    setShowInstructions(true);
    setTimeout(() => {
      window.print();
    }, 1500);
  };

  const handleCopyText = () => {
    // Generate a beautiful, structured text-based resume formulation for plain-text copy
    const textResume = `
==================================================
${PERSONAL_INFO.fullName.toUpperCase()}
${PERSONAL_INFO.title}
==================================================

CONTACT INFO:
- Email: ${PERSONAL_INFO.email}
- Phone: ${PERSONAL_INFO.phone}
- Location: ${PERSONAL_INFO.location}
- LinkedIn: ${PERSONAL_INFO.socials.linkedin}
- GitHub: ${PERSONAL_INFO.socials.github}

--------------------------------------------------
CAREER OBJECTIVE:
${PERSONAL_INFO.aboutText}

--------------------------------------------------
WORK EXPERIENCE:
${EXPERIENCE.map(exp => `
* ${exp.role} - ${exp.company}
  Period: ${exp.period}
  Key Contributions:
  ${exp.responsibilities.map(resp => `  - ${resp}`).join('\n')}
`).join('\n')}

--------------------------------------------------
PROJECTS DEMONSTRATED:
${PROJECTS.map(proj => `
* ${proj.title}
  Category: ${proj.categoryLabel}
  Description: ${proj.description}
  Tech Stack: ${proj.techStack.join(', ')}
  Features:
  ${proj.features.map(feat => `  - ${feat}`).join('\n')}
`).join('\n')}

--------------------------------------------------
EDUCATION BACKGROUND:
${EDUCATION.map(edu => `
* ${edu.degree} inside ${edu.field || 'Global Studies'}
  Institution: ${edu.institution}
  Period: ${edu.period}
  Score: ${edu.scoreType} (${edu.score})
`).join('\n')}

--------------------------------------------------
TECHNICAL TOOLBOX SUMMARY:
- Programming: Python, C Language
- Computer Vision & AI: Machine Learning, OpenCV, Data Analysis, NumPy, Pandas, Scikit-Learn
- Web Engineering: HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS
- Foundations: Data Structures & Algorithms, OOPs, Solution Architectures

--------------------------------------------------
ACCREDITATIONS & CERTIFICATIONS:
${CERTIFICATIONS.map(cert => `* ${cert.title} (${cert.organization}, ${cert.year})`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(textResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadHTML = () => {
    // Generate a standalone, styling-embedded single HTML page for offline review
    const standaloneHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resume - ${PERSONAL_INFO.fullName}</title>
  <style>
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.5;
      color: #2D3748;
      max-width: 800px;
      margin: 40px auto;
      padding: 0 20px;
      background-color: #FAF7F2;
    }
    .card {
      background: white;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
    h1 { margin: 0 0 5px 0; color: #1A202C; font-size: 28px; }
    .subtitle { margin: 0 0 15px 0; color: #FF7A90; font-weight: bold; text-transform: uppercase; font-size: 14px; letter-spacing: 1px; }
    .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-bottom: 30px; font-size: 13px; color: #718096; border-bottom: 2px solid #FAF7F2; padding-bottom: 20px; }
    h2 { font-size: 16px; text-transform: uppercase; color: #1A202C; border-bottom: 2px solid #FF7A90; padding-bottom: 4px; margin-top: 30px; margin-bottom: 15px; }
    .item { margin-bottom: 20px; }
    .item-header { display: flex; justify-content: space-between; font-weight: bold; font-size: 14px; color: #2D3748; }
    .date { color: #718096; font-size: 12px; font-weight: normal; }
    .meta { color: #4A5568; font-style: italic; font-size: 12px; margin-bottom: 6px; }
    ul { margin: 5px 0; padding-left: 20px; }
    li { font-size: 13px; margin-bottom: 3px; color: #4A5568; }
    .tag { display: inline-block; background-color: #FF7A90; color: white; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: bold; margin-right: 5px; margin-top: 5px; }
    @media print {
      body { background-color: white !important; margin: 0; padding: 0; }
      .card { border: none; box-shadow: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="card">
    <div style="display: flex; gap: 20px; align-items: center; margin-bottom: 20px;">
      ${PERSONAL_INFO.avatar ? `<img src="${PERSONAL_INFO.avatar}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover;" alt="${PERSONAL_INFO.fullName}">` : ''}
      <div>
        <h1 style="margin: 0;">${PERSONAL_INFO.fullName}</h1>
        <div class="subtitle" style="margin: 5px 0 0 0;">${PERSONAL_INFO.title}</div>
      </div>
    </div>
    
    <div class="contact-grid">
      <div>📍 ${PERSONAL_INFO.location}</div>
      <div>📧 ${PERSONAL_INFO.email}</div>
      <div>📞 ${PERSONAL_INFO.phone}</div>
      <div>🔗 <a href="${PERSONAL_INFO.socials.linkedin}" style="color: #2D3748;">LinkedIn</a> | <a href="${PERSONAL_INFO.socials.github}" style="color: #2D3748;">GitHub</a></div>
    </div>

    <h2>Career Objective</h2>
    <p style="font-size: 13px; color: #4A5568; margin: 0;">${PERSONAL_INFO.aboutText}</p>

    <h2>Work Experience</h2>
    ${EXPERIENCE.map(exp => `
      <div class="item">
        <div class="item-header">
          <span>${exp.role} — ${exp.company}</span>
          <span class="date">${exp.period}</span>
        </div>
        <ul>
          ${exp.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
        </ul>
      </div>
    `).join('')}

    <h2>Key Academic & Live Projects</h2>
    ${PROJECTS.map(proj => `
      <div class="item">
        <div class="item-header">
          <span>${proj.title}</span>
          <span class="date" style="color: #FF7A90;">${proj.categoryLabel}</span>
        </div>
        <p style="font-size: 13px; color: #4A5568; margin: 4px 0;">${proj.description}</p>
        <div>
          ${proj.techStack.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
    `).join('')}

    <h2>Education</h2>
    ${EDUCATION.map(edu => `
      <div class="item">
        <div class="item-header">
          <span>${edu.degree} inside ${edu.field || 'General Studies'}</span>
          <span class="date">${edu.period}</span>
        </div>
        <div class="meta">${edu.institution} — SCORE: ${edu.scoreType} (${edu.score})</div>
      </div>
    `).join('')}

    <h2>Accreditations & Certifications</h2>
    <ul>
      ${CERTIFICATIONS.map(cert => `<li>${cert.title} — ${cert.organization} (${cert.year})</li>`).join('')}
    </ul>
  </div>
</body>
</html>
    `.trim();

    const blob = new Blob([standaloneHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${PERSONAL_INFO.fullName.replace(/\s+/g, '_')}_Resume.html`;
    link.click();
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  const getTemplateFontClass = () => {
    switch (layoutTemplate) {
      case 'classic': return 'font-serif text-slate-900';
      case 'tech': return 'font-mono text-zinc-900';
      case 'creative':
      default:
        return 'font-sans text-[#2C3E50]';
    }
  };

  return (
    <section
      id="resume"
      className="py-20 lg:py-28 relative bg-transparent transition-colors duration-300 print:bg-white font-sans"
    >
      <div className="absolute right-1/4 bottom-10 w-80 h-80 bg-[#FFB7C5]/5 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full animate-fade-in print:p-0 print:max-w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 print:hidden font-sans">
          <span className="text-xs font-cute font-bold tracking-widest text-[#FF7A90] dark:text-[#5E96FF] uppercase bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full inline-block">
            Curriculum Vitae
          </span>
          <h2 className="text-3xl sm:text-4xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight mt-3">
            Resume Preview & Imprinter
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] mx-auto mt-4 rounded-full" />
          <p className="text-[#64748B] dark:text-[#D5C2C7] text-sm mt-3 max-w-sm mx-auto font-medium">
            Inspect a custom pre-visualized structured resume representation. Toggle layout directions, copy, or print directly using the core handles.
          </p>
        </div>

        {/* Template Style Chooser + Action Handles */}
        <div className="flex flex-col space-y-6 mb-10 print:hidden" id="resume-control-dashboard">
          
          {/* Template Toggle selectors */}
          <div className="flex flex-wrap justify-center items-center gap-2">
            <span className="text-xs font-bold text-[#64748B] dark:text-[#A68F94] uppercase tracking-wider mr-2">
              Preview Template:
            </span>
            <button
              id="resume-tpl-creative"
              onClick={() => setLayoutTemplate('creative')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                layoutTemplate === 'creative'
                  ? 'bg-[#FF7A90] text-white border-[#FF7A90] shadow-sm'
                  : 'bg-white dark:bg-[#2B1F23]/40 border-[#A2D2FF]/30 dark:border-[#4E353C]/40 text-[#2C3E50] dark:text-[#D5C2C7] hover:bg-[#FF7A90]/10'
              }`}
            >
              ✨ Soft Creative
            </button>
            <button
              id="resume-tpl-classic"
              onClick={() => setLayoutTemplate('classic')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                layoutTemplate === 'classic'
                  ? 'bg-[#5E96FF] text-white border-[#5E96FF] shadow-sm'
                  : 'bg-white dark:bg-[#2B1F23]/40 border-[#A2D2FF]/30 dark:border-[#4E353C]/40 text-[#2C3E50] dark:text-[#D5C2C7] hover:bg-[#5E96FF]/10'
              }`}
            >
              ✒️ Elegant Serif
            </button>
            <button
              id="resume-tpl-tech"
              onClick={() => setLayoutTemplate('tech')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                layoutTemplate === 'tech'
                  ? 'bg-[#2C3E50] dark:bg-slate-700 text-white border-[#2C3E50] dark:border-slate-700 shadow-sm'
                  : 'bg-white dark:bg-[#2B1F23]/40 border-[#A2D2FF]/30 dark:border-[#4E353C]/40 text-[#2C3E50] dark:text-[#D5C2C7] hover:bg-[#2C3E50]/15'
              }`}
            >
              💻 Modern Monospace
            </button>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap justify-center items-center gap-3">
            <button
              id="resume-btn-print"
              onClick={handlePrint}
              className="px-5 py-3 rounded-2xl bg-[#FF7A90] hover:bg-[#FF5D77] text-white font-bold text-sm tracking-wide shadow-md shadow-[#FF7A90]/15 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <Printer size={15} />
              Save or Download PDF
            </button>

            <button
              id="resume-btn-download-html"
              onClick={handleDownloadHTML}
              className="px-5 py-3 rounded-2xl bg-white dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/35 dark:border-[#4E353C]/40 hover:bg-[#FF7A90]/5 dark:hover:bg-[#2B1F23]/60 text-[#2C3E50] dark:text-[#F5ECEF] font-bold text-sm tracking-wide transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              title="Download standalone single-file HTML version of the Resume"
            >
              <Download size={15} className="text-[#FF7A90]" />
              Standalone HTML File
            </button>

            <button
              id="resume-btn-copy-raw"
              onClick={handleCopyText}
              className="px-5 py-3 rounded-2xl bg-white dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/35 dark:border-[#4E353C]/40 hover:bg-[#5E96FF]/5 dark:hover:bg-[#2B1F23]/60 text-[#2C3E50] dark:text-[#F5ECEF] font-bold text-sm tracking-wide transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              title="Copy cleanly formatted copy paste version to clipboard"
            >
              {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} className="text-[#5E96FF]" />}
              {copied ? "Copied Plain!" : "Copy Plain Text"}
            </button>
          </div>

          {/* Feedbacks */}
          <AnimatePresence>
            {downloadSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-md mx-auto p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Sparkles size={14} /> Built standalone resume file successfully! Check your downloads directory.
              </motion.div>
            )}

            {showInstructions && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-xl mx-auto p-4 rounded-2xl bg-[#5E96FF]/10 border border-[#A2D2FF]/40 text-[#2C3E50] dark:text-blue-100 text-xs text-left leading-relaxed relative flex gap-3"
              >
                <AlertCircle className="text-[#5E96FF] shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-bold text-sm text-[#2C3E50] dark:text-white mb-1">💡 Professional PDF Export Guideline:</h4>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300 font-medium">
                    <li>Select <strong>Save as PDF</strong> inside the printer destination dropdown list.</li>
                    <li>For a pristine output, check <strong>"Background graphics"</strong> to capture details.</li>
                    <li>Set margins to <strong>"Default"</strong> or <strong>"Minimum"</strong> depending on preview layout bounds.</li>
                  </ul>
                  <button
                    onClick={() => setShowInstructions(false)}
                    className="absolute right-3.5 top-3.5 font-bold hover:text-rose-500 font-cute text-sm"
                  >
                    ✕
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Structured Synthetic Sheet Container */}
        <motion.div
          id="resume-sheet-preview"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`max-w-4xl mx-auto bg-white border border-[#A2D2FF]/25 dark:border-[#4E353C]/40 rounded-[2.2rem] p-6 sm:p-12 shadow-md overflow-hidden text-left relative print:bg-white print:border-none print:shadow-none print:p-0 print:text-black dark:bg-[#1E1215]/80 ${getTemplateFontClass()}`}
        >
          {/* Header Block decoration */}
          <div className="absolute top-0 left-0 w-full h-2.5 bg-gradient-to-r from-[#FF7A90] via-[#5E96FF] to-[#A2D2FF] print:hidden" />

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-[#A2D2FF]/25 dark:border-[#4E353C]/30 items-start">
            {/* Left Name with Avatar */}
            <div className="md:col-span-7 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              {PERSONAL_INFO.avatar && (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#FF7A90]/35 overflow-hidden shrink-0 shadow-sm print:border-black/20">
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt={PERSONAL_INFO.fullName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
              <div className="space-y-1.5 text-left">
                <h1 className="text-2xl sm:text-3xl font-cute font-bold text-[#2C3E50] dark:text-white print:text-black leading-none tracking-tight">
                  {PERSONAL_INFO.fullName}
                </h1>
                <p className="text-xs sm:text-sm font-black text-[#FF7A90] dark:text-[#5E96FF] print:text-black/80 font-mono tracking-widest uppercase">
                  {PERSONAL_INFO.title}
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#D5C2C7] print:text-black/65 max-w-md font-medium leading-relaxed">
                  Detail-oriented Computer Science and AI undergraduate specializing in Machine Learning development, Computer Vision systems, and modern React interfaces.
                </p>
              </div>
            </div>

            {/* Right details */}
            <div className="md:col-span-5 space-y-2 text-xs font-mono font-bold text-[#64748B] dark:text-[#A68F94] print:text-black/80 md:text-right flex flex-col md:items-end justify-center">
              <div className="flex items-center gap-2">
                <Mail size={12} className="text-[#FF7A90] shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline text-inherit select-all">{PERSONAL_INFO.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={12} className="text-[#FF7A90] shrink-0" />
                <span className="select-all">{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={12} className="text-[#5E96FF] shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2 pt-1 print:hidden">
                <span className="text-slate-300 dark:text-slate-500 font-bold uppercase tracking-wider text-[9px] mr-1">LINKS:</span>
                <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="text-[#FF7A90] hover:underline font-bold">LinkedIn</a>
                <span className="text-slate-300">|</span>
                <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" className="text-[#5E96FF] hover:underline font-bold">GitHub</a>
              </div>
            </div>
          </div>

          {/* Grid Split Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8 items-start">
            
            {/* Left Column (Core technical background): 8 cols */}
            <div className="md:col-span-8 space-y-8">
              
              {/* Profile Objective summary */}
              <div className="space-y-2">
                <h3 className="text-xs uppercase font-mono tracking-widest text-[#FF7A90] dark:text-[#5E96FF] print:text-black font-black border-b border-[#A2D2FF]/20 dark:border-[#4E353C]/30 pb-1.5 flex items-center gap-1.5">
                  <span className="print:hidden">🌸</span> Career Ambition
                </h3>
                <p className="text-[#64748B] dark:text-[#D5C2C7] print:text-black/80 text-xs sm:text-sm leading-relaxed text-left font-medium">
                  {PERSONAL_INFO.aboutText}
                </p>
              </div>

              {/* Work Experience Section */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-[#FF7A90] dark:text-[#5E96FF] print:text-black font-black border-b border-[#A2D2FF]/20 dark:border-[#4E353C]/30 pb-1.5 flex items-center gap-1.5">
                  <span className="print:hidden">💼</span> Professional Experience
                </h3>

                <div className="space-y-4">
                  {EXPERIENCE.map((exp, expIndex) => (
                    <div key={`${exp.id}-${expIndex}`} className="text-left space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between font-cute font-bold text-sm sm:text-base">
                        <h4 className="text-[#2C3E50] dark:text-white print:text-black">
                          {exp.role} — <span className="text-[#FF7A90] font-black">{exp.company}</span>
                        </h4>
                        <span className="text-xs text-[#64748B] dark:text-[#A68F94] font-mono print:text-black/70">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-[#64748B] dark:text-[#D5C2C7]/90 print:text-black/85 leading-relaxed font-semibold">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i}>{resp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlight Projects section */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-[#FF7A90] dark:text-[#5E96FF] print:text-black font-black border-b border-[#A2D2FF]/20 dark:border-[#4E353C]/30 pb-1.5 flex items-center gap-1.5">
                  <span className="print:hidden">🌱</span> Key Projects Demonstrated
                </h3>

                <div className="space-y-5">
                  {PROJECTS.map((proj, projIndex) => (
                    <div key={`${proj.id}-${projIndex}`} className="text-left space-y-1">
                      <div className="flex flex-wrap items-center justify-between">
                        <h4 className="text-sm font-cute font-bold text-[#2C3E50] dark:text-[#F5ECEF] print:text-black leading-tight">
                          {proj.title}
                        </h4>
                        <span className="text-[10px] font-mono text-[#FF7A90] dark:text-[#5E96FF] font-black uppercase tracking-wider">
                          {proj.categoryLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-[#D5C2C7]/90 print:text-black/70 leading-relaxed font-semibold">
                        {proj.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {proj.techStack.map((tech, techIdx) => (
                          <span key={`${tech}-${techIdx}`} className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FF7A90]/5 dark:bg-[#1E1114] border border-[#A2D2FF]/20 text-[#64748B] dark:text-[#A2D2FF] print:border-black/10 print:text-black print:bg-white">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Background section */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-[#FF7A90] dark:text-[#5E96FF] print:text-black font-black border-b border-[#A2D2FF]/20 dark:border-[#4E353C]/30 pb-1.5 flex items-center gap-1.5">
                  <span className="print:hidden">🎓</span> Education Credentials
                </h3>

                <div className="space-y-4">
                  {EDUCATION.map((edu, eduIndex) => (
                    <div key={`${edu.id}-${eduIndex}`} className="text-left grid grid-cols-1 sm:grid-cols-12 gap-1 items-start">
                      <div className="sm:col-span-9">
                        <h4 className="text-xs sm:text-sm font-cute font-bold text-[#2C3E50] dark:text-[#F5ECEF] print:text-black leading-tight">
                          {edu.degree} inside <span className="text-[#5E96FF] font-bold">{edu.field || 'General Streams'}</span>
                        </h4>
                        <p className="text-xs text-[#64748B] dark:text-[#A68F94] font-bold mt-0.5 italic">{edu.institution}</p>
                      </div>
                      
                      <div className="sm:col-span-3 sm:text-right font-mono text-xs text-[#64748B] dark:text-[#A68F94] flex flex-row sm:flex-col justify-between sm:justify-start">
                        <span className="print:text-black font-bold">{edu.period}</span>
                        <span className="text-[#FF7A90] dark:text-[#5E96FF] font-black">{edu.scoreType}: {edu.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: 4 cols */}
            <div className="md:col-span-4 space-y-8 font-sans border-l border-[#A2D2FF]/10 dark:border-[#4E353C]/20 pl-0 md:pl-6 print:border-none print:pl-0">
              
              {/* Technical Toolbox */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-[#FF7A90] dark:text-[#5E96FF] print:text-black font-black border-b border-[#A2D2FF]/20 dark:border-[#4E353C]/30 pb-1.5 flex items-center gap-1.5">
                  <span className="print:hidden">🛠️</span> Toolbox
                </h3>
                
                <div className="space-y-3.5 text-left">
                  <div>
                    <span className="text-[10px] font-bold font-mono uppercase text-[#64748B] dark:text-[#A68F94]">Languages</span>
                    <p className="text-xs text-[#2C3E50] dark:text-[#D5C2C7] print:text-black font-bold pt-0.5">Python, C Programming</p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold font-mono uppercase text-[#64748B] dark:text-[#A68F94]">AI & Computer Vision</span>
                    <p className="text-xs text-[#2C3E50] dark:text-[#D5C2C7] print:text-black font-bold pt-0.5">Machine Learning, OpenCV, Data Analysis, NumPy, Pandas, Scikit-Learn</p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold font-mono uppercase text-[#64748B] dark:text-[#A68F94]">Web Development</span>
                    <p className="text-xs text-[#2C3E50] dark:text-[#D5C2C7] print:text-black font-bold pt-0.5">HTML, CSS, JavaScript, React.js, Tailwind CSS, Vite, Node/Express basics</p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold font-mono uppercase text-[#64748B] dark:text-[#A68F94]">Key Fundamentals</span>
                    <p className="text-xs text-[#2C3E50] dark:text-[#D5C2C7] print:text-black font-bold pt-0.5">Data Structures & Algorithms (DSA), OOPs Concept, Problem Solving</p>
                  </div>
                </div>
              </div>

              {/* Accreditations list */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-[#FF7A90] dark:text-[#5E96FF] print:text-black font-black border-b border-[#A2D2FF]/20 dark:border-[#4E353C]/30 pb-1.5 flex items-center gap-1.5">
                  <span className="print:hidden">🏅</span> Accreditations
                </h3>

                <ul className="space-y-2.5 text-xs text-[#64748B] dark:text-[#D5C2C7] print:text-black/85 text-left font-semibold">
                  <li className="flex items-center gap-1.5"><span>🌸</span> Virtual AI Intern (Data Valley)</li>
                  <li className="flex items-center gap-1.5"><span>🎀</span> AI ASCEND Program (Accenture)</li>
                  <li className="flex items-center gap-1.5"><span>🧁</span> Full Stack Developer Program</li>
                  <li className="flex items-center gap-1.5"><span>🍡</span> Infosys Springboard Badge</li>
                  <li className="flex items-center gap-1.5"><span>⭐</span> Google WOW Attendee</li>
                </ul>
              </div>

              {/* Milestones list */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-[#FF7A90] dark:text-[#5E96FF] print:text-black font-black border-b border-[#A2D2FF]/20 dark:border-[#4E353C]/30 pb-1.5 flex items-center gap-1.5">
                  <span className="print:hidden">✨</span> Key Milestones
                </h3>

                <ul className="space-y-2.5 text-xs text-[#64748B] dark:text-[#D5C2C7] print:text-black/80 text-left font-semibold">
                  <li className="flex items-start gap-1.5 text-left">
                    <span className="text-[#FF7A90] shrink-0 mt-0.5">🏆</span>
                    <span>College Ideathon Award winner</span>
                  </li>
                  <li className="flex items-start gap-1.5 text-left">
                    <span className="text-[#FF7A90] shrink-0 mt-0.5 font-bold">🚀</span>
                    <span>24-Hour Google WOW Hackathon Team</span>
                  </li>
                  <li className="flex items-start gap-1.5 text-left">
                    <span className="text-[#FF7A90] shrink-0 mt-0.5 font-bold">💻</span>
                    <span>6+ Deployed Web Sandbox projects</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
