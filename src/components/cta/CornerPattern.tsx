'use client';

interface CornerPatternProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

export default function CornerPattern({ position, className = '' }: CornerPatternProps) {
  const positions = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'bottom-right': 'bottom-0 right-0',
  };

  const transforms = {
    'top-left': '',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'scale-x-[-1] scale-y-[-1]',
  };

  // Pattern with varying opacity for subtle effect
  const pattern = [
    [0.4, 0.3, 0.5],
    [0.3, 0.2, 0.4],
    [0.5, 0.4, 0.3],
  ];

  return (
    <div
      className={`absolute ${positions[position]} ${transforms[position]} opacity-15 ${className}`}
      aria-hidden="true"
    >
      {/* Grid of squares pattern */}
      <div className="grid grid-cols-3 gap-1.5 p-4 md:p-6">
        {pattern.flat().map((opacity, i) => (
          <div
            key={i}
            className="w-2 h-2 md:w-2.5 md:h-2.5 bg-teal-200 rounded-sm"
            style={{
              opacity: opacity,
            }}
          />
        ))}
      </div>
    </div>
  );
}
