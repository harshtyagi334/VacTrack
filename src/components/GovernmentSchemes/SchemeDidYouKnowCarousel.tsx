import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Pause, Play, ArrowRight, Lightbulb } from 'lucide-react';
import { DID_YOU_KNOW_FACTS, DidYouKnowFact } from '../../data/governmentSchemesData';

interface SchemeDidYouKnowCarouselProps {
  onSelectScheme?: (schemeId: string) => void;
}

export function SchemeDidYouKnowCarousel({ onSelectScheme }: SchemeDidYouKnowCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const factsCount = DID_YOU_KNOW_FACTS.length;

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % factsCount);
      }, 5500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, factsCount]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + factsCount) % factsCount);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % factsCount);
  };

  const currentFact = DID_YOU_KNOW_FACTS[currentIndex];

  return (
    <div 
      className="bg-white rounded-3xl border-2 border-[#DCEAF0] p-5 sm:p-7 shadow-xs relative overflow-hidden transition-all hover:border-[#38BDF8]/60"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Government Health Benefits Quick Discovery"
    >
      {/* Top Background Gradient Aura */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#38BDF8]/10 via-[#0D9488]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Header with Tag & Autoplay Controls */}
      <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[#DCEAF0]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-[#FEF7EC] text-[#D97706] border border-[#FDE68A] flex items-center justify-center shrink-0">
            <Lightbulb size={16} />
          </div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#183B56]">
            Did You Know? <span className="text-[#0D9488] font-normal">• Public Healthcare Insights</span>
          </span>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            className="w-7 h-7 rounded-lg bg-[#F0F9FF] hover:bg-[#DCEAF0] text-[#183B56] flex items-center justify-center text-xs transition-colors cursor-pointer"
            title={isPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
            aria-label={isPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
          >
            {isPaused ? <Play size={12} className="text-[#047857]" /> : <Pause size={12} className="text-[#688091]" />}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            className="w-7 h-7 rounded-lg bg-[#F0F9FF] hover:bg-[#DCEAF0] text-[#183B56] flex items-center justify-center text-xs transition-colors cursor-pointer"
            aria-label="Previous insight"
          >
            <ChevronLeft size={14} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="w-7 h-7 rounded-lg bg-[#F0F9FF] hover:bg-[#DCEAF0] text-[#183B56] flex items-center justify-center text-xs transition-colors cursor-pointer"
            aria-label="Next insight"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Main Slide Content */}
      <div className="grid md:grid-cols-12 gap-5 items-center">
        {/* Left Stat Callout */}
        {currentFact.statNumber && (
          <div className="md:col-span-4 bg-[#F0F9FF] p-4 sm:p-5 rounded-2xl border border-[#DCEAF0] flex flex-col justify-center text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8399A8]">
              {currentFact.statLabel || 'Guaranteed Benefit'}
            </span>
            <div className="text-2xl sm:text-3xl font-heading font-black text-[#0D9488] mt-0.5">
              {currentFact.statNumber}
            </div>
            <span className="text-[11px] font-bold text-[#183B56] mt-1 flex items-center gap-1">
              <Sparkles size={13} className="text-[#38BDF8]" /> {currentFact.tag}
            </span>
          </div>
        )}

        {/* Right Description & Action */}
        <div className={`${currentFact.statNumber ? 'md:col-span-8' : 'md:col-span-12'} space-y-2.5`}>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#FEF3F2] text-[#0D9488] border border-[#FECDCA]">
            Fact {currentIndex + 1} of {factsCount}
          </div>

          <h4 className="text-base sm:text-lg font-heading font-extrabold text-[#183B56] leading-snug">
            {currentFact.title}
          </h4>

          <p className="text-xs sm:text-sm text-[#496477] leading-relaxed">
            {currentFact.description}
          </p>

          {currentFact.targetSchemeId && onSelectScheme && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectScheme(currentFact.targetSchemeId!)}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0D9488] hover:text-[#0F766E] transition-colors cursor-pointer group"
              >
                <span>{currentFact.actionText}</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Progress Dots Indicator */}
      <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#DCEAF0] text-[11px] text-[#8399A8]">
        <div className="flex items-center gap-1.5">
          {DID_YOU_KNOW_FACTS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentIndex === idx 
                  ? 'w-6 bg-[#0D9488]' 
                  : 'w-2 bg-[#DCEAF0] hover:bg-[#DCEAF0]'
              }`}
              aria-label={`Jump to slide ${idx + 1}`}
            />
          ))}
        </div>

        <span className="text-[11px] font-medium hidden sm:inline">
          Auto-rotates every 5 seconds • Hover to pause
        </span>
      </div>
    </div>
  );
}
