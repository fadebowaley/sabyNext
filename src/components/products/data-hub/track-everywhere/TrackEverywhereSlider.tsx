'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

interface TrackEverywhereSliderProps {
  title: string;
  subtitle: string;
  images: { src: string; alt: string }[];
}

export default function TrackEverywhereSlider({
  title,
  subtitle,
  images,
}: TrackEverywhereSliderProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Pointer event handlers for drag/swipe
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = 'grabbing';
    scrollContainerRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed multiplier
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
      scrollContainerRef.current.releasePointerCapture(e.pointerId);
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    // Get the width of one image card (including gap)
    const firstChild = container.querySelector('.snap-start') as HTMLElement;
    if (!firstChild) return;

    const childWidth = firstChild.offsetWidth;
    const gap = 18; // gap-x-[18px]
    const scrollAmount = childWidth + gap;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        {/* Header Area - Centered */}
        <div className="text-center mb-10 md:mb-12 lg:mb-14">
          {/* Title with highlight bar */}
          <h2 className="title-russo-h2 text-[24px] md:text-[32px] lg:text-[36px] font-bold text-gray-900 leading-[1.2] mb-3 md:mb-4">
            <span className="relative inline-block">
              <span className="relative z-10">Track</span>
              <span className="absolute bottom-1 left-0 right-0 h-2.5 bg-gradient-to-r from-orange-400 to-pink-400 opacity-60 -z-0"></span>
            </span>
            <span className="ml-2">everywhere anywhere</span>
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
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x cursor-grab active:cursor-grabbing scrollbar-hide"
          aria-label="Photo slider showcasing teams using Saby Data Hub"
          style={{
            scrollbarWidth: 'none', // Firefox
            msOverflowStyle: 'none', // IE/Edge
          }}
        >
          {/* Hide scrollbar for Chrome/Safari */}
          <style jsx global>{`
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {/* Image Track */}
          <div className="flex gap-x-[18px]">
            {images.map((image, index) => (
              <div
                key={index}
                className="snap-start flex-shrink-0"
              >
                <div className="relative w-[280px] md:w-[300px] lg:w-[320px] h-[320px] md:h-[400px] lg:h-[480px] rounded-[2px] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 300px, 320px"
                    priority={index < 2}
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
