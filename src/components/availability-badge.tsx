import { site } from "@/data/site";

/** "● Open to opportunities" — controlled by `site.availability` in src/data/site.ts. */
export function AvailabilityBadge({ className = "" }: { className?: string }) {
  if (!site.availability.open) return null;
  return (
    <p className={`inline-flex items-center gap-2.5 text-xs text-silver ${className}`}>
      <span
        aria-hidden
        className="status-dot relative block size-1.5 rounded-full bg-bone text-bone"
      />
      {site.availability.label}
    </p>
  );
}
