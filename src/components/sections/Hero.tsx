import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { SectionLabel } from "../ui/SectionLabel";

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

/* ── Abstract Hero Graphic ─────────────────────────────────────────────── */
function HeroGraphic() {
  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[460px]">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-80 h-80 rounded-full bg-[var(--accent)] opacity-[0.06] blur-[100px]" />
      </div>

      {/* Outer rotating dashed ring */}
      <div
        className="absolute w-[340px] h-[340px] rounded-full border-2 border-dashed border-[color:var(--accent)]/20 animate-rotate-slow"
        style={{ borderRadius: "50%" }}
      />
      {/* Inner rotating ring (reverse) */}
      <div
        className="absolute w-[240px] h-[240px] rounded-full border border-[color:var(--accent)]/15 animate-rotate-slow-reverse"
      />

      {/* Center orb */}
      <div className="absolute w-28 h-28 rounded-full gradient-bg flex items-center justify-center shadow-accent-lg">
        <svg className="h-10 w-10 text-white" viewBox="0 0 32 32" fill="currentColor">
          <circle cx="16" cy="16" r="5" />
          <circle cx="16" cy="16" r="11" fill="none" stroke="white" strokeWidth="2" opacity="0.5" />
          <circle cx="16" cy="16" r="15" fill="none" stroke="white" strokeWidth="1" opacity="0.25" />
        </svg>
      </div>

      {/* Floating card — top right */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-8 right-6 lg:right-0 bg-white rounded-2xl border border-[var(--border)] shadow-xl p-4 w-44"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center">
            <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 1l1.5 3.5L11 5l-2.5 2.5.5 3.5L6 9.5 3 11l.5-3.5L1 5l3.5-.5z" />
            </svg>
          </div>
          <span className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-wider">Live</span>
          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
        </div>
        <div className="text-2xl font-semibold text-[var(--foreground)] font-ui">+48%</div>
        <div className="text-xs text-[var(--muted-foreground)] mt-0.5">Team velocity</div>
        <div className="mt-3 h-1.5 w-full rounded-full bg-[var(--muted)] overflow-hidden">
          <div className="h-full w-3/4 gradient-bg-r rounded-full" />
        </div>
      </motion.div>

      {/* Floating card — bottom left */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-2 lg:-left-4 bg-white rounded-2xl border border-[var(--border)] shadow-xl p-4 w-48"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg bg-[var(--muted)] flex items-center justify-center">
            <svg className="w-4 h-4 text-[var(--accent)]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="3" width="12" height="10" rx="2" />
              <path d="M5 7h6M5 10h4" />
            </svg>
          </div>
          <div>
            <div className="text-xs font-semibold text-[var(--foreground)]">Sprint closed</div>
            <div className="text-[10px] text-[var(--muted-foreground)]">2 min ago</div>
          </div>
        </div>
        <div className="flex gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="flex-1 h-5 rounded-sm"
              style={{
                background: i < 4 ? "linear-gradient(135deg, var(--accent), var(--accent-secondary))" : "var(--muted)",
                opacity: i < 4 ? 1 : 0.5,
              }}
            />
          ))}
        </div>
        <div className="text-[10px] text-[var(--muted-foreground)] mt-1.5">24 of 30 tasks done</div>
      </motion.div>

      {/* Decorative corner block */}
      <div className="absolute bottom-4 right-4 w-10 h-10 gradient-bg rounded-lg shadow-accent opacity-80" />
      {/* Dot grid decoration */}
      <div className="absolute top-4 left-4 grid grid-cols-4 gap-2">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[var(--accent)] opacity-20" />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,82,255,0.06)_0%,transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-6 items-center">
          {/* Left: copy */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-6"
          >
            <motion.div variants={fadeUp}>
              <SectionLabel pulse>Now in public beta</SectionLabel>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display text-[2.75rem] leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-[5.25rem] text-[var(--foreground)]"
            >
              The workspace that{" "}
              <span className="relative inline-block">
                <span className="gradient-text">thinks ahead</span>
                <span
                  className="absolute -bottom-1 left-0 h-3 w-full rounded-sm pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(0,82,255,0.12), rgba(77,124,255,0.07))",
                  }}
                />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-[var(--muted-foreground)] text-base lg:text-lg leading-relaxed max-w-[480px]"
            >
              Nucleus brings your team's thinking, planning, and execution into a single, beautifully designed surface. Less switching. More shipping.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button variant="primary" size="lg" arrow>
                Start for free
              </Button>
              <Button variant="secondary" size="lg">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="8" cy="8" r="6.5" />
                  <path d="M6 5.5l5 2.5-5 2.5V5.5z" fill="currentColor" strokeWidth="0" />
                </svg>
                Watch demo
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-4 pt-2">
              {/* Avatar stack */}
              <div className="flex -space-x-2">
                {["#6366f1","#ec4899","#f59e0b","#10b981"].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold"
                    style={{ background: color }}
                  >
                    {["J","M","A","K"][i]}
                  </div>
                ))}
              </div>
              <div className="text-sm text-[var(--muted-foreground)]">
                <span className="font-semibold text-[var(--foreground)]">2,400+</span> teams already on board
              </div>
            </motion.div>
          </motion.div>

          {/* Right: graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="hidden lg:block relative"
          >
            <HeroGraphic />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
