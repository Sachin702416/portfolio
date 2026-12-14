import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowDown, ArrowUpRight, Zap } from 'lucide-react';

const chips = ['React', 'FastAPI', 'Next.js', 'Kafka', 'PostgreSQL', 'ArgoCD'];

export default function Hero() {
  const ref = useRef(null);
  const [imgErr, setImgErr] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 px-8 md:px-12 overflow-hidden">

      {/* ── Full-bleed background image ── */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1800&q=80"
          alt=""
          className="w-full h-full object-cover"
          style={{ opacity: 0.12 }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #04040a 0%, transparent 30%, transparent 70%, #04040a 100%)' }} />
      </motion.div>

      {/* ── Animated aurora orbs ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="orb-1 absolute top-[-15%] left-[10%] w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)' }} />
        <div className="orb-2 absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.14) 0%, transparent 70%)' }} />
        <div className="orb-3 absolute bottom-[10%] left-[30%] w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)' }} />
      </div>

      {/* ── Grid pattern ── */}
      <div className="absolute inset-0 z-0 grid-pattern opacity-40 pointer-events-none" />

      <motion.div style={{ y: contentY, opacity }} className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col h-full">

        {/* Top bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-start justify-between mb-10 md:mb-14">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/20 bg-green-500/5 w-fit">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium text-green-400">Available for opportunities</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={11} className="text-yellow-400" />
              <span className="section-num">01 — Portfolio 2026</span>
            </div>
          </div>
          <div className="hidden md:flex flex-col items-end gap-1">
            <span className="section-num">Associate Software Engineer</span>
            <span className="section-num">@ Cubexo Software Solutions</span>
          </div>
        </motion.div>

        {/* Main: name + profile */}
        <div className="flex-1 flex flex-col lg:flex-row lg:items-center gap-10">
          {/* Big Name */}
          <div className="flex-1">
            {['SACHIN', 'SINGH', 'RAJAWAT'].map((word, wi) => (
              <div key={word} className="overflow-hidden">
                <motion.div initial={{ y: '110%' }} animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 + wi * 0.14 }}>
                  <span
                    className="font-black leading-[0.88] block"
                    style={{
                      fontSize: 'clamp(54px, 10.5vw, 150px)',
                      letterSpacing: '-0.03em',
                      ...(wi === 1
                        ? { color: 'transparent', WebkitTextStroke: '1px rgba(90,90,114,0.4)' }
                        : wi === 2
                        ? { background: 'linear-gradient(90deg, #f0eff5 0%, #8b5cf6 40%, #06b6d4 70%, #ec4899 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                        : { color: '#f0eff5' })
                    }}
                  >
                    {word}
                  </span>
                </motion.div>
              </div>
            ))}

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.85 }}
              className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-[#5a5a72] text-sm max-w-xs leading-relaxed">
                Full-stack engineer. Building scalable systems with modern tech.
                Based in Indore 🇮🇳
              </p>
              <div className="flex gap-3 flex-shrink-0">
                <Link to="projects" smooth duration={700} offset={-80}>
                  <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.5)' }} whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-2 px-6 py-3 text-xs font-bold tracking-widest uppercase text-white rounded-full glow-purple"
                    style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>
                    View Work <ArrowUpRight size={12} />
                  </motion.button>
                </Link>
                <a href="https://github.com/Sachin702416" target="_blank" rel="noopener noreferrer">
                  <motion.button whileHover={{ scale: 1.05, borderColor: '#8b5cf6' }} whileTap={{ scale: 0.96 }}
                    className="px-6 py-3 text-xs font-bold tracking-widest uppercase border border-[#2a2a3e] text-[#f0eff5] rounded-full transition-all">
                    GitHub ↗
                  </motion.button>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-72 xl:w-80 flex-shrink-0"
          >
            <div className="relative p-5 rounded-3xl animated-border" style={{ background: 'rgba(14,14,26,0.9)', backdropFilter: 'blur(20px)', border: '1px solid rgba(42,42,66,0.8)' }}>
              {/* Aurora top line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl"
                style={{ background: 'linear-gradient(90deg, #8b5cf6, #06b6d4, #ec4899)' }} />

              {/* Profile Photo */}
              <div className="relative mb-5 flex justify-center">
                <div className="relative p-0.5 rounded-2xl" style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4, #ec4899)' }}>
                  <div className="w-28 h-28 rounded-2xl overflow-hidden" style={{ background: '#0e0e1a' }}>
                    {!imgErr ? (
                      <img src="https://github.com/Sachin702416.png" alt="Sachin Singh Rajawat"
                        className="w-full h-full object-cover" onError={() => setImgErr(true)} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg,#8b5cf6,#06b6d4)' }}>
                        <span className="text-white font-black text-5xl">S</span>
                      </div>
                    )}
                  </div>
                </div>
                {/* Ping badge */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full whitespace-nowrap"
                  style={{ background: 'rgba(14,14,26,0.95)', border: '1px solid rgba(16,185,129,0.3)' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[10px] font-semibold text-green-400">Open to Work</span>
                </div>
              </div>

              <div className="text-center mt-5 mb-5">
                <h3 className="font-bold text-[#f0eff5] text-base">Sachin Singh Rajawat</h3>
                <p className="text-xs mt-0.5 text-gradient-purple font-medium">Associate Software Engineer</p>
              </div>

              {/* Info */}
              <div className="flex flex-col gap-2 mb-4">
                {[
                  { label: 'Company', value: 'Cubexo Software Solutions', color: '#8b5cf6' },
                  { label: 'Education', value: 'B.Tech CSE · 2026', color: '#06b6d4' },
                  { label: 'Location', value: 'Indore, India 🇮🇳', color: '#10b981' },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3 p-2.5 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: item.color, boxShadow: `0 0 6px ${item.color}` }} />
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#3a3a52] block">{item.label}</span>
                      <span className="text-xs text-[#f0eff5] font-medium truncate block">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chips */}
              <div className="flex flex-wrap gap-1.5">
                {chips.map((chip, i) => (
                  <motion.span key={chip} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.1 + i * 0.08 }}
                    className="px-2.5 py-1 text-[10px] font-medium rounded-full"
                    style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', color: '#a78bfa' }}>
                    {chip}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.2 }}
          className="flex items-center justify-between pt-8 mt-4 border-t border-[#1a1a2e]">
          <div className="flex gap-6">
            {[
              { label: 'GitHub', href: 'https://github.com/Sachin702416' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sachin-singh-rajawat-0a7634255/' },
              { label: 'Email', href: 'mailto:scirjwt@gmail.com' },
            ].map(s => (
              <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                className="section-num link-underline hover:text-[#a78bfa] transition-colors">{s.label}</a>
            ))}
          </div>
          <Link to="about" smooth duration={700} offset={-80}>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-2 text-[#3a3a52] hover:text-[#f0eff5] transition-colors">
              <span className="section-num">Scroll</span>
              <ArrowDown size={12} />
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
