import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Send, Code, Briefcase, Mail, Sparkles } from 'lucide-react';

const socials = [
  { label: 'GitHub', href: 'https://github.com/Sachin702416', icon: <Code size={16}/>, color: '#f0eff5', glow: 'rgba(240,239,245,0.1)' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sachin-singh-rajawat-0a7634255/', icon: <Briefcase size={16}/>, color: '#06b6d4', glow: 'rgba(6,182,212,0.15)' },
  { label: 'Email', href: 'mailto:scirjwt@gmail.com', icon: <Mail size={16}/>, color: '#8b5cf6', glow: 'rgba(139,92,246,0.15)' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); setForm({ name: '', email: '', message: '' }); }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 px-8 md:px-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img src="https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=1600&q=80"
          alt="" className="w-full h-full object-cover" style={{ opacity: 0.07 }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #04040a 0%, transparent 20%, transparent 80%, #04040a 100%)' }} />
        <div className="orb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 70%)' }} />
        <div className="orb-1 absolute top-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-16">
          <span className="section-num">[ 07 ]</span>
          <span className="text-sm font-medium text-[#f0eff5]">Contact</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(42,42,66,1), transparent)' }} />
        </motion.div>

        {/* Big heading */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}>
              <Sparkles size={13} className="text-[#8b5cf6]" />
              <span className="text-xs font-semibold text-[#8b5cf6]">Let's work together</span>
            </div>
          </div>
          <h2 className="font-black text-[#f0eff5] leading-tight"
            style={{ fontSize: 'clamp(36px, 6vw, 80px)', letterSpacing: '-0.03em' }}>
            Got a project{' '}
            <span style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', background: 'linear-gradient(90deg, #8b5cf6, #06b6d4, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              in mind?
            </span>
          </h2>
          <p className="text-[#5a5a72] mt-4 text-sm max-w-md mx-auto">
            Open to full-time roles, freelance projects & cool collabs. Drop me a message!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: Social cards */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-4">
            {socials.map((s, i) => (
              <motion.a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 6, boxShadow: `0 10px 30px ${s.glow}` }}
                className="group flex items-center gap-4 p-5 rounded-2xl bento-card animated-border transition-all"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                  style={{ background: `${s.color}12`, border: `1px solid ${s.color}25`, color: s.color }}>
                  {s.icon}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#f0eff5] text-sm group-hover:text-[#f0eff5]">{s.label}</p>
                  <p className="text-xs text-[#3a3a52] mt-0.5">
                    {s.label === 'GitHub' ? 'github.com/Sachin702416' : s.label === 'LinkedIn' ? 'sachin-singh-rajawat' : 'scirjwt@gmail.com'}
                  </p>
                </div>
                <ArrowUpRight size={16} className="text-[#2a2a3e] group-hover:text-[#8b5cf6] transition-colors" />
              </motion.a>
            ))}

            {/* Email cta */}
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
              className="p-5 rounded-2xl bento-card relative overflow-hidden">
              <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=600&q=80"
                alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.1 }} />
              <div className="relative z-10">
                <p className="section-num mb-2">Direct email</p>
                <a href="mailto:scirjwt@gmail.com" className="group flex items-center gap-2">
                  <span className="font-bold text-[#f0eff5] group-hover:text-[#a78bfa] transition-colors" style={{ fontSize: 'clamp(14px, 2vw, 20px)', letterSpacing: '-0.01em' }}>
                    scirjwt@gmail.com
                  </span>
                  <ArrowUpRight size={16} className="text-[#2a2a3e] group-hover:text-[#8b5cf6] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
            className="bento-card p-8 relative overflow-hidden animated-border">
            <div className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: 'linear-gradient(90deg, #8b5cf6, #06b6d4, #ec4899)' }} />

            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-16 text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 text-2xl glow-purple"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>✦</div>
                <h3 className="text-2xl font-bold text-[#f0eff5] mb-2 glow-text">Message received!</h3>
                <p className="text-[#5a5a72] text-sm mb-8">I'll get back to you very soon 🚀</p>
                <button onClick={() => setSent(false)} className="text-xs px-4 py-2 rounded-full border border-[#2a2a3e] text-[#5a5a72] hover:text-[#a78bfa] hover:border-[#8b5cf6] transition-all">
                  Send another →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {[
                  { id: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe', value: form.name, fn: v => setForm({...form, name: v}) },
                  { id: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com', value: form.email, fn: v => setForm({...form, email: v}) },
                ].map(f => (
                  <div key={f.id}>
                    <label className="section-num block mb-2">{f.label}</label>
                    <input type={f.type} required value={f.value} onChange={e => f.fn(e.target.value)} placeholder={f.placeholder} className="form-input" />
                  </div>
                ))}
                <div>
                  <label className="section-num block mb-2">Message</label>
                  <textarea required rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                    placeholder="Hey Sachin, I'd love to work with you on..." className="form-input resize-none" />
                </div>
                <motion.button type="submit" disabled={sending} whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139,92,246,0.4)' }} whileTap={{ scale: 0.98 }}
                  className="self-start flex items-center gap-3 px-8 py-3.5 text-xs font-bold tracking-widest uppercase text-white rounded-full disabled:opacity-60"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>
                  {sending ? (
                    <><div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                  ) : (
                    <>Send Message <Send size={12} /></>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
