import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setStatus('submitting');

    try {
      // 1. Save directly to Firebase Firestore
      const collectionPath = 'messages';
      await addDoc(collection(db, collectionPath), {
        name: formData.name,
        email: formData.email,
        subject: formData.subject || '',
        message: formData.message,
        timestamp: new Date().toISOString()
      }).catch((firestoreError) => {
        handleFirestoreError(firestoreError, OperationType.CREATE, collectionPath);
      });

      // 2. Offline fallback storage
      try {
        const storedMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
        storedMessages.push({
          ...formData,
          id: Date.now().toString(),
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('portfolio_messages', JSON.stringify(storedMessages));
      } catch (err) {
        console.warn('LocalStorage backup failed:', err);
      }
      
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again.');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 relative bg-transparent transition-colors duration-300 font-sans"
    >
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#FFB7C5]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-cute font-bold tracking-widest text-[#FF7A90] dark:text-[#5E96FF] uppercase bg-[#FF7A90]/10 dark:bg-[#2B1F23]/60 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 px-3.5 py-1.5 rounded-full inline-block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-cute font-bold text-[#2C3E50] dark:text-white tracking-tight mt-3">
            Contact Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#FF7A90] to-[#5E96FF] mx-auto mt-4 rounded-full" />
          <p className="text-[#64748B] dark:text-[#D5C2C7] text-sm mt-3 max-w-sm mx-auto font-medium">
            Ready to collaborate or discuss opportunities? Send me an instant message or reach out via primary channels.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Left Side: Cards of details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left" id="contact-info-cards">
            
            {/* Phone Card */}
            <div className="p-6 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-sm hover:border-[#FF7A90]/30 hover:shadow-md flex items-center gap-4 group transition-all duration-300">
              <div className="p-3.5 rounded-2xl bg-[#FF7A90]/10 dark:bg-[#1E1114] text-[#FF7A90] dark:text-[#5E96FF] group-hover:scale-110 transition-transform border border-[#A2D2FF]/20">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#64748B] dark:text-[#A68F94] font-mono uppercase tracking-wider">Call Me</p>
                <p className="text-base sm:text-lg font-cute font-bold text-[#2C3E50] dark:text-white mt-0.5 select-all">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </div>

            {/* Email Card */}
            <div className="p-6 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-sm hover:border-[#FF7A90]/30 hover:shadow-md flex items-center gap-4 group transition-all duration-300">
              <div className="p-3.5 rounded-2xl bg-[#FF7A90]/10 dark:bg-[#1E1114] text-[#FF7A90] dark:text-[#5E96FF] group-hover:scale-110 transition-transform border border-[#A2D2FF]/20">
                <Mail size={22} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#64748B] dark:text-[#A68F94] font-mono uppercase tracking-wider">Email Me</p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm sm:text-base font-cute font-bold text-[#2C3E50] dark:text-white hover:text-[#FF7A90] mt-0.5 block truncate transition-colors select-all"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-6 rounded-[2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-sm hover:border-[#FF7A90]/30 hover:shadow-md flex items-center gap-4 group transition-all duration-300">
              <div className="p-3.5 rounded-2xl bg-[#FF7A90]/10 dark:bg-[#1E1114] text-[#FF7A90] dark:text-[#5E96FF] group-hover:scale-110 transition-transform border border-[#A2D2FF]/20">
                <MapPin size={22} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#64748B] dark:text-[#A68F94] font-mono uppercase tracking-wider">Location</p>
                <p className="text-base font-cute font-bold text-[#2C3E50] dark:text-white mt-0.5 leading-snug">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            {/* Embedded maps or decorative box block */}
            <div className="flex-grow p-6 rounded-[2rem] bg-gradient-to-tr from-[#FF7A90] to-[#5E96FF] text-white flex flex-col justify-between overflow-hidden shadow-md relative min-h-36 border border-[#A2D2FF]/20">
              <div className="absolute right-[-10px] bottom-[-10px] text-white/10 dark:text-[#201619]/10 font-bold font-mono text-[120px] leading-none select-none">
                AI
              </div>
              <div className="space-y-2 relative z-10 text-white">
                <h3 className="text-xl font-cute font-bold text-white leading-tight">Open for Opportunities</h3>
                <p className="text-xs text-white/90 leading-relaxed max-w-xs font-semibold">
                  Actively seeking Summer AI & Full-Stack development roles. Connect with me, let&apos;s build something meaningful!
                </p>
              </div>
              <p className="text-[10px] font-mono tracking-widest text-white/80 font-bold relative z-10 leading-none">
                VISAKHAPATNAM, AP
              </p>
            </div>
          </div>

          {/* Right Side: Form visual card details */}
          <div className="lg:col-span-7" id="contact-form-panel">
            <div className="p-6 sm:p-10 rounded-[2.2rem] bg-white/45 dark:bg-[#2B1F23]/40 border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 backdrop-blur-md shadow-xl relative overflow-hidden">
              <h3 className="text-xl font-cute font-bold text-[#2C3E50] dark:text-white mb-6 text-left">
                Send Me A Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-bold font-mono text-[#64748B] dark:text-[#A68F94] uppercase">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 bg-white/30 dark:bg-[#1E1114]/40 text-[#2C3E50] dark:text-slate-100 placeholder-[#64748B]/50 focus:outline-none focus:border-[#FF7A90] focus:ring-1 focus:ring-[#FF7A90] text-sm transition-all backdrop-blur-sm"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold font-mono text-[#64748B] dark:text-[#A68F94] uppercase mb-1.5">
                    Your Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 bg-white/30 dark:bg-[#1E1114]/40 text-[#2C3E50] dark:text-slate-100 placeholder-[#64748B]/50 focus:outline-none focus:border-[#FF7A90] focus:ring-1 focus:ring-[#FF7A90] text-sm transition-all backdrop-blur-sm"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold font-mono text-[#64748B] dark:text-[#A68F94] uppercase mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    className="w-full px-4 py-3 rounded-xl border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 bg-white/30 dark:bg-[#1E1114]/40 text-[#2C3E50] dark:text-slate-100 placeholder-[#64748B]/50 focus:outline-none focus:border-[#FF7A90] focus:ring-1 focus:ring-[#FF7A90] text-sm transition-all backdrop-blur-sm"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold font-mono text-[#64748B] dark:text-[#A68F94] uppercase mb-1.5">
                    Your Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl border border-[#A2D2FF]/30 dark:border-[#4E353C]/40 bg-white/30 dark:bg-[#1E1114]/40 text-[#2C3E50] dark:text-slate-100 placeholder-[#64748B]/50 focus:outline-none focus:border-[#FF7A90] focus:ring-1 focus:ring-[#FF7A90] text-sm transition-all resize-none backdrop-blur-sm"
                  />
                </div>

                {/* Submitting Feedback Notifications popups */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 rounded-xl bg-[#5E96FF]/10 dark:bg-emerald-950/40 text-[#5E96FF] dark:text-emerald-400 border border-[#A2D2FF]/20 flex items-start gap-2 text-sm font-semibold"
                    >
                      <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Message sent successfully!</p>
                        <p className="text-xs mt-0.5 font-normal text-[#5E96FF]/80 dark:text-emerald-400/80">Thank you for writing. I will get back to you shortly.</p>
                      </div>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 rounded-xl bg-[#FF7A90]/10 dark:bg-rose-950/40 text-[#FF7A90] dark:text-rose-400 border border-[#FF7A90]/20 flex items-start gap-2 text-sm font-semibold"
                    >
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  id="contact-form-submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 rounded-xl bg-[#FF7A90] hover:bg-[#FF5D77] text-white font-bold text-sm shadow-md shadow-[#FF7A90]/15 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send size={15} />
                  )}
                  {status === 'submitting' ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
