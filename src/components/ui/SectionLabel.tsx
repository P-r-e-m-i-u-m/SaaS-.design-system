import { cn } from "../../utils/cn";

interface SectionLabelProps {
  children: string;
  pulse?: boolean;
  className?: string;
}

export function SectionLabel({ children, pulse = false, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 rounded-full border border-[color:var(--accent)]/30 bg-[color:var(--accent)]/5 px-5 py-2",
        className
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full bg-[var(--accent)]",
          pulse && "animate-pulse-dot"
        )}
      />
      <span className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--accent)]">
        {children}
      </span>
    </div>
  );
}
