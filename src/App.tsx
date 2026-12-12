import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { AftersalesSection, type DealerTab } from './components/AftersalesSection';
import { CatalogSection } from './components/CatalogSection';
import { CompareModal } from './components/CompareModal';
import { FinancingSection } from './components/FinancingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { QuoteDrawer } from './components/QuoteDrawer';
import { SpecModal } from './components/SpecModal';
import {
  NISSAN_MODELS,
  type NissanModel,
  type QuoteRecord,
  type SegmentKey,
} from './data/nissanData';

const COMPARE_STORAGE_KEY = 'nissan_ve_2026_compare';
const QUOTES_STORAGE_KEY = 'nissan_ve_2026_quotes';

function readStoredArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface QuoteDrawerConfig {
  isOpen: boolean;
  modelId?: string;
  dealership?: string;
  financing?: boolean;
  comments?: string;
}

export default function App() {
  const [activeSegment, setActiveSegment] = useState<SegmentKey>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStoredArray<string>(COMPARE_STORAGE_KEY).slice(0, 3)
  );
  const [recentQuotes, setRecentQuotes] = useState<QuoteRecord[]>(() =>
    readStoredArray<QuoteRecord>(QUOTES_STORAGE_KEY)
  );

  const [specModel, setSpecModel] = useState<NissanModel | null>(null);
  const [specSwatchIndex, setSpecSwatchIndex] = useState(0);
  const [compareOpen, setCompareOpen] = useState(false);
  const [quoteConfig, setQuoteConfig] = useState<QuoteDrawerConfig>({ isOpen: false });
  const [dealerTab, setDealerTab] = useState<DealerTab>('map');

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage write restriction in private contexts
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(recentQuotes));
    } catch {
      // Ignore storage write restriction in private contexts
    }
  }, [recentQuotes]);

  const anyOverlayOpen = Boolean(specModel) || compareOpen || quoteConfig.isOpen;

  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyOverlayOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      setSpecModel(null);
      setCompareOpen(false);
      setQuoteConfig((prev) => ({ ...prev, isOpen: false }));
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const segmentCounts = useMemo<Record<SegmentKey, number>>(() => {
    return {
      todos: NISSAN_MODELS.length,
      sedanes: NISSAN_MODELS.filter((m) => m.segment === 'sedanes').length,
      suvs: NISSAN_MODELS.filter((m) => m.segment === 'suvs').length,
      pickups: NISSAN_MODELS.filter((m) => m.segment === 'pickups').length,
      electricos: NISSAN_MODELS.filter((m) => m.segment === 'electricos').length,
    };
  }, []);

  const filteredModels = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return NISSAN_MODELS.filter((car) => {
      const matchesSegment = activeSegment === 'todos' || car.segment === activeSegment;
      const matchesQuery =
        !query ||
        car.name.toLowerCase().includes(query) ||
        car.segmentLabel.toLowerCase().includes(query) ||
        car.version.toLowerCase().includes(query) ||
        car.techTag.toLowerCase().includes(query) ||
        car.summarySpecs.some((spec) => spec.value.toLowerCase().includes(query));
      return matchesSegment && matchesQuery;
    }).sort((a, b) => a.featuredOrder - b.featuredOrder);
  }, [activeSegment, searchQuery]);

  function scrollToCatalog() {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleSelectSegmentAndScroll(segment: SegmentKey) {
    setActiveSegment(segment);
    scrollToCatalog();
  }

  function handleApplyInnovationFilter(segment: SegmentKey, query: string) {
    setActiveSegment(segment);
    setSearchQuery(query);
    scrollToCatalog();
  }

  function handleResetFilters() {
    setActiveSegment('todos');
    setSearchQuery('');
  }

  function handleToggleCompare(modelId: string) {
    setCompareIds((prev) => {
      if (prev.includes(modelId)) {
        return prev.filter((id) => id !== modelId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), modelId];
      }
      return [...prev, modelId];
    });
  }

  function handleReplaceCompareSlot(slotIndex: number, newModelId: string) {
    setCompareIds((prev) => {
      const base = prev.length > 0 ? [...prev] : ['sentra-2026', 'rogue-2026', 'frontier-2026'];
      base[slotIndex] = newModelId;
      return base;
    });
  }

  function openQuote(options: Omit<QuoteDrawerConfig, 'isOpen'> = {}) {
    setQuoteConfig({ isOpen: true, ...options });
  }

  function handleOpenDealerMap() {
    setDealerTab('map');
    document.getElementById('red-concesionarios')?.scrollIntoView({ behavior: 'smooth' });
  }

  const comparedModels = compareIds
    .map((id) => NISSAN_MODELS.find((m) => m.id === id))
    .filter((car): car is NissanModel => Boolean(car));

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#121417]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectSegment={handleSelectSegmentAndScroll}
        onOpenQuote={() => openQuote()}
        onOpenCompare={() => setCompareOpen(true)}
        compareCount={compareIds.length}
        segmentCounts={segmentCounts}
      />

      <main className="flex-1">
        <HeroCarousel
          onQuoteModel={(modelId) => openQuote({ modelId })}
          onExploreSegment={handleSelectSegmentAndScroll}
        />

        <CatalogSection
          models={filteredModels}
          activeSegment={activeSegment}
          onSegmentChange={setActiveSegment}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onResetFilters={handleResetFilters}
          segmentCounts={segmentCounts}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onOpenSpec={(model, swatchIndex = 0) => {
            setSpecModel(model);
            setSpecSwatchIndex(swatchIndex);
          }}
          onOpenQuote={(modelId) => openQuote({ modelId })}
        />

        <FinancingSection
          onRequestFinancingQuote={(modelId, note) =>
            openQuote({ modelId, financing: true, comments: note })
          }
        />

        <AftersalesSection
          activeDealerTab={dealerTab}
          onDealerTabChange={setDealerTab}
          onScheduleVisit={(dealershipLabel) =>
            openQuote({ dealership: dealershipLabel })
          }
          onApplyInnovationFilter={handleApplyInnovationFilter}
        />
      </main>

      <Footer
        onSelectSegment={handleSelectSegmentAndScroll}
        onOpenQuote={() => openQuote()}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenDealerMap={handleOpenDealerMap}
      />

      {/* Slim Bottom Compare Bar (Desktop only, visible only when user picks models) */}
      {comparedModels.length > 0 && !anyOverlayOpen && (
        <div
          aria-label="Barra de comparación seleccionada"
          className="hidden sm:block fixed bottom-4 left-1/2 -translate-x-1/2 z-30 bg-[#121417] text-white border border-white/15 shadow-xl rounded-md px-5 py-3 max-w-3xl w-[calc(100%-2rem)]"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0 text-xs">
              <span className="font-mono text-[#F43F5E] font-semibold tabular-nums shrink-0">
                {comparedModels.length}/3
              </span>
              <p className="truncate text-[#E5E7EB]">
                {comparedModels.map((car) => car.name).join('  ·  ')}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="px-4 py-2 bg-[#C3002F] hover:bg-[#A10027] text-white text-xs font-bold rounded-md transition-colors whitespace-nowrap"
              >
                Comparar ahora
              </button>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                aria-label="Limpiar modelos a comparar"
                className="p-1.5 text-[#A3AAB5] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlays */}
      <SpecModal
        model={specModel}
        initialSwatchIndex={specSwatchIndex}
        onClose={() => setSpecModel(null)}
        onQuote={(modelId) => openQuote({ modelId })}
        isCompared={specModel ? compareIds.includes(specModel.id) : false}
        onToggleCompare={handleToggleCompare}
      />

      <QuoteDrawer
        isOpen={quoteConfig.isOpen}
        onClose={() => setQuoteConfig((prev) => ({ ...prev, isOpen: false }))}
        initialModelId={quoteConfig.modelId}
        initialDealership={quoteConfig.dealership}
        initialFinancing={quoteConfig.financing}
        initialComments={quoteConfig.comments}
        recentQuotes={recentQuotes}
        onSubmitQuote={(record) => setRecentQuotes((prev) => [record, ...prev])}
      />

      <CompareModal
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        compareIds={compareIds}
        onReplaceCompareSlot={handleReplaceCompareSlot}
        onClearCompare={() => setCompareIds([])}
        onQuoteModel={(modelId) => openQuote({ modelId })}
      />
    </div>
  );
}
