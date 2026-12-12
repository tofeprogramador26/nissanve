import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_CREDENTIALS, HERO_SLIDES, type SegmentKey } from '../data/nissanData';

interface HeroCarouselProps {
  onQuoteModel: (modelId: string) => void;
  onExploreSegment: (segment: SegmentKey) => void;
}

export function HeroCarousel({ onQuoteModel, onExploreSegment }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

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

  return (
    <section
      id="inicio"
      aria-label="Campañas destacadas Nissan 2026"
      className="bg-[#121417]"
    >
      <div
        className="relative h-[520px] sm:h-[580px] lg:h-[620px] w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') next();
          if (e.key === 'ArrowLeft') prev();
        }}
        tabIndex={0}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const HeadingTag = idx === 0 ? 'h1' : 'h2';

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
                className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                  isActive ? 'scale-100' : 'scale-[1.03]'
                }`}
              />
              {/* Measured contrast scrim ensuring WCAG AA legibility */}
              <div
                className={`absolute inset-0 ${
                  slide.festive
                    ? 'bg-gradient-to-r from-[#121011]/94 via-[#161312]/66 to-[#121011]/12'
                    : 'bg-gradient-to-r from-[#121417]/94 via-[#121417]/68 to-[#121417]/15'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417]/72 via-transparent to-transparent" />
              {slide.festive && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C3002F] via-[#E8C87E] to-[#C3002F]"
                />
              )}

              <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
                <div className="max-w-xl space-y-5">
                  <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#F1ECE2] tracking-wide">
                    <span
                      className={`w-7 h-[2px] shrink-0 ${
                        slide.festive ? 'bg-[#E8C87E]' : 'bg-[#C3002F]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{slide.kicker}</span>
                  </div>

                  <HeadingTag
                    className="font-extrabold text-white tracking-tight leading-[1.08]"
                    style={{ fontSize: 'clamp(2.125rem, 4vw, 3.65rem)' }}
                  >
                    {slide.title}{' '}
                    <span className={slide.festive ? 'text-[#F3D58D]' : 'text-[#F43F5E]'}>
                      {slide.accentWord}
                    </span>
                  </HeadingTag>

                  <p className="text-sm sm:text-base text-[#D4D8DF] leading-relaxed max-w-lg tracking-[0.01em]">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onQuoteModel(slide.primaryModelId)}
                      className="inline-flex items-center gap-2 bg-[#C3002F] hover:bg-[#A10027] text-white text-sm font-bold px-6 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>{slide.primaryCta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onExploreSegment(slide.secondarySegment)}
                      className="inline-flex items-center justify-center bg-[#121417]/55 hover:bg-white/15 border border-white/35 text-white text-sm font-semibold px-6 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap backdrop-blur-sm"
                    >
                      {slide.secondaryCta}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Slide Controls & Line Indicators */}
        <div className="absolute bottom-7 left-0 right-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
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
                      isActive ? 'w-11 bg-[#C3002F]' : 'w-6 bg-white/40 group-hover:bg-white/80'
                    }`}
                  />
                </button>
              );
            })}
            <span className="ml-2 font-mono text-xs text-white/75 tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Diapositiva anterior"
              className="w-10 h-10 rounded-md bg-[#121417]/65 hover:bg-[#C3002F] border border-white/20 text-white flex items-center justify-center transition-colors duration-150 backdrop-blur-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Siguiente diapositiva"
              className="w-10 h-10 rounded-md bg-[#121417]/65 hover:bg-[#C3002F] border border-white/20 text-white flex items-center justify-center transition-colors duration-150 backdrop-blur-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-width 4-column proof strip beneath the hero */}
      <div className="bg-[#181C22] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {HERO_CREDENTIALS.map((item) => (
            <div key={item.value} className="py-4 sm:py-5 lg:px-6 first:lg:pl-0 last:lg:pr-0 odd:pr-4 even:pl-4 lg:odd:pr-6 lg:even:pl-6">
              <p className="text-sm sm:text-base font-bold text-white font-mono tabular-nums">
                {item.value}
              </p>
              <p className="text-xs text-[#A3AAB5] mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
