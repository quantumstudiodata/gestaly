import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="var(--primary)" />
        <path
          d="M21.5 11.2A7 7 0 1 0 23 16h-6.5"
          fill="none"
          stroke="var(--primary-ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="23" cy="9" r="2" fill="var(--amber)" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight">Gestaly</span>
    </span>
  );
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: BtnProps) {
  const base =
    "inline-flex h-11 items-center justify-center rounded-[10px] px-5 text-[15px] font-medium transition-colors duration-150";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-ink hover:bg-primary-hover"
      : "border border-line bg-surface text-ink hover:border-ink-soft";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-sm font-medium text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold leading-[1.1] sm:text-[44px]">{title}</h2>
      {lead && <p className="mt-4 text-lg text-ink-soft">{lead}</p>}
    </div>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true">
      <path
        d="M5 10.5l3 3 7-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
