import { REVIEWS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-5 w-5 ${i < rating ? "text-warning-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function InitialsAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  // Deterministic color from name
  const colors = [
    "from-primary-500 to-primary-700",
    "from-secondary-500 to-secondary-700",
    "from-accent-500 to-accent-700",
  ];
  const colorIndex = name.length % colors.length;

  return (
    <div
      className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${colors[colorIndex]} text-sm font-bold text-white shadow-lg`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

export default function ReviewsBlock() {
  return (
    <section
      className="relative overflow-hidden bg-surface-dark py-20 sm:py-28"
      aria-labelledby="reviews-heading"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-primary-600/10 blur-[100px]" />
        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-secondary-500/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="reviews-heading"
          badge="Trusted by Engineering Teams"
          title="What Our Clients Say"
          subtitle="We've helped 200+ teams make their JavaScript sites fully visible to search engines."
          align="center"
          theme="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm transition-all hover:border-slate-600 hover:bg-slate-800/80 sm:p-8"
            >
              {/* Quote mark decoration */}
              <svg
                className="absolute right-6 top-6 h-10 w-10 text-slate-700/40"
                fill="currentColor"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>

              <StarRating rating={review.rating} />

              <blockquote className="mt-4">
                <p className="text-base leading-relaxed text-slate-300">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </blockquote>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-700/50 pt-5">
                <InitialsAvatar name={review.author} />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {review.author}
                  </p>
                  <p className="text-sm text-slate-400">
                    {review.role}, {review.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
