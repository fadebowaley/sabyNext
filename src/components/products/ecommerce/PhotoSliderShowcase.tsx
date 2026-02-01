'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

interface PhotoSliderShowcaseProps {
  title: string;
  subtitle: string;
  images: { src: string; alt: string }[];
}

export default function PhotoSliderShowcase({
  title,
  subtitle,
  images,
}: PhotoSliderShowcaseProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = 'grabbing';
    scrollContainerRef.current.style.userSelect = 'none';
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
      scrollContainerRef.current.style.userSelect = '';
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
      scrollContainerRef.current.style.userSelect = '';
    }
  };


  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const scrollAmount = 300; // Pixels to scroll per keypress

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        {/* Header Area - Centered */}
        <div className="text-center mb-8 lg:mb-10">
          {/* Title */}
          <h2 className="title-russo-h2 text-[24px] md:text-[30px] lg:text-[36px] font-bold text-gray-900 leading-[1.2] mb-3 md:mb-4">
            {title}
          </h2>

          {/* Subtitle */}
          <p className="text-[13px] md:text-[14px] lg:text-[15px] text-gray-600 leading-relaxed max-w-[720px] mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Slider Container */}
        <div
          ref={scrollContainerRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          className="overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x cursor-grab active:cursor-grabbing"
          data-scroll-container
          style={{
            scrollbarWidth: 'none', // Firefox
            msOverflowStyle: 'none', // IE/Edge
          }}
        >
          {/* Hide scrollbar for Chrome/Safari */}
          <style jsx global>{`
            [data-scroll-container]::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {/* Image Track */}
          <div className="flex gap-4 md:gap-5 lg:gap-6">
            {images.map((image, index) => {
              // Different gradient colors for each image
              const gradients = [
                'from-blue-400 to-blue-600',
                'from-purple-400 to-purple-600',
                'from-pink-400 to-pink-600',
                'from-orange-400 to-orange-600',
                'from-green-400 to-green-600',
                'from-indigo-400 to-indigo-600',
                'from-teal-400 to-teal-600',
                'from-rose-400 to-rose-600',
                'from-cyan-400 to-cyan-600',
                'from-amber-400 to-amber-600',
                'from-violet-400 to-violet-600',
                'from-emerald-400 to-emerald-600',
                'from-fuchsia-400 to-fuchsia-600',
                'from-sky-400 to-sky-600',
                'from-lime-400 to-lime-600',
              ];
              const gradient = gradients[index % gradients.length];

              return (
                <div
                  key={index}
                  className="snap-start flex-shrink-0"
                >
                  <div className={`relative w-[280px] md:w-[300px] lg:w-[320px] h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden`}>
                    {/* Gradient background placeholder - always visible */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                      <div className="text-white text-center px-4">
                        <div className="text-sm font-medium mb-1">Portrait {index + 1}</div>
                        <div className="text-xs opacity-80">{image.alt}</div>
                      </div>
                    </div>
                    {/* Image overlay - loads on top if available */}
                    <div className="absolute inset-0 z-10">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 280px, (max-width: 1024px) 300px, 320px"
                        draggable={false}
                        priority={index < 2}
                        onError={(e) => {
                          // Hide image if it fails to load, gradient will show
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
