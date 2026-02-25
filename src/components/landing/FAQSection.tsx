import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is ConstiQuest fully functional?",
    a: "ConstiQuest is an academic prototype. The UI demonstrates the intended user experience, while NLP processing features are under active development.",
  },
  {
    q: "What resume formats are supported?",
    a: "The planned system will support PDF, DOCX, and plain text formats for resume uploads.",
  },
  {
    q: "How does the ranking algorithm work?",
    a: "Resumes are parsed and compared against the job description using NLP techniques like TF-IDF and semantic similarity to generate relevance scores.",
  },
  {
    q: "How accurate are the match scores?",
    a: "Accuracy depends on the NLP models used. The system is designed for iterative improvement as more sophisticated models are integrated.",
  },
  {
    q: "Will uploaded data be stored?",
    a: "In the current prototype, no data is persisted. Future versions may include optional storage with proper data handling policies.",
  },
  {
    q: "What are the planned improvements?",
    a: "Future enhancements include advanced NLP models, multi-language support, detailed candidate analytics, and a collaborative review interface.",
  },
];

const FAQSection = () => (
  <section id="faq" className="py-24">
    <div className="container mx-auto px-4 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-12"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Frequently Asked Questions
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card border border-border rounded-2xl px-6 data-[state=open]:shadow-sm transition-shadow"
            >
              <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQSection;
