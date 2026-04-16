import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";

const ease = [0.16, 1, 0.3, 1] as const;

const features = [
  {
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18" />
      </svg>
    ),
    title: "Adaptive Workspaces",
    desc: "Every team member gets a surface that reshapes itself around their role — no configuration required. It just knows.",
    tag: "Core",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: "Real-Time Intelligence",
    desc: "Surface blockers, dependencies, and opportunities as they emerge — not after the standup.",
    tag: "AI",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "Shared Context Engine",
    desc: "One thread of truth for every project. Decisions, docs, and discussions — always connected, never lost.",
    tag: "Collaboration",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Velocity Metrics",
    desc: "See how your team actually moves — not just how they report. Live burndown, cycle time, throughput.",
    tag: "Analytics",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    title: "Enterprise Security",
    desc: "SOC 2 Type II, SSO, granular permissions, and audit logs. Security that doesn't get in the way.",
    tag: "Security",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
      </svg>
    ),
    title: "200+ Integrations",
    desc: "GitHub, Figma, Slack, Linear, Notion — Nucleus speaks every tool your team already loves.",
    tag: "Ecosystem",
  },
];

export function Features() {
  return (
    <section id="features" className="py-28 lg:py-40 bg-[var(--background)]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-col items-center text-center gap-5 mb-16 lg:mb-20"
        >
          <SectionLabel>Features</SectionLabel>
          <h2 className="font-display text-[2.25rem] leading-[1.15] lg:text-[3.25rem] text-[var(--foreground)] max-w-[600px]">
            Built for teams who{" "}
            <span className="gradient-text">refuse to slow down</span>
          </h2>
          <p className="text-[var(--muted-foreground)] text-base lg:text-lg max-w-[520px] leading-relaxed">
            Every feature is designed to get out of your way — and surface exactly what you need, when you need it.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px", amount: 0.15 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease }}
              className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card)] p-7 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-default overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-[color:var(--accent)]/[0.03] to-transparent rounded-2xl" />

              {/* Tag */}
              <div className="mb-5 flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-bg shadow-accent">
                  {f.icon}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted-foreground)] bg-[var(--muted)] px-2 py-1 rounded-full">
                  {f.tag}
                </span>
              </div>

              <h3 className="font-ui text-base font-semibold tracking-tight text-[var(--foreground)] mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                {f.desc}
              </p>

              {/* Corner accent line */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full gradient-bg-r transition-all duration-500 rounded-bl-2xl" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
