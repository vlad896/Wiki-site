interface SectionHeadingProps {
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h2" | "h3";
  theme?: "light" | "dark";
}

export default function SectionHeading({
  id,
  badge,
  title,
  subtitle,
  align = "left",
  as: Tag = "h2",
  theme = "light",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const isDark = theme === "dark";

  const titleColor = isDark ? "text-white" : "text-slate-900";
  const subtitleColor = isDark ? "text-slate-300" : "text-slate-600";
  const badgeBg = isDark
    ? "bg-primary-500/20 text-primary-300"
    : "bg-primary-100 text-primary-700";

  return (
    <div className={`mb-8 ${alignClass}`} id={id}>
      {badge && (
        <span
          className={`mb-3 inline-block rounded-full px-4 py-1.5 text-sm font-semibold ${badgeBg}`}
        >
          {badge}
        </span>
      )}

      {Tag === "h2" ? (
        <h2
          className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${titleColor}`}
        >
          {title}
        </h2>
      ) : (
        <h3
          className={`text-2xl font-bold tracking-tight sm:text-3xl ${titleColor}`}
        >
          {title}
        </h3>
      )}

      {subtitle && (
        <p
          className={`mt-4 text-lg leading-relaxed ${subtitleColor} ${
            align === "center" ? "mx-auto max-w-2xl" : "max-w-3xl"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
