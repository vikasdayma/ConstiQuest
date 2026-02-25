import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const FloatingShape = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    className={`absolute rounded-full opacity-20 ${className}`}
    animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
    transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
  />
);

const HeroSection = () => {
  const handleExplore = () => {
    toast({ title: "Feature will be available soon." });
  };

  const scrollToWorkflow = () => {
    document.querySelector("#workflow")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Floating background shapes */}
      <FloatingShape className="w-72 h-72 bg-primary/30 -top-20 -left-20 blur-3xl" delay={0} />
      <FloatingShape className="w-96 h-96 bg-accent/40 -bottom-32 -right-32 blur-3xl" delay={2} />
      <FloatingShape className="w-48 h-48 bg-secondary/50 top-1/3 right-1/4 blur-2xl" delay={1} />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6 border border-primary/20">
            Academic Research Project
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Screen and rank resumes intelligently using{" "}
            <span className="text-primary">NLP.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
            Upload resumes and a job description to generate relevance-based rankings and structured candidate insights.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button onClick={handleExplore} size="lg" className="rounded-full gap-2">
              Explore the Interface <ArrowRight size={16} />
            </Button>
            <Button onClick={scrollToWorkflow} variant="outline" size="lg" className="rounded-full gap-2">
              View Workflow <ChevronDown size={16} />
            </Button>
          </div>
        </motion.div>

        {/* Right - Dashboard mockup */}
        {/* <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="relative"
        >
          <div className="bg-card border border-border rounded-2xl shadow-xl p-6 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-secondary" />
              <div className="w-3 h-3 rounded-full bg-primary/60" />
            </div>
            <div className="h-3 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[87, 72, 65].map((score) => (
                <div key={score} className="bg-background rounded-xl p-4 border border-border text-center">
                  <div className="text-2xl font-bold text-primary">{score}%</div>
                  <div className="text-xs text-muted-foreground mt-1">Match</div>
                </div>
              ))}
            </div>
            <div className="space-y-2 mt-4">
              {["Resume_A.pdf", "Resume_B.pdf", "Resume_C.pdf"].map((name, i) => (
                <div key={name} className="flex items-center justify-between bg-muted/50 rounded-lg px-3 py-2">
                  <span className="text-sm font-medium">{name}</span>
                  <span className="text-xs text-primary font-semibold">#{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div> */}
        <HeroRightSection/>
      </div>
    </section>
  );
};

export default HeroSection;





// ─── Types ───────────────────────────────────────────────────────────────────
interface Candidate {
  name: string;
  role: string;
  score: number;
  rank: number;
  skills: string[];
  avatar: string; // initials
  color: string;  // avatar bg
}

// ─── Data ────────────────────────────────────────────────────────────────────
const candidates: Candidate[] = [
  {
    name: "Sarah Chen",
    role: "Senior Frontend Engineer",
    score: 94,
    rank: 1,
    skills: ["React", "TypeScript", "GraphQL", "Node.js"],
    avatar: "SC",
    color: "#839978",
  },
  {
    name: "Marcus Lee",
    role: "Full Stack Developer",
    score: 81,
    rank: 2,
    skills: ["Vue.js", "Python", "Docker"],
    avatar: "ML",
    color: "#0ea5e9",
  },
  {
    name: "Priya Nair",
    role: "Backend Engineer",
    score: 73,
    rank: 3,
    skills: ["Go", "Kubernetes", "PostgreSQL"],
    avatar: "PN",
    color: "#9C7A7A",
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

/** Thin arc progress ring */
const ScoreRing = ({ score, color }: { score: number; color: string }) => {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;

  return (
    <svg width="52" height="52" viewBox="0 0 52 52" className="shrink-0">
      {/* track */}
      <circle cx="26" cy="26" r={r} fill="none" stroke="#e5e7eb" strokeWidth="3.5" />
      {/* fill */}
      <motion.circle
        cx="26"
        cy="26"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        strokeDashoffset={circ * 0.25}   /* start at top */
        initial={{ strokeDasharray: `0 ${circ}` }}
        animate={{ strokeDasharray: `${dash} ${circ}` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      <text
        x="26"
        y="26"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="11"
        fontWeight="700"
        fill={color}
      >
        {score}%
      </text>
    </svg>
  );
};

/** Skill pill */
const Pill = ({ label }: { label: string }) => (
  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-500 border border-gray-200">
    {label}
  </span>
);

/** Rank badge */
const RankBadge = ({ rank }: { rank: number }) => {
  const colors: Record<number, string> = {
    1: "bg-amber-50 text-amber-500 border-amber-200",
    2: "bg-slate-50 text-slate-400 border-slate-200",
    3: "bg-orange-50 text-orange-400 border-orange-200",
  };
  const labels: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${colors[rank]}`}
    >
      {labels[rank]} #{rank}
    </span>
  );
};

/** Single candidate card */
const CandidateCard = ({
  candidate,
  index,
}: {
  candidate: Candidate;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.4 + index * 0.15, ease: "easeOut" }}
    whileHover={{ y: -3, boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
    className="bg-white border border-gray-100 rounded-2xl p-4 flex items-start gap-4 shadow-sm cursor-default transition-shadow"
  >
    {/* Avatar */}
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0"
      style={{ backgroundColor: candidate.color }}
    >
      {candidate.avatar}
    </div>

    {/* Info */}
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 mb-0.5">
        <p className="text-sm font-semibold text-gray-900 truncate">{candidate.name}</p>
        <RankBadge rank={candidate.rank} />
      </div>
      <p className="text-xs text-gray-400 mb-2 truncate">{candidate.role}</p>
      <div className="flex flex-wrap gap-1">
        {candidate.skills.map((s) => (
          <Pill key={s} label={s} />
        ))}
      </div>
    </div>

    {/* Score ring */}
    <ScoreRing score={candidate.score} color={candidate.color} />
  </motion.div>
);

// ─── Header bar ──────────────────────────────────────────────────────────────
const HeaderBar = () => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.2 }}
    className="flex items-center justify-between mb-5"
  >
    <div>
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-0.5">
        Candidate Results
      </p>
      <h3 className="text-base font-bold text-gray-800">Frontend Engineer · 3 matches</h3>
    </div>

    {/* Animated "Analyzing…" pill */}
    <motion.span
      animate={{ opacity: [1, 0.4, 1] }}
      transition={{ duration: 1.8, repeat: Infinity }}
      className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
      NLP Analysis Complete
    </motion.span>
  </motion.div>
);

// ─── Main export ─────────────────────────────────────────────────────────────
/**
 * Drop-in replacement for the hero right section.
 * Usage in HeroSection:
 *
 *   import HeroRightSection from "./HeroRightSection";
 *   ...
 *   <HeroRightSection />
 */
const HeroRightSection = () => (
  <motion.div
    initial={{ opacity: 0, x: 40 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
    className="relative"
  >
    {/* Subtle glow behind the panel */}
    <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-sky-50 -z-10" />

    <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl shadow-lg p-6">
      <HeaderBar />

      <div className="space-y-3">
        {candidates.map((c, i) => (
          <CandidateCard key={c.name} candidate={c} index={i} />
        ))}
      </div>

      {/* Footer summary bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between"
      >
        <p className="text-xs text-gray-400">
          Ranked by TF-IDF · cosine similarity
        </p>
        <div className="flex -space-x-1">
          {candidates.map((c) => (
            <div
              key={c.name}
              className="w-5 h-5 rounded-full border-2 border-white text-[8px] font-bold text-white flex items-center justify-center"
              style={{ backgroundColor: c.color }}
            >
              {c.avatar[0]}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </motion.div>
);

