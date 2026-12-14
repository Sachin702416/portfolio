import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, MapPin, Briefcase, GraduationCap } from 'lucide-react';

const stats = [
  { num: '1+', label: 'Years Experience', color: '#8b5cf6' },
  { num: '5+', label: 'Projects Built', color: '#06b6d4' },
  { num: '15+', label: 'Technologies', color: '#10b981' },
  { num: '2026', label: 'B.Tech Graduate', color: '#f59e0b' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [imgErr, setImgErr] = useState(false);

  return (
    <section id="about" ref={ref} className="py-28 px-8 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-16">
          <span className="section-num">[ 02 ]</span>
          <span className="text-sm font-medium text-[#f0eff5]">About</span>
          <div className="flex-1 h-px bg-[#1e1e2e]" />
        </motion.div>

        {/* Three-column layout: photo | text | stats */}
        <div className="grid md:grid-cols-[auto_1fr_1fr] gap-10 md:gap-14 items-start">

          {/* ── Col 1: Profile Photo ── */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }} className="flex-shrink-0">
            <div className="relative w-56 md:w-64">
              {/* Photo frame */}
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '3/4' }}>
                {/* Gradient border via wrapper */}
                <div className="absolute -inset-0.5 rounded-2xl z-0"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #10b981 100%)' }} />
                <div className="relative rounded-2xl overflow-hidden z-10 h-full"
                  style={{ margin: '2px' }}>
                  {!imgErr ? (
                    <img
                      src="https://github.com/Sachin702416.png"
                      alt="Sachin Singh Rajawat"
                      className="w-full h-full object-cover object-top"
                      onError={() => setImgErr(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #0c0c14, #1a0a2e)' }}>
                      <span className="text-[#8b5cf6] font-black text-6xl" style={{ fontFamily: 'Space Grotesk' }}>S</span>
                    </div>
                  )}
                  {/* Subtle overlay */}
                  <div className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(6,6,9,0.6) 0%, transparent 50%)' }} />
                  {/* Name overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-bold text-sm leading-tight">Sachin Singh</p>
                    <p className="text-white/60 text-xs">Rajawat</p>
                  </div>
                </div>
              </div>

              {/* Info pills below photo */}
              <div className="mt-3 flex flex-col gap-2">
                {[
                  { icon: <MapPin size={11} />, text: 'Indore, India', color: '#10b981' },
                  { icon: <Briefcase size={11} />, text: 'Cubexo Software Solutions', color: '#8b5cf6' },
                  { icon: <GraduationCap size={11} />, text: 'Medicaps University · 2026', color: '#06b6d4' },
                ].map(item => (
                  <div key={item.text} className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: '#0c0c14' }}>
                    <span style={{ color: item.color }}>{item.icon}</span>
                    <span className="text-[11px] text-[#5a5a72] truncate">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Col 2: Text ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}>
            <h2 className="font-bold text-[#f0eff5] leading-tight mb-6"
              style={{ fontSize: 'clamp(28px, 3.5vw, 48px)', letterSpacing: '-0.03em' }}>
              Building things that{' '}
              <span style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', background: 'linear-gradient(90deg,#8b5cf6,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                matter
              </span>
            </h2>
            <p className="text-[#5a5a72] leading-relaxed text-sm mb-5">
              I'm <span className="text-[#f0eff5] font-semibold">Sachin Singh Rajawat</span>, an Associate Software Engineer at{' '}
              <span className="text-[#8b5cf6] font-semibold">Cubexo Software Solutions</span> in Indore.
              I build scalable web applications with modern technologies.
            </p>
            <p className="text-[#5a5a72] leading-relaxed text-sm mb-6">
              I've worked on production systems with event streaming via{' '}
              <span className="text-[#f59e0b]">Apache Kafka</span>, data pipelines on{' '}
              <span className="text-[#f43f5e]">Databricks</span>, CI/CD with{' '}
              <span className="text-[#8b5cf6]">ArgoCD</span>, and observability through{' '}
              <span className="text-[#f59e0b]">Grafana</span>.
            </p>

            {/* Workspace photo */}
            <div className="relative rounded-xl overflow-hidden mb-6" style={{ height: '130px' }}>
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
                alt="Developer workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(6,182,212,0.15))' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/80 text-xs font-medium tracking-widest uppercase">Currently Building</span>
              </div>
            </div>

            <a href="https://www.linkedin.com/in/sachin-singh-rajawat-0a7634255/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#f0eff5] border-b border-[#2a2a3e] pb-0.5 hover:border-[#8b5cf6] hover:text-[#a78bfa] transition-all">
              Connect on LinkedIn <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {/* ── Col 3: Stats ── */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-col gap-3">
            {stats.map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.03, x: 4 }}
                className="p-5 rounded-2xl border border-[#1e1e2e] relative overflow-hidden"
                style={{ background: '#0c0c14' }}>
                <div className="absolute top-0 left-0 w-full h-0.5"
                  style={{ background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
                <div className="absolute top-0 left-0 w-0.5 h-full"
                  style={{ background: `linear-gradient(to bottom, ${s.color}, transparent)` }} />
                <div className="font-black mb-1" style={{ fontSize: 'clamp(26px, 3vw, 36px)', letterSpacing: '-0.03em', color: s.color }}>
                  {s.num}
                </div>
                <div className="text-xs text-[#5a5a72] font-medium">{s.label}</div>
              </motion.div>
            ))}

            {/* Currently at card */}
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }}
              className="p-4 rounded-2xl border border-[#1e1e2e] relative overflow-hidden" style={{ background: '#0c0c14' }}>
              <div className="absolute top-0 left-0 w-full h-0.5"
                style={{ background: 'linear-gradient(90deg, #8b5cf6, #06b6d4, transparent)' }} />
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] text-green-400 font-semibold uppercase tracking-widest">Currently at</span>
              </div>
              <p className="text-[#f0eff5] font-semibold text-sm">Cubexo Software Solutions</p>
              <p className="text-[#3a3a52] text-xs mt-0.5">Full-time · Indore</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
