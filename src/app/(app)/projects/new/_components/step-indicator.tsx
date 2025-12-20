interface Step {
  number: number;
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          {/* Step circle and label */}
          <div className="flex flex-col items-center">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                step.number === currentStep
                  ? "bg-[#2563eb] text-white"
                  : step.number < currentStep
                    ? "bg-[#2563eb] text-white"
                    : "bg-[#e2e8f0] text-[#64748b]"
              }`}
            >
              {step.number < currentStep ? (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                step.number
              )}
            </div>
            <span
              className={`mt-1 text-xs ${
                step.number === currentStep ? "font-medium text-[#1e293b]" : "text-[#64748b]"
              }`}
            >
              {step.label}
            </span>
          </div>

          {/* Connector line */}
          {index < steps.length - 1 && (
            <div
              className={`mx-3 h-0.5 w-12 ${
                step.number < currentStep ? "bg-[#2563eb]" : "bg-[#e2e8f0]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
