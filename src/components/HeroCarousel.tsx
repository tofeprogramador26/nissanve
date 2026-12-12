import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_CREDENTIALS, HERO_SLIDES, type SegmentKey } from '../data/nissanData';

interface HeroCarouselProps {
  onQuoteModel: (modelId: string) => void;
  onExploreSegment: (segment: SegmentKey) => void;
}

export function HeroCarousel({ onQuoteModel, onExploreSegment }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(next, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, next]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const startX = touchStartXRef.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    setIsPaused(false);
    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) next();
      else prev();
    }
  }

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="inicio"
      aria-label="Campañas destacadas Nissan 2026"
      className="bg-[#121417]"
    >
      <div
        className="relative w-full overflow-hidden sm:h-[540px] lg:h-[620px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') next();
          if (e.key === 'ArrowLeft') prev();
        }}
        tabIndex={0}
      >
        {/* Festive top hairline accent when the holiday slide is active */}
        {activeSlide.festive && (
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 z-30 h-[2px] bg-gradient-to-r from-[#C3002F] via-[#E8C87E] to-[#C3002F]"
          />
        )}

        {/* Responsive Media Stage: exact 16:9 uncropped frame on mobile, full-bleed cover on sm+ */}
        <div className="relative w-full aspect-[16/9] sm:aspect-auto sm:absolute sm:inset-0 overflow-hidden bg-[#121417]">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  referrerPolicy="no-referrer"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                    isActive ? 'scale-100' : 'sm:scale-[1.03]'
                  }`}
                />
                {/* Soft bottom edge blend on mobile; directional legibility scrims on tablet/desktop */}
                <div className="sm:hidden absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#121417] via-[#121417]/40 to-transparent" />
                <div
                  className={`hidden sm:block absolute inset-0 ${
                    slide.festive
                      ? 'bg-gradient-to-r from-[#121011]/94 via-[#161312]/66 to-[#121011]/12'
                      : 'bg-gradient-to-r from-[#121417]/94 via-[#121417]/68 to-[#121417]/15'
                  }`}
                />
                <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#121417]/72 via-transparent to-transparent" />
              </div>
            );
          })}
        </div>

        {/* Copy & Actions: stacked cleanly beneath the 16:9 image on mobile, overlaid on sm+ */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 sm:py-0 sm:h-full sm:flex sm:items-center">
          <div className="max-w-xl space-y-3.5 sm:space-y-5 sm:pb-10">
            <div className="flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-sm font-semibold text-[#F1ECE2] tracking-wide">
              <span
                className={`w-6 sm:w-7 h-[2px] shrink-0 ${
                  activeSlide.festive ? 'bg-[#E8C87E]' : 'bg-[#C3002F]'
                }`}
                aria-hidden="true"
              />
              <span>{activeSlide.kicker}</span>
            </div>

            {activeIndex === 0 ? (
              <h1 className="font-extrabold text-white tracking-tight leading-[1.1] text-[1.7rem] sm:text-[2.75rem] lg:text-[3.55rem]">
                {activeSlide.title}{' '}
                <span className={activeSlide.festive ? 'text-[#F3D58D]' : 'text-[#F43F5E]'}>
                  {activeSlide.accentWord}
                </span>
              </h1>
            ) : (
              <h2 className="font-extrabold text-white tracking-tight leading-[1.1] text-[1.7rem] sm:text-[2.75rem] lg:text-[3.55rem]">
                {activeSlide.title}{' '}
                <span className={activeSlide.festive ? 'text-[#F3D58D]' : 'text-[#F43F5E]'}>
                  {activeSlide.accentWord}
                </span>
              </h2>
            )}

            <p className="text-xs sm:text-base text-[#D4D8DF] leading-relaxed max-w-lg tracking-[0.01em]">
              {activeSlide.subtitle}
            </p>

            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1.5 sm:pt-2">
              <button
                type="button"
                onClick={() => onQuoteModel(activeSlide.primaryModelId)}
                className="inline-flex items-center justify-center gap-2 bg-[#C3002F] hover:bg-[#A10027] text-white text-xs sm:text-sm font-bold px-5 sm:px-6 py-3 sm:py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>{activeSlide.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onExploreSegment(activeSlide.secondarySegment)}
                className="inline-flex items-center justify-center bg-white/[0.06] sm:bg-[#121417]/55 hover:bg-white/15 border border-white/30 text-white text-xs sm:text-sm font-semibold px-5 sm:px-6 py-3 sm:py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap backdrop-blur-sm"
              >
                {activeSlide.secondarySegment && activeSlide.secondaryCta}
              </button>
            </div>
          </div>
        </div>

        {/* Slide Controls & Line Indicators */}
        <div className="relative z-20 sm:absolute sm:bottom-7 sm:left-0 sm:right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-0 flex items-center justify-between">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Seleccionar diapositiva">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Diapositiva ${idx + 1}: ${slide.accentWord}`}
                  onClick={() => goTo(idx)}
                  className="py-2 group focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span
                    className={`block h-[3px] transition-all duration-200 ${
                      isActive ? 'w-10 sm:w-11 bg-[#C3002F]' : 'w-5 sm:w-6 bg-white/40 group-hover:bg-white/80'
                    }`}
                  />
                </button>
              );
            })}
            <span className="ml-1.5 sm:ml-2 font-mono text-[11px] sm:text-xs text-white/75 tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Diapositiva anterior"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-white/[0.08] sm:bg-[#121417]/65 hover:bg-[#C3002F] border border-white/20 text-white flex items-center justify-center transition-colors duration-150 backdrop-blur-sm"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Siguiente diapositiva"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-white/[0.08] sm:bg-[#121417]/65 hover:bg-[#C3002F] border border-white/20 text-white flex items-center justify-center transition-colors duration-150 backdrop-blur-sm"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-width 4-column proof strip beneath the hero */}
      <div className="bg-[#181C22] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4">
          {HERO_CREDENTIALS.map((item, idx) => (
            <div
              key={item.value}
              className={`py-3.5 sm:py-5 border-white/10 ${
                idx >= 2 ? 'border-t lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'border-l pl-4' : 'pr-4'} ${
                idx > 0 ? 'lg:border-l lg:pl-6' : 'lg:pl-0'
              } ${idx < 3 ? 'lg:pr-6' : 'lg:pr-0'}`}
            >
              <p className="text-xs sm:text-base font-bold text-white font-mono tabular-nums">
                {item.value}
              </p>
              <p className="text-[11px] sm:text-xs text-[#A3AAB5] mt-0.5 leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
