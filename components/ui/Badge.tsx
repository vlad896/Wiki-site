type BadgeVariant = "excellent" | "neutral" | "low";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  excellent:
    "bg-accent-500/10 text-accent-600 border-accent-500/20",
  neutral:
    "bg-warning-400/10 text-warning-500 border-warning-400/20",
  low:
    "bg-danger-500/10 text-danger-600 border-danger-500/20",
};

const variantIcons: Record<BadgeVariant, string> = {
  excellent: "\u2705",
  neutral: "\u26A0\uFE0F",
  low: "\u274C",
};

export default function Badge({ variant, children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${variantStyles[variant]} ${className}`}
      role="status"
    >
      <span aria-hidden="true">{variantIcons[variant]}</span>
      {children}
    </span>
  );
}
