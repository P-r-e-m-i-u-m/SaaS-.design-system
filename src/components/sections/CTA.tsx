import { motion } from "framer-motion";
import { Button } from "../ui/Button";

const ease = [0.16, 1, 0.3, 1] as const;

export function CTA() {
  return (
    <section className="py-28 lg:py-40 relative overflow-hidden bg-[var(--foreground)]">
      {/* Dot texture */}
      <div className="absolute inset-0 dot-pattern" />

      {/* Radial glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[var(--accent)] opacity-[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[var(--accent-secondary)] opacity-[0.08] blur-[120px]" />

      {/* Decorative rotating ring */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-dashed border-white/5 animate-rotate-slow" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-col items-center gap-7"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse-dot" />
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-white/60">Start today</span>
          </div>

          <h2 className="font-display text-[2.25rem] leading-[1.1] lg:text-[3.75rem] text-white">
            Your team's best work{" "}
            <span className="gradient-text">starts here</span>
          </h2>

          <p className="text-base lg:text-lg text-white/50 max-w-[440px] leading-relaxed">
            Join 2,400+ teams who've made the switch. 14-day free trial, no credit card required.
          </p>

          {/* Email input row */}
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <input
              type="email"
              placeholder="Enter your work email"
              className="flex-1 h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--foreground)] transition-all"
            />
            <Button variant="primary" size="md" arrow className="sm:flex-shrink-0">
              Get started
            </Button>
          </div>

          <p className="text-xs text-white/30 font-mono tracking-wider uppercase">
            Free 14-day trial · No credit card · Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
