import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Thanks! Message received." });
    setForm({ name: "", email: "", message: "" });
  };

  const handleAction = () => {
    toast({ title: "Feature will be available soon." });
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground">
            Questions, feedback, or collaboration ideas — reach out.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl p-8 space-y-5"
        >
          <Input
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-xl"
            required
          />
          <Input
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="rounded-xl"
            required
          />
          <Textarea
            placeholder="Your message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="rounded-xl min-h-[120px]"
            required
          />
          <Button type="submit" className="w-full rounded-full gap-2" size="lg">
            <Send size={16} /> Send Message
          </Button>
        </motion.form>

        <div className="flex justify-center gap-4 mt-6">
          <Button variant="outline" onClick={handleAction} className="rounded-full gap-2">
            <Github size={16} /> GitHub
          </Button>
          <Button variant="outline" onClick={handleAction} className="rounded-full gap-2">
            <BookOpen size={16} /> Documentation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
