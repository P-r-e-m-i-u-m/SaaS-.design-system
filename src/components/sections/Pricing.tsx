import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { Button } from "../ui/Button";
import { cn } from "../../utils/cn";

const ease = [0.16, 1, 0.3, 1] as const;

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    desc: "For solo founders and small teams just getting started.",
    cta: "Get started free",
    featured: false,
    features: [
      "Up to 5 members",
      "3 active projects",
      "Basic analytics",
      "7-day history",
      "Email support",
    ],
  },
  {
    name: "Pro",
    price: "$28",
    period: "/ seat / mo",
    desc: "For growing teams who ship weekly and need full velocity.",
    cta: "Start free trial",
    featured: true,
    features: [
      "Unlimited members",
      "Unlimited projects",
      "Advanced analytics",
      "90-day history",
      "AI suggestions",
      "Priority support",
      "Custom integrations",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large organizations with compliance and security needs.",
    cta: "Talk to sales",
    featured: false,
    features: [
      "Everything in Pro",
      "SSO & SAML",
      "Audit logs",
      "SLA guarantee",
      "Dedicated CSM",
      "Custom contracts",
    ],
  },
];

function CheckIcon() {
  return (
    <svg className="h-4 w-4 text-[var(--accent)] flex-shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 4L6.5 11 3 7.5" />
    </svg>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="py-28 lg:py-40 bg-[var(--background)]">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-col items-center text-center gap-5 mb-14 lg:mb-20"
        >
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="font-display text-[2.25rem] leading-[1.15] lg:text-[3.25rem] text-[var(--foreground)] max-w-[520px]">
            Simple pricing,{" "}
            <span className="gradient-text">serious results</span>
          </h2>
          <p className="text-[var(--muted-foreground)] text-base lg:text-lg max-w-[440px] leading-relaxed">
            No hidden fees. No seat minimums. Cancel anytime. Try Pro free for 14 days.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map((plan, i) => {
            if (plan.featured) {
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, delay: i * 0.1, ease }}
                  className="relative md:-translate-y-4"
                >
                  {/* Gradient border wrapper */}
                  <div className="rounded-2xl gradient-bg p-[2px] shadow-accent-lg">
                    <div className="rounded-[14px] bg-[var(--card)] p-7 lg:p-8 h-full flex flex-col">
                      {/* Featured badge */}
                      <div className="mb-5 self-start inline-flex items-center gap-2 rounded-full px-3 py-1 gradient-bg">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-white">Most popular</span>
                      </div>

                      <div className="mb-1 font-ui text-sm font-semibold text-[var(--accent)]">{plan.name}</div>
                      <div className="flex items-end gap-1 mb-2">
                        <span className="font-display text-5xl text-[var(--foreground)]">{plan.price}</span>
                        {plan.period && <span className="text-sm text-[var(--muted-foreground)] mb-2">{plan.period}</span>}
                      </div>
                      <p className="text-sm text-[var(--muted-foreground)] mb-6 leading-relaxed">{plan.desc}</p>

                      <Button variant="primary" size="md" arrow className="w-full mb-6">{plan.cta}</Button>

                      <ul className="flex flex-col gap-3">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-center gap-3 text-sm text-[var(--foreground)]">
                            <CheckIcon />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-7 lg:p-8 flex flex-col shadow-md"
              >
                <div className="mb-1 font-ui text-sm font-semibold text-[var(--muted-foreground)]">{plan.name}</div>
                <div className="flex items-end gap-1 mb-2">
                  <span className="font-display text-5xl text-[var(--foreground)]">{plan.price}</span>
                  {plan.period && <span className="text-sm text-[var(--muted-foreground)] mb-2">{plan.period}</span>}
                </div>
                <p className="text-sm text-[var(--muted-foreground)] mb-6 leading-relaxed">{plan.desc}</p>

                <Button variant="secondary" size="md" className={cn("w-full mb-6")}>{plan.cta}</Button>

                <ul className="flex flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-[var(--muted-foreground)]">
                      <CheckIcon />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
