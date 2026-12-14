import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Terminal, GitBranch, Database, BarChart2, Server, Code } from 'lucide-react';

const highlights = [
  { icon: <Code size={15}/>, text: 'Built HelloFresh Changelog with 7-member engineering team', color: '#06b6d4' },
  { icon: <Server size={15}/>, text: 'Real-time event streaming via Apache Kafka', color: '#f59e0b' },
  { icon: <GitBranch size={15}/>, text: 'Automated deployments with ArgoCD-based CI/CD pipelines', color: '#8b5cf6' },
  { icon: <BarChart2 size={15}/>, text: 'Created monitoring dashboards with Grafana + Databricks', color: '#f43f5e' },
  { icon: <Terminal size={15}/>, text: 'Developed React frontend & FastAPI backend services', color: '#10b981' },
  { icon: <Database size={15}/>, text: 'Managed PostgreSQL databases in production environments', color: '#06b6d4' },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" ref={ref} className="relative py-28 px-8 md:px-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img src="https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=1600&q=80"
          alt="" className="w-full h-full object-cover" style={{ opacity: 0.05 }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.05), rgba(6,182,212,0.03))' }} />
        <div className="orb-1 absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-16">
          <span className="section-num">[ 05 ]</span>
          <span className="text-sm font-medium text-[#f0eff5]">Experience</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(42,42,66,1), transparent)' }} />
        </motion.div>

        {/* Main card */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
          className="bento-card overflow-hidden animated-border">
          {/* Top gradient */}
          <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #8b5cf6, #06b6d4, #ec4899, #10b981)' }} />

          {/* Header with background image */}
          <div className="relative p-8 pb-6 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80"
              alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.07 }} />
            <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-lg"
                    style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>C</div>
                  <div>
                    <h3 className="text-xl font-black text-[#f0eff5]" style={{ letterSpacing: '-0.02em' }}>Associate Software Engineer</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <a href="#" className="text-[#8b5cf6] font-semibold text-sm hover:text-[#a78bfa] transition-colors flex items-center gap-1">
                        Cubexo Software Solutions <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2 flex-shrink-0">
                <span className="section-num">2024 — Present</span>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[11px] font-semibold text-green-400">Currently here</span>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights grid */}
          <div className="p-8 pt-0 grid md:grid-cols-2 gap-3">
            {highlights.map((h, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -15 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                whileHover={{ x: 4 }}
                className="flex items-start gap-3 p-4 rounded-xl transition-all group"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(42,42,66,0.4)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${h.color}30`; e.currentTarget.style.background = `${h.color}08`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(42,42,66,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
              >
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: `${h.color}15`, color: h.color }}>
                  {h.icon}
                </div>
                <span className="text-[#5a5a72] text-sm leading-relaxed group-hover:text-[#f0eff5] transition-colors">{h.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Tech bar */}
          <div className="px-8 pb-8">
            <div className="flex flex-wrap gap-2">
              {['React', 'FastAPI', 'Kafka', 'ArgoCD', 'Grafana', 'Databricks', 'PostgreSQL', 'Streamlit'].map((t, i) => (
                <span key={t} className="px-3 py-1 text-xs rounded-full font-medium"
                  style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', color: '#a78bfa' }}>{t}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
