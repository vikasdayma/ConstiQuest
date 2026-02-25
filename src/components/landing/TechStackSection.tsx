import { motion } from "framer-motion";

const categories = [
  {
    title: "Frontend",
    desc: "UI layer built for speed, type-safety, and fluid interactions.",
    tag: "Live",
    accent: "#3d6b33",
    accentBg: "#e6f0e4",
    accentMuted: "#c8ddc5",
    items: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Visualization",
    desc: "Interactive graphs and flow diagrams for data presentation.",
    tag: "Live",
    accent: "#2e5490",
    accentBg: "#e3ecf7",
    accentMuted: "#b9cfe8",
    items: ["React Flow", "Recharts"],
  },
  {
    title: "NLP Engine",
    desc: "Natural language processing pipeline for resume parsing and semantic matching.",
    tag: "Planned",
    accent: "#a85f1e",
    accentBg: "#faeadb",
    accentMuted: "#f5d5bc",
    items: ["spaCy", "Transformers", "scikit-learn"],
  },
  {
    title: "Backend",
    desc: "API layer handling file ingestion, scoring logic, and data serving.",
    tag: "Planned",
    accent: "#6b4fa8",
    accentBg: "#ede8f7",
    accentMuted: "#cfc3ee",
    items: ["FastAPI", "Node.js"],
  },
];

const TechStackSection = () => (
  <section id="tech-stack" className="py-24 bg-muted/30">
    <div className="container mx-auto px-4 max-w-3xl">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-14"
      >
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
          Stack Overview
        </motion.span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Tech Stack
        </h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
          Technologies powering the AI Resume Screening system — from UI to NLP engine.
        </p>
      </motion.div>

      {/* Rows */}
      <div className="flex flex-col gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, duration: 0.45, ease: "easeOut" }}
            className="group flex items-start gap-5 bg-card rounded-2xl px-6 py-5 border border-border hover:-translate-y-0.5 transition-all duration-300"
            style={{ boxShadow: "0 2px 12px -4px rgba(0,0,0,0.07)" }}
          >
            {/* Left accent bar */}
            <div
              className="w-1 self-stretch rounded-full shrink-0"
              style={{ background: cat.accent }}
            />

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 mb-1">
                <h3 className="font-display text-base font-bold text-foreground">
                  {cat.title}
                </h3>
                <span
                  className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                  style={{ background: cat.accentBg, color: cat.accent, border: `1px solid ${cat.accentMuted}` }}
                >
                  {cat.tag}
                </span>
              </div>

              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{cat.desc}</p>

              {/* Pills */}
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, j) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + j * 0.06 + 0.2 }}
                    className="text-xs font-medium px-3 py-1 rounded-full border"
                    style={{
                      background: cat.accentBg,
                      color: cat.accent,
                      borderColor: cat.accentMuted,
                    }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStackSection;