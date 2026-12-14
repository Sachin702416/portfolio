import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const categories = [
  { id: '01', title: 'Frontend', color: '#06b6d4', skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'Shadcn UI', 'Framer Motion'] },
  { id: '02', title: 'Backend & API', color: '#10b981', skills: ['FastAPI', 'Node.js', 'REST APIs', 'Python', 'Streamlit'] },
  { id: '03', title: 'Data & Streaming', color: '#f59e0b', skills: ['Apache Kafka', 'Databricks', 'PostgreSQL', 'NeonDB', 'Firebase', 'Drizzle ORM'] },
  { id: '04', title: 'DevOps & Cloud', color: '#f43f5e', skills: ['ArgoCD', 'Grafana', 'Git / GitHub', 'Vercel', 'CI/CD Pipelines'] },
  { id: '05', title: 'Auth & Integration', color: '#8b5cf6', skills: ['Clerk Auth', 'JWT', 'WebSockets', 'REST Integrations'] },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" ref={ref} className="relative py-28 px-8 md:px-12 overflow-hidden">
      {/* Circuit board background image */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80"
          alt="" className="w-full h-full object-cover" style={{ opacity: 0.04 }}
        />
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="orb-2 absolute top-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-16">
          <span className="section-num">[ 03 ]</span>
          <span className="text-sm font-medium text-[#f0eff5]">Skills</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(42,42,66,1), transparent)' }} />
        </motion.div>

        {/* Bento-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, ci) => (
            <motion.div key={cat.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bento-card p-6 group animated-border"
            >
              {/* Top accent */}
              <div className="h-0.5 w-full mb-5 rounded-full" style={{ background: `linear-gradient(90deg, ${cat.color}, transparent)` }} />

              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ background: `${cat.color}15`, color: cat.color, border: `1px solid ${cat.color}30` }}>
                  {cat.id}
                </div>
                <h3 className="font-bold text-[#f0eff5] text-sm">{cat.title}</h3>
                <motion.div
                  animate={{ boxShadow: [`0 0 0 0 ${cat.color}40`, `0 0 0 6px transparent`] }}
                  transition={{ duration: 2, repeat: Infinity, delay: ci * 0.4 }}
                  className="ml-auto w-2 h-2 rounded-full" style={{ background: cat.color }}
                />
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, si) => (
                  <motion.span key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: ci * 0.1 + si * 0.05 }}
                    className="px-3 py-1.5 text-[11px] font-medium rounded-full transition-all"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(42,42,66,0.8)', color: '#5a5a72' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = `${cat.color}50`; e.currentTarget.style.color = cat.color; e.currentTarget.style.background = `${cat.color}10`; e.currentTarget.style.textShadow = `0 0 8px ${cat.color}60`; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(42,42,66,0.8)'; e.currentTarget.style.color = '#5a5a72'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.textShadow = 'none'; }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Stats card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bento-card p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80"
              alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.08 }} />
            <div className="relative z-10">
              <p className="section-num mb-4">Always learning</p>
              <div className="text-5xl font-black text-gradient-neon mb-2" style={{ letterSpacing: '-0.03em' }}>15+</div>
              <p className="text-[#5a5a72] text-sm">Technologies mastered</p>
              <div className="mt-6 flex gap-2 flex-wrap">
                {['TypeScript', 'WebSockets', 'Docker'].map(t => (
                  <span key={t} className="px-2.5 py-1 text-[10px] rounded-full"
                    style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', color: '#a78bfa' }}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
