import { site } from "@/data/site";

/** "● Open to opportunities" — controlled by `site.availability` in src/data/site.ts. */
export function AvailabilityBadge({ className = "" }: { className?: string }) {
  if (!site.availability.open) return null;
  return (
    <p
      className={`inline-flex items-center gap-2.5 border border-dashed border-rule-strong bg-card/70 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-graphite ${className}`}
    >
      <span
        aria-hidden
        className="status-dot relative block size-1.5 rounded-full bg-[#2f8a4c] text-[#2f8a4c]"
      />
      {site.availability.label}
    </p>
  );
}
