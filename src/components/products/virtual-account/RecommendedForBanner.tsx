'use client';

interface RecommendedForBannerProps {
  text: string;
  className?: string;
}

export default function RecommendedForBanner({ text, className = '' }: RecommendedForBannerProps) {
  return (
    <div className={`relative bg-[#0B3442] text-white p-4 md:p-6 rounded-lg overflow-hidden ${className}`}>
      {/* Pink Label Notch with Angled Edge */}
      <div
        className="absolute left-0 top-0 bottom-0 bg-pink-500 flex items-center justify-center px-4 md:px-6"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 100%, 0 100%)',
          width: '140px',
        }}
      >
        <span className="text-sm font-semibold whitespace-nowrap">Recommended for</span>
      </div>

      {/* Content */}
      <div className="ml-36 md:ml-44">
        <p className="text-sm md:text-base leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
