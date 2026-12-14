const items = [
  { text: 'React', color: '#06b6d4' }, { text: '✦', color: '#3a3a52' },
  { text: 'Next.js', color: '#f0eff5' }, { text: '✦', color: '#3a3a52' },
  { text: 'FastAPI', color: '#10b981' }, { text: '✦', color: '#3a3a52' },
  { text: 'TypeScript', color: '#8b5cf6' }, { text: '✦', color: '#3a3a52' },
  { text: 'Apache Kafka', color: '#f59e0b' }, { text: '✦', color: '#3a3a52' },
  { text: 'Databricks', color: '#f43f5e' }, { text: '✦', color: '#3a3a52' },
  { text: 'ArgoCD', color: '#8b5cf6' }, { text: '✦', color: '#3a3a52' },
  { text: 'Grafana', color: '#f59e0b' }, { text: '✦', color: '#3a3a52' },
  { text: 'PostgreSQL', color: '#06b6d4' }, { text: '✦', color: '#3a3a52' },
  { text: 'Firebase', color: '#f59e0b' }, { text: '✦', color: '#3a3a52' },
  { text: 'Drizzle ORM', color: '#10b981' }, { text: '✦', color: '#3a3a52' },
  { text: 'Shadcn UI', color: '#ec4899' }, { text: '✦', color: '#3a3a52' },
  { text: 'NeonDB', color: '#06b6d4' }, { text: '✦', color: '#3a3a52' },
  { text: 'Streamlit', color: '#ec4899' }, { text: '✦', color: '#3a3a52' },
  { text: 'Clerk Auth', color: '#8b5cf6' }, { text: '✦', color: '#3a3a52' },
];

const tripled = [...items, ...items, ...items];

export default function MarqueeBand({ reverse = false }) {
  return (
    <div className="relative overflow-hidden py-4" style={{ borderTop: '1px solid rgba(42,42,66,0.4)', borderBottom: '1px solid rgba(42,42,66,0.4)', background: 'rgba(14,14,26,0.4)' }}>
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #04040a, transparent)' }} />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, #04040a, transparent)' }} />

      <div
        style={{
          display: 'flex',
          width: 'max-content',
          animation: `marquee${reverse ? 'Rev' : ''} 40s linear infinite`,
        }}
      >
        {tripled.map((item, i) => (
          <span
            key={i}
            style={{
              marginLeft: '10px',
              marginRight: '10px',
              fontSize: '11px',
              fontWeight: item.text === '✦' ? 400 : 600,
              letterSpacing: item.text === '✦' ? 0 : '0.1em',
              textTransform: 'uppercase',
              color: item.color,
              whiteSpace: 'nowrap',
              textShadow: item.text !== '✦' ? `0 0 12px ${item.color}50` : 'none',
            }}
          >
            {item.text}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.333%); } }
        @keyframes marqueeRev { from { transform: translateX(-33.333%); } to { transform: translateX(0); } }
      `}</style>
    </div>
  );
}
