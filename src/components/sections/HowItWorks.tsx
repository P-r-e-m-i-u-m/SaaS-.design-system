import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";

const ease = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    number: "01",
    title: "Connect your tools",
    desc: "Link GitHub, Figma, Slack, and 200+ other apps in seconds. Nucleus ingests your existing workflow and learns how your team operates.",
    visual: (
      <div className="flex items-center justify-center gap-3 flex-wrap">
        {["GH", "FG", "SL", "LN", "NT"].map((abbr, i) => (
          <div
            key={abbr}
            className="w-12 h-12 rounded-xl bg-[var(--muted)] border border-[var(--border)] flex items-center justify-center text-xs font-semibold text-[var(--muted-foreground)]"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {abbr}
          </div>
        ))}
      </div>
    ),
  },
  {
    number: "02",
    title: "Invite your team",
    desc: "Roles, permissions, and workspaces are configured automatically based on your org structure. No manual setup required.",
    visual: (
      <div className="flex flex-col gap-2">
        {["Design", "Engineering", "Product"].map((team) => (
          <div key={team} className="flex items-center gap-3 rounded-xl bg-[var(--muted)] px-4 py-3">
            <div className="w-7 h-7 rounded-full gradient-bg flex-shrink-0" />
            <span className="text-sm font-medium text-[var(--foreground)]">{team}</span>
            <div className="ml-auto flex -space-x-1.5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-5 h-5 rounded-full border border-white bg-[var(--border)]" />
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: "03",
    title: "Ship with clarity",
    desc: "Real-time dashboards, AI-powered suggestions, and automated standups surface what matters. Your team ships faster — with fewer surprises.",
    visual: (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--muted-foreground)]">Sprint velocity</span>
          <span className="text-emerald-500 font-semibold font-mono">+48%</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--muted)] overflow-hidden">
          <div className="h-full w-3/4 gradient-bg-r rounded-full" />
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--muted-foreground)]">Cycle time</span>
          <span className="text-[var(--accent)] font-semibold font-mono">2.3d</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--muted)] overflow-hidden">
          <div className="h-full w-1/2 gradient-bg-r rounded-full" />
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--muted-foreground)]">On-time delivery</span>
          <span className="text-[var(--accent)] font-semibold font-mono">94%</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--muted)] overflow-hidden">
          <div className="h-full w-[94%] gradient-bg-r rounded-full" />
        </div>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 lg:py-40 bg-[var(--muted)]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-col items-center text-center gap-5 mb-16 lg:mb-24"
        >
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="font-display text-[2.25rem] leading-[1.15] lg:text-[3.25rem] text-[var(--foreground)] max-w-[560px]">
            From setup to{" "}
            <span className="gradient-text">shipping in minutes</span>
          </h2>
          <p className="text-[var(--muted-foreground)] text-base lg:text-lg max-w-[480px] leading-relaxed">
            Three steps. No week-long onboarding. No consultants required.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[3.25rem] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)]/30 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px", amount: 0.15 }}
                transition={{ duration: 0.65, delay: i * 0.12, ease }}
                className="flex flex-col gap-6"
              >
                {/* Step badge */}
                <div className="flex items-center gap-4">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full gradient-bg shadow-accent flex-shrink-0">
                    <span className="font-mono text-xs font-medium text-white">{step.number}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="md:hidden flex-1 h-px bg-[var(--border)]" />
                  )}
                </div>

                {/* Text */}
                <div>
                  <h3 className="font-ui text-lg font-semibold text-[var(--foreground)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Visual */}
                <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5 shadow-md">
                  {step.visual}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
