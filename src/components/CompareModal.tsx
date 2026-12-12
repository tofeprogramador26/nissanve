import { X } from 'lucide-react';
import { NISSAN_MODELS } from '../data/nissanData';
import { VehicleVisual } from './VehicleVisual';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  compareIds: string[];
  onReplaceCompareSlot: (slotIndex: number, modelId: string) => void;
  onClearCompare: () => void;
  onQuoteModel: (modelId: string) => void;
}

const DEFAULT_COMPARE_IDS = ['sentra-2026', 'rogue-2026', 'frontier-2026'];

export function CompareModal({
  isOpen,
  onClose,
  compareIds,
  onReplaceCompareSlot,
  onClearCompare,
  onQuoteModel,
}: CompareModalProps) {
  if (!isOpen) return null;

  const isSuggested = compareIds.length === 0;
  const activeIds = isSuggested ? DEFAULT_COMPARE_IDS : compareIds;
  const selectedCars = activeIds
    .map((id) => NISSAN_MODELS.find((m) => m.id === id))
    .filter((car): car is NonNullable<typeof car> => Boolean(car));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/72 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-md max-w-5xl w-full max-h-[92vh] sm:max-h-[90vh] overflow-hidden shadow-2xl border border-[#E2E5EA] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-[#121417] text-white flex items-center justify-between gap-3 sm:gap-4">
          <div>
            <p className="text-xs font-semibold text-[#F43F5E]">Comparativa técnica 2026</p>
            <h2 id="compare-modal-title" className="text-base sm:text-lg font-extrabold mt-0.5">
              Comparar modelos Nissan lado a lado
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar comparador"
            className="w-10 h-10 rounded-md bg-white/10 hover:bg-[#C3002F] text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-[#ECEEF2] text-xs">
            <p className="text-[#555C68]">
              {isSuggested
                ? 'Comparativa inicial sugerida. Cambia cualquier vehículo con los selectores o márcalos desde el catálogo.'
                : `Comparando ${selectedCars.length} ${selectedCars.length === 1 ? 'modelo seleccionado' : 'modelos seleccionados'}.`}
            </p>
            {!isSuggested && (
              <button
                type="button"
                onClick={onClearCompare}
                className="font-bold text-[#C3002F] hover:underline whitespace-nowrap"
              >
                Restablecer selección
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[660px]">
              <thead>
                <tr className="border-b border-[#DCE0E6]">
                  <th className="py-3 pr-4 font-bold text-[#555C68] align-bottom w-40">
                    Especificación
                  </th>
                  {selectedCars.map((car, slotIdx) => (
                    <th key={`${car.id}-${slotIdx}`} className="py-3 px-3 align-top w-1/3">
                      <div className="aspect-[16/10] sm:aspect-[4/3] rounded-md overflow-hidden border border-[#E2E5EA] mb-3">
                        <VehicleVisual
                          model={car}
                          className="w-full h-full"
                          showDimensions={false}
                          interactiveHover={false}
                        />
                      </div>
                      <label htmlFor={`compare-slot-${slotIdx}`} className="sr-only">
                        Cambiar modelo columna {slotIdx + 1}
                      </label>
                      <select
                        id={`compare-slot-${slotIdx}`}
                        value={car.id}
                        onChange={(e) => onReplaceCompareSlot(slotIdx, e.target.value)}
                        className="w-full text-xs font-bold text-[#121417] bg-[#F4F5F7] border border-[#D8DCE3] rounded-md px-2.5 py-2 outline-none focus:border-[#121417]"
                      >
                        {NISSAN_MODELS.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.name} {option.year}
                          </option>
                        ))}
                      </select>
                      <p className="font-mono font-bold text-sm text-[#121417] tabular-nums mt-2">
                        {car.priceLabel}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEEF2]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#555C68]">Segmento</td>
                  {selectedCars.map((car, i) => (
                    <td key={`${car.id}-seg-${i}`} className="py-3 px-3 font-semibold text-[#121417]">
                      {car.segmentLabel}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#555C68]">Versiones</td>
                  {selectedCars.map((car, i) => (
                    <td key={`${car.id}-ver-${i}`} className="py-3 px-3 text-[#2A303A]">
                      {car.version}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#555C68]">Tecnología clave</td>
                  {selectedCars.map((car, i) => (
                    <td key={`${car.id}-tech-${i}`} className="py-3 px-3 font-bold text-[#C3002F]">
                      {car.techTag}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#555C68]">Motorización</td>
                  {selectedCars.map((car, i) => (
                    <td key={`${car.id}-eng-${i}`} className="py-3 px-3 text-[#121417]">
                      {car.summarySpecs[0].value}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#555C68]">Tracción / Caja</td>
                  {selectedCars.map((car, i) => (
                    <td key={`${car.id}-drv-${i}`} className="py-3 px-3 text-[#121417]">
                      {car.summarySpecs[1].value}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#555C68]">Enfoque / Capacidad</td>
                  {selectedCars.map((car, i) => (
                    <td key={`${car.id}-cap-${i}`} className="py-3 px-3 text-[#121417]">
                      {car.summarySpecs[2].value}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#555C68]">Largo total</td>
                  {selectedCars.map((car, i) => (
                    <td
                      key={`${car.id}-len-${i}`}
                      className="py-3 px-3 font-mono text-[#121417] tabular-nums"
                    >
                      {car.dimensions.length}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#555C68]">Despeje al suelo</td>
                  {selectedCars.map((car, i) => (
                    <td
                      key={`${car.id}-clr-${i}`}
                      className="py-3 px-3 font-mono text-[#121417] tabular-nums"
                    >
                      {car.dimensions.clearance}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-[#555C68]">Cotización</td>
                  {selectedCars.map((car, i) => (
                    <td key={`${car.id}-cta-${i}`} className="py-4 px-3">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onQuoteModel(car.id);
                        }}
                        className="bg-[#C3002F] hover:bg-[#A10027] text-white font-bold px-4 py-2.5 rounded-md text-xs transition-colors whitespace-nowrap"
                      >
                        Cotizar modelo
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
