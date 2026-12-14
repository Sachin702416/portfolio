import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';

/* ── Unique geometric "node-flow" brand mark ── */
const NavLogo = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hexBg" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6d28d9"/>
        <stop offset="45%" stopColor="#0e7490"/>
        <stop offset="100%" stopColor="#be185d"/>
      </linearGradient>
      <linearGradient id="crossH" x1="4" y1="22" x2="40" y2="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="rgba(255,255,255,0.7)"/>
        <stop offset="100%" stopColor="rgba(255,255,255,0.2)"/>
      </linearGradient>
      <filter id="nodeglow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    {/* Hexagon background */}
    <path d="M22 1 L40.5 11 L40.5 33 L22 43 L3.5 33 L3.5 11 Z" fill="url(#hexBg)"/>
    {/* Inner hex ghost ring */}
    <path d="M22 6 L35 13.5 L35 30.5 L22 38 L9 30.5 L9 13.5 Z"
      fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.75"/>

    {/* Cross lines */}
    <line x1="12" y1="13" x2="32" y2="31" stroke="url(#crossH)" strokeWidth="1.8" strokeLinecap="round"/>
    <line x1="32" y1="13" x2="12" y2="31" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeLinecap="round"/>

    {/* Four corner node dots */}
    <circle cx="12" cy="13" r="2.2" fill="rgba(255,255,255,0.35)"/>
    <circle cx="32" cy="13" r="2.2" fill="rgba(255,255,255,0.35)"/>
    <circle cx="12" cy="31" r="2.2" fill="rgba(255,255,255,0.35)"/>
    <circle cx="32" cy="31" r="2.2" fill="rgba(255,255,255,0.35)"/>

    {/* Central glowing node */}
    <circle cx="22" cy="22" r="5.5" fill="white" opacity="0.95" filter="url(#nodeglow)"/>
    <circle cx="22" cy="22" r="3" fill="#6d28d9"/>
    <circle cx="22" cy="22" r="1.4" fill="white" opacity="0.9"/>

    {/* Top-right accent spark */}
    <path d="M36 6 L37.2 9 L40.5 10 L37.2 11 L36 14 L34.8 11 L31.5 10 L34.8 9 Z"
      fill="#f59e0b" opacity="0.85"/>
  </svg>
);

const links = [
  { label: 'Work', to: 'projects' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'backdrop-blur-xl border-b border-[#1e1e2e]' : ''}`}
        style={{ background: scrolled ? 'rgba(6,6,9,0.9)' : 'transparent' }}
      >
        <div className="max-w-[1400px] mx-auto px-8 md:px-12 h-16 flex items-center justify-between">
          <Link to="hero" smooth duration={700}>
            <motion.div
              whileHover={{ scale: 1.08, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <NavLogo />
            </motion.div>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <Link key={l.to} to={l.to} smooth duration={700} offset={-80}
                className="section-num link-underline text-[#5a5a72] hover:text-[#f0eff5] transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href="mailto:scirjwt@gmail.com"
              className="hidden md:flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-widest uppercase rounded-full text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>
              Hire Me
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 w-6 py-1">
              <motion.span animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="block h-px bg-[#f0eff5] origin-center" />
              <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="block h-px bg-[#f0eff5]" />
              <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="block h-px bg-[#f0eff5] origin-center" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center px-10"
            style={{ background: 'rgba(6,6,9,0.98)', backdropFilter: 'blur(20px)' }}>
            {links.map((l, i) => (
              <motion.div key={l.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="py-4 border-b border-[#1e1e2e]">
                <Link to={l.to} smooth duration={700} offset={-80} onClick={() => setMenuOpen(false)}
                  className="text-4xl font-bold text-[#f0eff5] hover:text-[#a78bfa] transition-colors">{l.label}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
