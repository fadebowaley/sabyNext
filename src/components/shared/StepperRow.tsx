'use client';

interface StepperRowProps {
  steps: string[];
  activeStep?: number;
  className?: string;
}

export default function StepperRow({ steps, activeStep, className = '' }: StepperRowProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Connecting Line */}
      <div className="absolute left-0 right-0 top-[10px] h-px bg-black/10" />

      {/* Steps */}
      <div className="relative flex items-start justify-between">
        {steps.map((step, index) => {
          const isActive = activeStep !== undefined && index === activeStep;
          return (
            <div key={index} className="flex flex-col items-center gap-2 flex-1">
              {/* Step Dot */}
              <div
                className={`relative w-2.5 h-2.5 rounded-full border transition-colors ${
                  isActive
                    ? 'bg-pink-500 border-pink-500'
                    : 'bg-gray-300 border-gray-400'
                }`}
              />

              {/* Step Label */}
              <span
                className={`text-[13px] md:text-[14px] font-medium text-center leading-tight ${
                  isActive ? 'text-gray-900' : 'text-gray-500'
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
