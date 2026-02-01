'use client';

interface PlanCardProps {
  id: number;
  label: string;
  title: string;
  description: string;
  metric: string;
  value: string;
  backgroundColor: string;
  labelColor: string;
  textColor: 'white' | 'black';
}

export default function PlanCard({
  label,
  title,
  description,
  metric,
  value,
  backgroundColor,
  labelColor,
  textColor
}: PlanCardProps) {
  return (
    <div 
      className="rounded-[15px] p-6 relative overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
      style={{ backgroundColor }}
    >
      {/* Label */}
      <div className="mb-4">
        <span 
          className="text-xs font-medium"
          style={{ color: labelColor }}
        >
          {label}
        </span>
      </div>

      {/* Title */}
      <h3 
        className="title-russo-h3 text-xl font-bold mb-3"
        style={{ color: textColor }}
      >
        {title}
      </h3>

      {/* Description */}
      <p 
        className="text-sm mb-6 leading-relaxed"
        style={{ color: textColor }}
      >
        {description}
      </p>

      {/* Metric and Value */}
      <div className="mb-6">
        <div 
          className="text-xs mb-1"
          style={{ color: textColor }}
        >
          {metric}
        </div>
        <div 
          className="text-3xl font-bold"
          style={{ color: textColor }}
        >
          {value}
        </div>
      </div>

      {/* Action Button */}
      <button 
        className="absolute bottom-4 right-4 w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
        style={{ backgroundColor: '#000000' }}
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
