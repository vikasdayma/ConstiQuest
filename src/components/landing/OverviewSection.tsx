import { motion, useMotionValue, useTransform } from "framer-motion";
import { AlertTriangle, Cpu, TrendingUp } from "lucide-react";
import { useRef } from "react";

const cards = [
  {
    icon: AlertTriangle,
    title: "The Problem",
    desc: "Manual resume screening is slow, inconsistent, and prone to bias — especially at scale. Recruiters spend up to 23 seconds per resume, missing qualified candidates under pressure.",
    accent: "#a85f1e",        // warm amber — danger/warning feel
    accentBg: "#faeadb",
    accentMuted: "#f5d5bc",
    iconBg: "#fdf3ea",
    tag: "Challenge",
    stat: "23s",
    statLabel: "avg. per resume",
  },
  {
    icon: Cpu,
    title: "The Solution",
    desc: "An NLP-based system that automatically parses resumes and matches them to job descriptions using TF-IDF and cosine similarity — removing subjectivity from shortlisting.",
    accent: "#3d6b33",        // olive green — primary brand
    accentBg: "#e6f0e4",
    accentMuted: "#c8ddc5",
    iconBg: "#eef6ec",
    tag: "Technology",
    stat: "NLP",
    statLabel: "powered engine",
  },
  {
    icon: TrendingUp,
    title: "The Outcome",
    desc: "Faster, structured candidate shortlisting with transparent relevance scores. Recruiters get ranked results in seconds with clear skill-match breakdowns.",
    accent: "#2e5490",        // slate blue — output/success
    accentBg: "#e3ecf7",
    accentMuted: "#b9cfe8",
    iconBg: "#edf3fb",
    tag: "Impact",
    stat: "10×",
    statLabel: "faster screening",
  },
];

/** Subtle tilt-on-hover card */
const TiltCard = ({ card, i }: { card: typeof cards[0]; i: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [4, -4]);
  const rotateY = useTransform(x, [-60, 60], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: i * 0.15, duration: 0.55, ease: "easeOut" }}
      className="relative group cursor-default"
    >
      {/* Lifted shadow layer — gives depth "above" the page */}
      <div
        className="absolute inset-0 rounded-2xl transition-all duration-300 group-hover:scale-[1.02]"
        style={{
          background: card.accentBg,
          boxShadow: `0 2px 0 0 ${card.accentMuted}, 0 8px 24px -4px rgba(0,0,0,0.08)`,
          transform: "translateY(4px)",
          borderRadius: "16px",
        }}
      />

      {/* Card face */}
      <div
        className="relative rounded-2xl p-7 transition-transform duration-300 group-hover:-translate-y-1"
        style={{
          background: "hsl(40, 33%, 98%)",
          border: `1px solid ${card.accentMuted}`,
          boxShadow: `0 1px 3px rgba(0,0,0,0.04), 0 12px 32px -8px rgba(0,0,0,0.10)`,
        }}
      >
        {/* Top row: tag + stat */}
        <div className="flex items-center justify-between mb-6">
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
            style={{ background: card.accentBg, color: card.accent }}
          >
            {card.tag}
          </span>
          <div className="text-right">
            <div className="text-xl font-black leading-none" style={{ color: card.accent }}>
              {card.stat}
            </div>
            <div className="text-[9px] text-gray-400 font-medium uppercase tracking-wide mt-0.5">
              {card.statLabel}
            </div>
          </div>
        </div>

        {/* Icon */}
        <motion.div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
          style={{ background: card.iconBg, border: `1px solid ${card.accentMuted}` }}
          whileHover={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 0.4 }}
        >
          <card.icon size={20} style={{ color: card.accent }} strokeWidth={2} />
        </motion.div>

        {/* Text */}
        <h3 className="font-display text-lg font-bold text-foreground mb-2">{card.title}</h3>
        <p className="text-muted-foreground leading-relaxed text-sm">{card.desc}</p>

        {/* Bottom accent line — animates in on hover */}
        <motion.div
          className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full origin-left"
          style={{ background: `linear-gradient(90deg, ${card.accent}, transparent)` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 + 0.5, duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
};

const OverviewSection = () => (
  <section id="overview" className="py-24">
    <div className="container mx-auto px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-16"
      >
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
          style={{
            background: "hsl(100, 15%, 49%, 0.12)",
            color: "hsl(100, 15%, 35%)",
            border: "1px solid hsl(100, 15%, 75%)",
          }}
        >
          Why This Project
        </motion.span>

        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Project Context
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
          Recruitment bottlenecks cost companies time and talent. Here's what we set out to solve.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6" style={{ perspective: "1200px" }}>
        {cards.map((card, i) => (
          <TiltCard key={card.title} card={card} i={i} />
        ))}
      </div>
    </div>
  </section>
);

export default OverviewSection;