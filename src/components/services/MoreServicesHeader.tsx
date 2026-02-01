'use client';

interface MoreServicesHeaderProps {
  className?: string;
}

export default function MoreServicesHeader({ className = '' }: MoreServicesHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <div className="flex items-center gap-4">
        <span className="text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
          MORE SERVICES
        </span>
        <div className="flex-1 h-[1px] bg-gray-300"></div>
      </div>
    </div>
  );
}
