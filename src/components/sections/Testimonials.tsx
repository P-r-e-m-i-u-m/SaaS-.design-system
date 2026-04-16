import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";

const ease = [0.16, 1, 0.3, 1] as const;

const testimonials = [
  {
    quote: "Nucleus completely rewired how our product team thinks. We went from weekly planning chaos to daily shipping clarity in three weeks. It's the most impactful tool we've added in two years.",
    author: "Sarah Chen",
    role: "VP of Product, Forma Labs",
    initials: "SC",
    color: "#6366f1",
    featured: false,
  },
  {
    quote: "I've tried every project tool on the market. Nothing comes close to the level of thoughtfulness in Nucleus. It feels like it was designed by engineers who actually manage engineers.",
    author: "Marcus Reid",
    role: "Engineering Lead, Draftbit",
    initials: "MR",
    color: "#0052FF",
    featured: true,
  },
  {
    quote: "The AI suggestions felt gimmicky at first. Then it flagged a dependency we missed that would have delayed our launch by two weeks. Now our whole team trusts it completely.",
    author: "Alicia Torres",
    role: "CTO, Meridian Health",
    initials: "AT",
    color: "#f59e0b",
    featured: false,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 lg:py-40 bg-[var(--muted)]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-col items-center text-center gap-5 mb-16 lg:mb-20"
        >
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="font-display text-[2.25rem] leading-[1.15] lg:text-[3.25rem] text-[var(--foreground)] max-w-[540px]">
            Teams that{" "}
            <span className="gradient-text">love shipping</span>{" "}
            with Nucleus
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.author}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px", amount: 0.15 }}
              transition={{ duration: 0.65, delay: i * 0.1, ease }}
              className={
                t.featured
                  ? "md:translate-y-6 relative"
                  : ""
              }
            >
              <div
                className={`relative rounded-2xl bg-[var(--card)] p-7 lg:p-8 shadow-md border flex flex-col gap-5 overflow-hidden
                  ${t.featured ? "border-[color:var(--accent)]/30 shadow-accent" : "border-[var(--border)]"}`}
              >
                {/* Accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{
                    background: t.featured
                      ? "linear-gradient(to right, var(--accent), var(--accent-secondary))"
                      : `${t.color}33`,
                  }}
                />

                {/* Large quote mark */}
                <div
                  className="font-display text-[5rem] leading-none select-none -mb-4 -mt-2"
                  style={{ color: t.featured ? "var(--accent)" : t.color, opacity: 0.12 }}
                  aria-hidden
                >
                  "
                </div>

                <blockquote className="text-sm lg:text-base text-[var(--foreground)] leading-relaxed">
                  {t.quote}
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-[var(--border)]">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
                    style={{ background: t.featured ? "linear-gradient(135deg, var(--accent), var(--accent-secondary))" : t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--foreground)]">{t.author}</div>
                    <div className="text-xs text-[var(--muted-foreground)]">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
