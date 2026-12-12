import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { SEGMENT_OPTIONS, type SegmentKey } from '../data/nissanData';
import { NissanBrandMark } from './NissanBrandMark';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectSegment: (segment: SegmentKey) => void;
  onOpenQuote: () => void;
  onOpenCompare: () => void;
  compareCount: number;
  segmentCounts: Record<SegmentKey, number>;
}

export function Header({
  searchQuery,
  onSearchChange,
  onSelectSegment,
  onOpenQuote,
  onOpenCompare,
  compareCount,
  segmentCounts,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  function handleSegmentClick(segment: SegmentKey) {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectSegment(segment);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMobileOpen(false);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-[#F1F4F7] via-[#D8DEE6] to-[#C4CBD5] border-b border-[#AEB7C4] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_3px_rgba(18,20,23,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 text-[#121417] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C3002F]"
          aria-label="Inicio Nissan Venezuela"
        >
          <NissanBrandMark className="w-7 h-7 text-[#C3002F]" />
          <span className="text-lg font-extrabold tracking-[0.14em] leading-none">NISSAN</span>
        </a>

        {/* Zone 2: Primary Navigation (5 concise single-line links) */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#2A303A]"
        >
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              className="inline-flex items-center gap-1 py-2 hover:text-[#C3002F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C3002F]"
            >
              <span>Modelos 2026</span>
              <ChevronDown
                className={`w-4 h-4 text-[#4B5563] transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180 text-[#C3002F]' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-1 w-64 z-50">
                <div className="bg-white border border-[#E2E5EA] shadow-lg rounded-md py-1.5">
                  {SEGMENT_OPTIONS.map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => handleSegmentClick(option.key)}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-[#121417] hover:bg-[#F3F4F6] hover:text-[#C3002F] flex items-center justify-between transition-colors duration-150"
                    >
                      <span className="whitespace-nowrap">{option.label}</span>
                      <span className="font-mono text-[11px] text-[#6B7280] tabular-nums">
                        {segmentCounts[option.key]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#financiamiento"
            className="hover:text-[#C3002F] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Financiamiento
          </a>
          <a
            href="#postventa"
            className="hover:text-[#C3002F] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Postventa y Red
          </a>
          <a
            href="#novedades"
            className="hover:text-[#C3002F] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Novedades
          </a>
          <button
            type="button"
            onClick={onOpenCompare}
            className="hover:text-[#C3002F] transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
          >
            {compareCount > 0 ? `Comparar (${compareCount})` : 'Comparar'}
          </button>
        </nav>

        {/* Zone 3: Quick Search Trigger + Primary Action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Cerrar buscador' : 'Buscar modelo'}
            aria-expanded={searchOpen}
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-md text-[#1E232B] hover:text-[#C3002F] hover:bg-black/[0.06] transition-colors duration-150"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center bg-[#C3002F] hover:bg-[#A10027] text-white text-xs font-bold px-5 py-2.5 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121417]"
          >
            Cotizar ahora
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#9FA9B8] text-[#121417] hover:bg-black/[0.06] transition-colors duration-150"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Inline Search Strip (Desktop) */}
      {searchOpen && (
        <div className="hidden sm:block border-t border-[#B5BECB] bg-gradient-to-b from-[#E1E6EC] to-[#D1D8E1]">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-[#4B5563] shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar modelo o tecnología (ej. Sentra, Kicks, PRO-4X, PHEV, LEAF)..."
              className="flex-1 bg-transparent text-sm text-[#121417] placeholder:text-[#6B7280] outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs font-semibold text-[#555C68] hover:text-[#121417] whitespace-nowrap"
              >
                Limpiar
              </button>
            )}
            <button
              type="submit"
              className="px-4 py-2 bg-[#121417] hover:bg-[#2A303A] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              Ver catálogo
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#B5BECB] bg-gradient-to-b from-[#E7ECF1] to-[#D6DCE4] px-4 py-5 space-y-5">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-[#4B5563] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar Nissan 2026..."
              aria-label="Buscar modelo Nissan"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/90 border border-[#B8C1CE] rounded-md focus:border-[#C3002F] focus:bg-white outline-none"
            />
          </form>

          <div>
            <p className="text-xs font-semibold text-[#4B5563] mb-2">Modelos 2026</p>
            <div className="divide-y divide-[#C0C8D4] border-y border-[#C0C8D4]">
              {SEGMENT_OPTIONS.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => handleSegmentClick(option.key)}
                  className="w-full py-3 flex items-center justify-between text-sm font-semibold text-[#121417] hover:text-[#C3002F]"
                >
                  <span>{option.label}</span>
                  <span className="font-mono text-xs text-[#6B7280] tabular-nums">
                    {segmentCounts[option.key]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-1 text-sm font-semibold text-[#2A303A]">
            <a
              href="#financiamiento"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 hover:text-[#C3002F]"
            >
              Financiamiento
            </a>
            <a
              href="#postventa"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 hover:text-[#C3002F]"
            >
              Postventa y Red
            </a>
            <a
              href="#novedades"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 hover:text-[#C3002F]"
            >
              Novedades
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCompare();
              }}
              className="py-2.5 text-left hover:text-[#C3002F] tabular-nums"
            >
              {compareCount > 0 ? `Comparar modelos (${compareCount})` : 'Comparar modelos'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            className="w-full bg-[#C3002F] hover:bg-[#A10027] text-white font-bold py-3 rounded-md text-sm transition-colors"
          >
            Cotizar ahora
          </button>
        </div>
      )}
    </header>
  );
}
