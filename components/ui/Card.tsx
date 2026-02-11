interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "elevated" | "bordered" | "dark" | "gradient";
  padding?: "sm" | "md" | "lg";
}

const variantStyles: Record<NonNullable<CardProps["variant"]>, string> = {
  default: "bg-white border border-slate-200",
  elevated: "bg-white shadow-xl shadow-slate-200/50 border border-slate-100",
  bordered: "bg-white border-2 border-primary-200",
  dark: "bg-surface-dark text-white border border-slate-700",
  gradient:
    "bg-gradient-to-br from-primary-600 to-secondary-600 text-white border-0",
};

const paddingStyles: Record<NonNullable<CardProps["padding"]>, string> = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export default function Card({
  children,
  className = "",
  variant = "default",
  padding = "md",
}: CardProps) {
  return (
    <div
      className={`rounded-2xl ${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
