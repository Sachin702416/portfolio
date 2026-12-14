import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-scroll';

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e2e] px-8 md:px-12 py-10">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <Link to="hero" smooth duration={700}>
            <span className="text-sm font-bold text-[#f0eff5] tracking-tight hover:text-[#a78bfa] transition-colors">
              Sachin Singh Rajawat
            </span>
          </Link>
          <span className="text-xs text-[#2a2a3e]">Associate Software Engineer · 2026</span>
        </div>

        <p className="text-xs text-[#2a2a3e]">
          Built with React, Vite & Tailwind CSS
        </p>

        <div className="flex gap-6">
          {[
            { label: 'GitHub', href: 'https://github.com/Sachin702416' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sachin-singh-rajawat-0a7634255/' },
            { label: 'InteriAura ↗', href: 'https://interi-aura.vercel.app/' },
          ].map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="section-num hover:text-[#a78bfa] transition-colors"
            >
              {s.label}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
