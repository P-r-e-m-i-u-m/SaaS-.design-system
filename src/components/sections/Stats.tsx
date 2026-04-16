import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  { value: "48%", label: "Faster delivery", sub: "vs. legacy tools" },
  { value: "2,400+", label: "Teams shipping", sub: "across 60+ countries" },
  { value: "99.97%", label: "Uptime SLA", sub: "enterprise-grade reliability" },
  { value: "4.9★", label: "User rating", sub: "across 1,800+ reviews" },
];

export function Stats() {
  return (
    <section className="relative bg-[var(--foreground)] py-20 overflow-hidden dot-pattern">
      {/* Accent glow corners */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-64 h-64 rounded-full bg-[var(--accent)] opacity-[0.06] blur-[80px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-64 h-64 rounded-full bg-[var(--accent-secondary)] opacity-[0.06] blur-[80px]" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease }}
              className="relative px-6 py-8 lg:px-8 lg:py-10 text-center group"
            >
              {/* Vertical divider (not on last) */}
              {i < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/4 h-1/2 w-px bg-white/10" />
              )}
              {/* Horizontal dividers on mobile */}
              {i < 2 && (
                <div className="lg:hidden absolute bottom-0 left-4 right-4 h-px bg-white/10" />
              )}

              <div
                className="text-4xl lg:text-5xl font-display gradient-text mb-2 tracking-tight"
              >
                {s.value}
              </div>
              <div className="text-sm font-semibold text-white/90 mb-1">{s.label}</div>
              <div className="text-xs text-white/40 font-mono uppercase tracking-wider">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
