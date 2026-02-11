import Button from "./Button";

interface CTABannerProps {
  headline: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "gradient" | "dark" | "light";
}

const variantStyles: Record<NonNullable<CTABannerProps["variant"]>, string> = {
  gradient: "bg-gradient-to-r from-primary-600 via-primary-700 to-secondary-600 text-white",
  dark: "bg-surface-dark text-white",
  light: "bg-primary-50 text-slate-900 border border-primary-200",
};

export default function CTABanner({
  headline,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  variant = "gradient",
}: CTABannerProps) {
  return (
    <aside
      className={`relative overflow-hidden rounded-2xl px-6 py-10 sm:px-12 sm:py-14 ${variantStyles[variant]}`}
      role="complementary"
      aria-label="Call to action"
    >
      {/* Decorative background elements */}
      {variant !== "light" && (
        <>
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full bg-white/5"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-white/5"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h3
          className={`text-2xl font-bold sm:text-3xl ${
            variant === "light" ? "text-slate-900" : "text-white"
          }`}
        >
          {headline}
        </h3>

        {description && (
          <p
            className={`mt-3 text-base sm:text-lg ${
              variant === "light" ? "text-slate-600" : "text-white/80"
            }`}
          >
            {description}
          </p>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            href={primaryHref}
            variant={variant === "light" ? "primary" : "secondary"}
            size="lg"
          >
            {primaryLabel}
          </Button>

          {secondaryLabel && secondaryHref && (
            <Button
              href={secondaryHref}
              variant={variant === "light" ? "outline" : "ghost"}
              size="lg"
              className={variant !== "light" ? "text-white hover:text-white hover:bg-white/10 border-2 border-white/30" : ""}
            >
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}
