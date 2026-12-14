import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Users, ExternalLink, Code } from 'lucide-react';

/* ── HelloFresh Logo SVG ─── */
const HFLogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48">
    <rect width="48" height="48" rx="13" fill="#6CC04A" />
    <text x="24" y="31" textAnchor="middle" fill="white" fontFamily="'Space Grotesk',sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5">HF</text>
  </svg>
);

/* ── InteriAura Logo SVG ─── */
const IALogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48">
    <defs>
      <linearGradient id="iaG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#c084fc" />
        <stop offset="100%" stopColor="#818cf8" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="13" fill="url(#iaG)" />
    <text x="24" y="31" textAnchor="middle" fill="white" fontFamily="'Space Grotesk',sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5">IA</text>
  </svg>
);

const projects = [
  {
    id: '01',
    title: 'HelloFresh Changelog',
    year: '2024',
    type: 'Team of 7 engineers',
    desc: 'A production-grade changelog management platform for HelloFresh. Features real-time event streaming via Apache Kafka, CI/CD orchestration with ArgoCD, Grafana monitoring, Databricks analytics — built with a cross-functional engineering team of 7.',
    tech: ['FastAPI', 'React', 'Apache Kafka', 'Databricks', 'ArgoCD', 'Grafana', 'Streamlit', 'PostgreSQL'],
    techColors: {
      'FastAPI': 'bg-green-500/10 text-green-400 border-green-500/20',
      'React': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      'Apache Kafka': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      'Databricks': 'bg-red-500/10 text-red-400 border-red-500/20',
      'ArgoCD': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      'Grafana': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      'Streamlit': 'bg-pink-500/10 text-pink-400 border-pink-500/20',
      'PostgreSQL': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    },
    link: 'https://github.com/Sachin702416',
    live: null,
    Logo: HFLogo,
    // Data / analytics dashboard image from Unsplash
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    accentColor: '#6CC04A',
    overlayColor: 'rgba(0,20,0,0.55)',
  },
  {
    id: '02',
    title: 'InteriAura',
    year: '2024',
    type: 'Solo project',
    desc: 'Interior design inspiration platform where users explore and save stunning design ideas. Auth via Clerk, serverless DB with NeonDB + DrizzleORM, real-time media via Firebase. Live on Vercel.',
    tech: ['Next.js', 'Clerk', 'NeonDB', 'Firebase', 'Drizzle ORM', 'Shadcn UI'],
    techColors: {
      'Next.js': 'bg-slate-500/10 text-slate-300 border-slate-500/20',
      'Clerk': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      'NeonDB': 'bg-green-500/10 text-green-400 border-green-500/20',
      'Firebase': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      'Drizzle ORM': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      'Shadcn UI': 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    },
    link: 'https://github.com/Sachin702416',
    live: 'https://interi-aura.vercel.app/',
    Logo: IALogo,
    // Beautiful interior design / living room image from Unsplash
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
    accentColor: '#c084fc',
    overlayColor: 'rgba(10,0,20,0.55)',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" ref={ref} className="py-28 px-8 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }} className="flex items-center gap-4 mb-16">
          <span className="section-num">[ 04 ]</span>
          <span className="text-sm font-medium text-[#f0eff5]">Selected Work</span>
          <div className="flex-1 h-px bg-[#1e1e2e]" />
          <a href="https://github.com/Sachin702416" target="_blank" rel="noopener noreferrer"
            className="section-num link-underline hover:text-[#a78bfa] transition-colors flex items-center gap-1">
            All projects <ArrowUpRight size={10} />
          </a>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const { Logo } = p;
            return (
              <motion.div key={p.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                whileHover={{ y: -6, boxShadow: `0 24px 60px ${p.accentColor}25` }}
                className="group rounded-2xl border border-[#1e1e2e] overflow-hidden hover:border-[#2a2a3e] transition-all duration-500"
                style={{ background: '#0c0c14' }}
              >
                {/* ── Image Area ── */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0" style={{ background: p.overlayColor }} />
                  {/* Gradient fade to card bg at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-24"
                    style={{ background: 'linear-gradient(to top, #0c0c14, transparent)' }} />
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ background: `linear-gradient(90deg, ${p.accentColor}, transparent)` }} />
                  {/* Number badge */}
                  <div className="absolute top-4 left-4 w-9 h-9 rounded-full border border-white/10 backdrop-blur-sm bg-black/30 flex items-center justify-center">
                    <span className="text-[11px] font-bold text-white/70">{p.id}</span>
                  </div>
                  {/* Live badge */}
                  {p.live && (
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full border border-green-500/40 bg-green-500/15 backdrop-blur-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-[10px] font-semibold text-green-400">Live</span>
                    </div>
                  )}
                  {/* Logo — bottom right of image area */}
                  <div className="absolute bottom-4 right-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">
                    <Logo />
                  </div>
                </div>

                {/* ── Content ── */}
                <div className="p-6">
                  <div className="mb-3">
                    <h3 className="font-bold text-[#f0eff5] text-xl leading-tight mb-1" style={{ letterSpacing: '-0.02em' }}>
                      {p.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      {p.type.includes('Team') && <Users size={11} className="text-[#3a3a52]" />}
                      <span className="section-num">{p.type}</span>
                      <span className="section-num">· {p.year}</span>
                    </div>
                  </div>

                  <p className="text-[#5a5a72] text-sm leading-relaxed mb-5">{p.desc}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.tech.map(t => (
                      <span key={t} className={`px-2.5 py-1 text-[11px] font-medium rounded-full border ${p.techColors[t] || 'bg-slate-500/10 text-slate-400 border-slate-500/20'}`}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-4 border-t border-[#1e1e2e] items-center">
                    <a href={p.link} target="_blank" rel="noopener noreferrer">
                      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-widest uppercase border border-[#2a2a3e] text-[#f0eff5] rounded-full hover:border-[#8b5cf6] transition-all">
                        <Code size={11} /> GitHub
                      </motion.button>
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer">
                        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 px-4 py-2 text-xs font-bold tracking-widest uppercase text-white rounded-full"
                          style={{ background: `linear-gradient(135deg, #8b5cf6, #c084fc)` }}>
                          Live Demo <ExternalLink size={11} />
                        </motion.button>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
