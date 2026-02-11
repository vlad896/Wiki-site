interface Step {
  number: number;
  title: string;
  description: string;
}

interface StepIndicatorProps {
  steps: Step[];
  className?: string;
}

export default function StepIndicator({ steps, className = "" }: StepIndicatorProps) {
  return (
    <div
      className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
      role="list"
      aria-label="Process steps"
    >
      {steps.map((step, index) => (
        <div
          key={step.number}
          className="group relative flex flex-col items-center text-center"
          role="listitem"
        >
          {/* Connector line */}
          {index < steps.length - 1 && (
            <div
              className="absolute left-[calc(50%+32px)] top-8 hidden h-0.5 w-[calc(100%-64px)] bg-gradient-to-r from-primary-400 to-primary-200 lg:block"
              aria-hidden="true"
            />
          )}

          {/* Step number circle */}
          <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-xl font-bold text-white shadow-lg shadow-primary-500/30 transition-transform group-hover:scale-110">
            {step.number}
          </div>

          {/* Text */}
          <h4 className="mt-4 text-lg font-semibold text-slate-900">
            {step.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}
