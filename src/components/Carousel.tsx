import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export default function Carousel({ children, title, subtitle }: CarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(true);

  const checkScrollLimits = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setShowLeftBtn(scrollLeft > 10);
      setShowRightBtn(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollLimits);
      // Run once on load/resize
      checkScrollLimits();
      window.addEventListener('resize', checkScrollLimits);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScrollLimits);
      window.removeEventListener('resize', checkScrollLimits);
    };
  }, [children]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const { scrollLeft, clientWidth } = containerRef.current;
      const scrollAmount = clientWidth * 0.75;
      containerRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative w-full group py-4">
      {/* Title */}
      {(title || subtitle) && (
        <div className="flex flex-col mb-4 px-6 md:px-12">
          {title && (
            <h2 className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-anime-primary to-anime-secondary rounded-full" />
              {title}
            </h2>
          )}
          {subtitle && <p className="text-xs text-neutral-400 mt-1">{subtitle}</p>}
        </div>
      )}

      {/* Slide Container Wrapper */}
      <div className="relative px-6 md:px-12">
        {/* Left Arrow Button */}
        {showLeftBtn && (
          <button
            onClick={() => handleScroll('left')}
            className="absolute left-10 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-950/80 border border-white/10 hover:border-anime-primary text-neutral-300 hover:text-white flex items-center justify-center backdrop-blur-md shadow-2xl z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Right Arrow Button */}
        {showRightBtn && (
          <button
            onClick={() => handleScroll('right')}
            className="absolute right-10 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-950/80 border border-white/10 hover:border-anime-primary text-neutral-300 hover:text-white flex items-center justify-center backdrop-blur-md shadow-2xl z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        {/* Scrollable Element */}
        <div
          ref={containerRef}
          className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar scroll-smooth py-2 px-1 snap-x snap-mandatory"
        >
          {children}
        </div>
        
        {/* Fade Edge Indicators */}
        <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-[#030712] to-transparent pointer-events-none z-10 opacity-70" />
        <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-[#030712] to-transparent pointer-events-none z-10 opacity-70" />
      </div>
    </div>
  );
}
