import { useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  SEGMENT_OPTIONS,
  type NissanModel,
  type SegmentKey,
} from '../data/nissanData';
import { VehicleVisual, getCardAspectClass } from './VehicleVisual';

interface CatalogSectionProps {
  models: NissanModel[];
  activeSegment: SegmentKey;
  onSegmentChange: (segment: SegmentKey) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onResetFilters: () => void;
  segmentCounts: Record<SegmentKey, number>;
  compareIds: string[];
  onToggleCompare: (modelId: string) => void;
  onOpenSpec: (model: NissanModel, swatchIndex?: number) => void;
  onOpenQuote: (modelId: string) => void;
}

function getTechToneClass(tone: NissanModel['techTone']): string {
  if (tone === 'performance') return 'text-[#C3002F]';
  if (tone === 'electric') return 'text-emerald-700';
  return 'text-[#121417]';
}

export function CatalogSection({
  models,
  activeSegment,
  onSegmentChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
  segmentCounts,
  compareIds,
  onToggleCompare,
  onOpenSpec,
  onOpenQuote,
}: CatalogSectionProps) {
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});

  return (
    <section
      id="catalogo"
      aria-labelledby="catalog-heading"
      className="py-16 sm:py-22 bg-[#F4F5F7] border-b border-[#E2E5EA] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Live Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#C3002F] mb-2">
              <span className="w-6 h-[2px] bg-[#C3002F]" aria-hidden="true" />
              <span>Portafolio oficial Venezuela</span>
            </div>
            <h2
              id="catalog-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#121417] tracking-tight"
            >
              Catálogo Nissan Gama 2026
            </h2>
            <p className="text-sm sm:text-base text-[#555C68] mt-2 leading-relaxed">
              Filtra por segmento o busca por motorización y tecnología. Consulta cada ficha técnica, compara hasta tres modelos o solicita cotización directa.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar modelo, AWD, PRO-4X..."
                aria-label="Filtrar catálogo por nombre o tecnología"
                className="w-full sm:w-72 pl-10 pr-9 py-2.5 text-sm bg-white border border-[#D8DCE3] rounded-md text-[#121417] placeholder:text-[#6B7280] focus:border-[#121417] outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7280] hover:text-[#121417]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#DCE0E6]">
          <div
            role="tablist"
            aria-label="Filtrar vehículos por segmento"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          >
            {SEGMENT_OPTIONS.map((option) => {
              const isActive = activeSegment === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSegmentChange(option.key)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
                    isActive
                      ? 'bg-[#121417] text-white'
                      : 'bg-white text-[#2A303A] border border-[#DCE0E6] hover:border-[#121417]'
                  }`}
                >
                  {option.label}
                  <span
                    className={`ml-1.5 font-mono text-[11px] ${
                      isActive ? 'text-white/70' : 'text-[#6B7280]'
                    }`}
                  >
                    {segmentCounts[option.key]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[#555C68] tabular-nums whitespace-nowrap shrink-0">
            Mostrando <span className="font-bold text-[#121417]">{models.length}</span>{' '}
            {models.length === 1 ? 'modelo' : 'modelos'}
          </p>
        </div>

        {/* 3-Column Uniform Vehicle Grid */}
        {models.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {models.map((car) => {
              const isCompared = compareIds.includes(car.id);
              const swatchIdx = selectedSwatches[car.id] ?? 0;
              const activeSwatch = car.swatches[swatchIdx] ?? car.swatches[0];
              const hasMultipleSwatches = car.swatches.length > 1;

              return (
                <article
                  key={car.id}
                  className="group bg-white border border-[#E2E5EA] hover:border-[#121417]/40 rounded-md overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Visual Media Slot: native uncropped ratio on mobile, uniform 4:3 on multi-column sm+ */}
                  <button
                    type="button"
                    onClick={() => onOpenSpec(car, swatchIdx)}
                    aria-label={`Ver ficha técnica de ${car.name} ${car.year}`}
                    className={`block w-full ${getCardAspectClass(car.id)} text-left relative border-b border-[#ECEEF2] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C3002F]`}
                  >
                    <VehicleVisual
                      model={car}
                      activeSwatch={activeSwatch}
                      className="w-full h-full"
                      eager={swatchIdx > 0}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C3002F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                    />
                  </button>

                  {/* Card Body — Identical Field Order & Aligned Baselines */}
                  <div className="p-4 sm:p-6 flex-1 flex flex-col">
                    {/* Unboxed Metadata Line + Compare Action */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <p className="text-[#555C68] font-medium truncate">
                        <span className="font-mono tabular-nums text-[#121417] font-semibold">
                          {car.year}
                        </span>
                        <span className="mx-1.5 text-[#C0C5CE]" aria-hidden="true">
                          ·
                        </span>
                        <span>{car.segmentLabel}</span>
                      </p>

                      <button
                        type="button"
                        onClick={() => onToggleCompare(car.id)}
                        className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isCompared
                            ? 'text-[#C3002F]'
                            : 'text-[#555C68] hover:text-[#121417]'
                        }`}
                      >
                        {isCompared ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Comparando</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Comparar</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Title & Tech Descriptor */}
                    <div className="mt-2">
                      <h3 className="text-xl font-extrabold text-[#121417] tracking-tight leading-snug">
                        {car.name}
                      </h3>
                      <p className="text-xs text-[#555C68] mt-0.5 truncate">
                        <span>{car.version}</span>
                        <span className="mx-1.5 text-[#C0C5CE]" aria-hidden="true">
                          /
                        </span>
                        <span className={`font-bold ${getTechToneClass(car.techTone)}`}>
                          {car.techTag}
                        </span>
                      </p>
                    </div>

                    {/* Reference Price + Paint Swatches (for studio profile cards) */}
                    <div className="mt-4 pt-4 border-t border-[#ECEEF2] flex items-baseline justify-between gap-3">
                      <span className="text-base font-bold font-mono text-[#121417] tabular-nums">
                        {car.priceLabel}
                      </span>

                      {hasMultipleSwatches ? (
                        <div className="flex items-center gap-1.5" aria-label={`Colores disponibles para ${car.name}`}>
                          {car.swatches.map((swatch, idx) => (
                            <button
                              key={swatch.name}
                              type="button"
                              title={swatch.name}
                              aria-label={`Color ${swatch.name}`}
                              aria-pressed={idx === swatchIdx}
                              onClick={() =>
                                setSelectedSwatches((prev) => ({ ...prev, [car.id]: idx }))
                              }
                              className={`w-5 h-5 sm:w-4 sm:h-4 rounded-full border transition-transform ${
                                idx === swatchIdx
                                  ? 'border-[#121417] scale-110 ring-1 ring-[#121417] ring-offset-1'
                                  : 'border-black/20 hover:scale-105'
                              }`}
                              style={{ backgroundColor: swatch.hex }}
                            />
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#6B7280]">Ref. concesionario*</span>
                      )}
                    </div>

                    {/* 3 Summarized Key Specs — Hairline Divided (no nested box) */}
                    <dl className="mt-4 divide-y divide-[#ECEEF2] border-y border-[#ECEEF2] text-xs">
                      {car.summarySpecs.map((spec) => (
                        <div key={spec.label} className="py-2.5 flex items-center justify-between gap-3">
                          <dt className="text-[#555C68] shrink-0">{spec.label}</dt>
                          <dd className="text-[#121417] font-semibold text-right truncate">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Dual Conversion Buttons */}
                    <div className="mt-auto pt-5 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenQuote(car.id)}
                        className="bg-[#C3002F] hover:bg-[#A10027] text-white text-xs font-bold py-3 px-4 rounded-md transition-colors duration-150 whitespace-nowrap"
                      >
                        Cotizar
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenSpec(car, swatchIdx)}
                        className="bg-white hover:bg-[#121417] text-[#121417] hover:text-white border border-[#CFD5DE] hover:border-[#121417] text-xs font-bold py-3 px-4 rounded-md transition-colors duration-150 whitespace-nowrap"
                      >
                        Ficha técnica
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-[#E2E5EA] rounded-md px-6 py-14 text-center max-w-lg mx-auto">
            <h3 className="text-lg font-bold text-[#121417]">
              No se encontraron modelos con ese criterio
            </h3>
            <p className="text-sm text-[#555C68] mt-1.5 mb-6">
              Ajusta el segmento o busca otro término como Sentra, Kicks, Frontier PRO-4X o LEAF.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="bg-[#121417] hover:bg-[#C3002F] text-white text-xs font-bold px-5 py-3 rounded-md transition-colors"
            >
              Mostrar toda la gama 2026
            </button>
          </div>
        )}

        <p className="text-xs text-[#6B7280] mt-8 leading-relaxed">
          * Precios referenciales expresados en dólares estadounidenses equivalentes. Sujetos a disponibilidad de inventario, versión, impuestos locales y condiciones comerciales vigentes en cada concesionario autorizado en Venezuela.
        </p>
      </div>
    </section>
  );
}
