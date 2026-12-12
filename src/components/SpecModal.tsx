import { useEffect, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import type { NissanModel } from '../data/nissanData';
import { VehicleVisual, getNativeAspectClass } from './VehicleVisual';

interface SpecModalProps {
  model: NissanModel | null;
  initialSwatchIndex?: number;
  onClose: () => void;
  onQuote: (modelId: string) => void;
  isCompared: boolean;
  onToggleCompare: (modelId: string) => void;
}

export function SpecModal({
  model,
  initialSwatchIndex = 0,
  onClose,
  onQuote,
  isCompared,
  onToggleCompare,
}: SpecModalProps) {
  const [swatchIndex, setSwatchIndex] = useState(initialSwatchIndex);

  useEffect(() => {
    setSwatchIndex(initialSwatchIndex);
  }, [model?.id, initialSwatchIndex]);

  if (!model) return null;

  const activeSwatch = model.swatches[swatchIndex] ?? model.swatches[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/72 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-md max-w-4xl w-full max-h-[92vh] sm:max-h-[90vh] overflow-hidden shadow-2xl border border-[#E2E5EA] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-[#121417] text-white flex items-center justify-between gap-3 sm:gap-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs text-[#C2C8D2] truncate">
              <span className="font-mono tabular-nums text-[#F43F5E] font-semibold">
                {model.year}
              </span>
              <span className="mx-1.5 text-white/30" aria-hidden="true">
                ·
              </span>
              <span>{model.segmentLabel}</span>
              <span className="mx-1.5 text-white/30" aria-hidden="true">
                ·
              </span>
              <span>{model.version}</span>
            </p>
            <h2 id="spec-modal-title" className="text-xl font-extrabold truncate mt-0.5">
              {model.name} {model.year}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha técnica"
            className="w-10 h-10 rounded-md bg-white/10 hover:bg-[#C3002F] text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-8 overflow-y-auto space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* Visual Container */}
            <div className="md:col-span-7 space-y-3">
              <div className={`${getNativeAspectClass(model.id)} rounded-md overflow-hidden border border-[#E2E5EA]`}>
                <VehicleVisual
                  model={model}
                  activeSwatch={activeSwatch}
                  className="w-full h-full"
                  interactiveHover={false}
                  preloadAllSwatches
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#555C68] mr-1">
                  Colores disponibles:
                </span>
                {model.swatches.map((swatch, idx) => (
                  <button
                    key={swatch.name}
                    type="button"
                    title={swatch.name}
                    aria-label={`Color ${swatch.name}`}
                    aria-pressed={idx === swatchIndex}
                    onClick={() => setSwatchIndex(idx)}
                    className={`w-6 h-6 sm:w-5 sm:h-5 rounded-full border transition-transform ${
                      idx === swatchIndex
                        ? 'border-[#121417] ring-2 ring-[#121417] ring-offset-1 scale-105'
                        : 'border-black/25 hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
                <span className="text-xs font-semibold text-[#121417] ml-1">
                  {activeSwatch.name}
                </span>
              </div>
            </div>

            {/* Key Info Summary */}
            <div className="md:col-span-5 space-y-5">
              <div>
                <p className="text-xs text-[#555C68]">Precio referencial en Venezuela*</p>
                <p className="text-3xl font-extrabold font-mono text-[#121417] tabular-nums mt-1">
                  {model.priceLabel}
                </p>
                <p className="text-xs font-bold text-[#C3002F] mt-1">{model.techTag}</p>
              </div>

              <p className="text-sm text-[#3A404B] leading-relaxed">{model.description}</p>

              <dl className="divide-y divide-[#ECEEF2] border-y border-[#ECEEF2] text-xs">
                <div className="py-2.5 flex items-center justify-between">
                  <dt className="text-[#555C68]">Longitud total</dt>
                  <dd className="font-mono font-semibold text-[#121417] tabular-nums">
                    {model.dimensions.length}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <dt className="text-[#555C68]">Distancia entre ejes</dt>
                  <dd className="font-mono font-semibold text-[#121417] tabular-nums">
                    {model.dimensions.wheelbase}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <dt className="text-[#555C68]">Despeje al suelo</dt>
                  <dd className="font-mono font-semibold text-[#121417] tabular-nums">
                    {model.dimensions.clearance}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onToggleCompare(model.id)}
                className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold rounded-md border transition-colors ${
                  isCompared
                    ? 'border-[#C3002F] text-[#C3002F] bg-[#C3002F]/5'
                    : 'border-[#CFD5DE] text-[#121417] hover:border-[#121417]'
                }`}
              >
                {isCompared ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Incluido en la comparativa</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Agregar a la comparativa</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Detailed Specifications Grid */}
          <div>
            <h3 className="text-sm font-extrabold text-[#121417] pb-3 border-b border-[#121417]/15">
              Especificaciones técnicas principales
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-[#ECEEF2] border-b border-[#ECEEF2] text-xs sm:gap-x-10">
              {Object.entries(model.fullSpecs).map(([label, value]) => (
                <div
                  key={label}
                  className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                >
                  <dt className="text-[#555C68]">{label}</dt>
                  <dd className="font-semibold text-[#121417] sm:text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Equipment Highlights */}
          <div>
            <h3 className="text-sm font-extrabold text-[#121417] pb-3 border-b border-[#121417]/15">
              Equipamiento y asistencias destacadas
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4 text-sm text-[#2A303A]">
              {model.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C3002F] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-[#F8F9FA] border-t border-[#E2E5EA] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-[#6B7280]">
            * Datos referenciales sujetos a versión disponible en concesionario.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-bold text-[#3A404B] hover:text-[#121417] transition-colors"
            >
              Cerrar
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onQuote(model.id);
              }}
              className="px-6 py-2.5 bg-[#C3002F] hover:bg-[#A10027] text-white text-xs font-bold rounded-md transition-colors whitespace-nowrap"
            >
              Cotizar este modelo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
