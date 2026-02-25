import { motion } from "framer-motion";
import { FileText, Search, Loader2, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const candidates = [
  { name: "Sarah Chen", score: 92, file: "resume_chen.pdf" },
  { name: "Alex Kumar", score: 87, file: "resume_kumar.pdf" },
  { name: "Maria Lopez", score: 74, file: "resume_lopez.pdf" },
  { name: "James Park", score: 68, file: "resume_park.pdf" },
];

const FeatureSection = () => {
  const handleTry = () => {
    toast({ title: "Feature will be available soon." });
  };

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Resume Screening & Ranking
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A unified interface for uploading, analyzing, and ranking candidate resumes.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Left: Input side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {/* Resume uploads */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText size={18} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">Uploaded Resumes</span>
              </div>
              <div className="space-y-2">
                {["resume_chen.pdf", "resume_kumar.pdf", "resume_lopez.pdf", "resume_park.pdf"].map((f) => (
                  <div key={f} className="flex items-center gap-3 bg-muted/50 rounded-lg px-3 py-2.5">
                    <FileText size={14} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Job description */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Search size={18} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">Job Description</span>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground leading-relaxed">
                "Looking for a frontend engineer with 3+ years of experience in React, TypeScript, and modern CSS frameworks…"
              </div>
            </div>

            {/* Processing indicator */}
            <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 size={18} className="text-primary" />
              </motion.div>
              <span className="text-sm text-muted-foreground">Analyzing resumes with NLP…</span>
            </div>
          </motion.div>

          {/* Right: Output side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Award size={18} className="text-primary" />
              <span className="text-sm font-semibold text-foreground">Ranked Candidates</span>
            </div>
            <div className="space-y-3">
              {candidates.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center justify-between bg-muted/40 rounded-xl px-4 py-3 hover:bg-muted/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                      #{i + 1}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-foreground">{c.name}</div>
                      <div className="text-xs text-muted-foreground">{c.file}</div>
                    </div>
                  </div>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                    c.score >= 85
                      ? "bg-primary/15 text-primary"
                      : "bg-secondary/50 text-secondary-foreground"
                  }`}>
                    {c.score}%
                  </span>
                </motion.div>
              ))}
            </div>

            <Button onClick={handleTry} className="w-full mt-6 rounded-full" size="lg">
              Try Feature
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
