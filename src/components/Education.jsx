import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, BookOpen, Award, Calendar } from 'lucide-react';

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const courses = ['Data Structures & Algorithms', 'Database Management', 'Operating Systems', 'Computer Networks', 'Software Engineering', 'Cloud Computing', 'Web Development'];

  return (
    <section id="education" ref={ref} className="relative py-28 px-8 md:px-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img src="https://images.unsplash.com/photo-1562813733-b31f71025d54?auto=format&fit=crop&w=1600&q=80"
          alt="" className="w-full h-full object-cover" style={{ opacity: 0.05 }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #04040a 0%, transparent 30%, transparent 70%, #04040a 100%)' }} />
        <div className="orb-2 absolute top-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-16">
          <span className="section-num">[ 06 ]</span>
          <span className="text-sm font-medium text-[#f0eff5]">Education</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(42,42,66,1), transparent)' }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Main card */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
            className="bento-card p-8 relative overflow-hidden animated-border col-span-1">
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #f59e0b, #ec4899, transparent)' }} />
            <img src="https://images.unsplash.com/photo-1562813733-b31f71025d54?auto=format&fit=crop&w=800&q=80"
              alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.06 }} />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 glow-purple"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #ec4899)' }}>
                <GraduationCap size={24} className="text-white" />
              </div>

              <div className="mb-6">
                <span className="section-num block mb-2">2022 — 2026</span>
                <h3 className="font-black text-[#f0eff5] mb-1" style={{ fontSize: 'clamp(22px, 3vw, 32px)', letterSpacing: '-0.02em' }}>
                  Bachelor of Technology
                </h3>
                <p className="font-semibold mb-0.5" style={{ background: 'linear-gradient(90deg,#f59e0b,#ec4899)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                  Computer Science & Engineering
                </p>
                <p className="text-[#5a5a72] text-sm">Medicaps University · Indore, MP</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: <BookOpen size={14}/>, label: 'Degree', value: 'B.Tech (Hons.)', color: '#f59e0b' },
                  { icon: <Award size={14}/>, label: 'Stream', value: 'CSE', color: '#ec4899' },
                  { icon: <Calendar size={14}/>, label: 'Batch', value: 'Class of 2026', color: '#8b5cf6' },
                  { icon: <GraduationCap size={14}/>, label: 'Status', value: 'Graduated ✓', color: '#10b981' },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(42,42,66,0.4)' }}>
                    <div className="flex items-center gap-1.5 mb-1" style={{ color: item.color }}>
                      {item.icon}
                      <span className="text-[10px] font-medium uppercase tracking-widest">{item.label}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#f0eff5]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Big decorative + courses */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-4">
            {/* Big text */}
            <div className="bento-card p-8 relative overflow-hidden flex items-center justify-center min-h-[160px]">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.08 }} />
              <div className="relative z-10 text-center">
                <div className="font-black text-[#f0eff5] leading-none" style={{ fontSize: 'clamp(60px, 10vw, 100px)', letterSpacing: '-0.05em', opacity: 0.1 }}>
                  CSE
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-black text-gradient-fire" style={{ fontSize: 'clamp(60px, 10vw, 100px)', letterSpacing: '-0.05em', WebkitTextStroke: '0' }}>
                    CSE
                  </span>
                </div>
              </div>
            </div>

            {/* Coursework */}
            <div className="bento-card p-6 flex-1">
              <p className="section-num mb-4">Relevant Coursework</p>
              <div className="flex flex-wrap gap-2">
                {courses.map((c, i) => (
                  <motion.span key={c}
                    initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.06 }}
                    className="px-3 py-1.5 text-[11px] rounded-full font-medium transition-all"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(42,42,66,0.6)', color: '#5a5a72' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'; e.currentTarget.style.color = '#f59e0b'; e.currentTarget.style.background = 'rgba(245,158,11,0.08)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(42,42,66,0.6)'; e.currentTarget.style.color = '#5a5a72'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                  >
                    {c}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
