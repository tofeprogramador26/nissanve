import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { NISSAN_MODELS } from '../data/nissanData';

interface FinancingSectionProps {
  onRequestFinancingQuote: (modelId: string, note: string) => void;
}

const ANNUAL_REFERENCE_RATE = 0.14;

export function FinancingSection({ onRequestFinancingQuote }: FinancingSectionProps) {
  const [selectedModelId, setSelectedModelId] = useState<string>('rogue-2026');
  const [price, setPrice] = useState<number>(39900);
  const [downPercent, setDownPercent] = useState<number>(40);
  const [months, setMonths] = useState<number>(36);

  function handleModelChange(modelId: string) {
    setSelectedModelId(modelId);
    const found = NISSAN_MODELS.find((m) => m.id === modelId);
    if (found) {
      setPrice(found.numericPrice);
    }
  }

  const calculation = useMemo(() => {
    const safePrice = Math.min(150000, Math.max(10000, Number.isFinite(price) ? price : 30000));
    const downPayment = Math.round(safePrice * (downPercent / 100));
    const financedAmount = safePrice - downPayment;
    const monthlyRate = ANNUAL_REFERENCE_RATE / 12;
    const installment = Math.round(
      (financedAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
    );
    return { safePrice, downPayment, financedAmount, installment };
  }, [price, downPercent, months]);

  function handleQuotePlan() {
    const summaryNote = `Simulación referencial: valor $${calculation.safePrice.toLocaleString('en-US')}, inicial ${downPercent}% ($${calculation.downPayment.toLocaleString('en-US')}), plazo ${months} meses, cuota estimada $${calculation.installment.toLocaleString('en-US')}/mes.`;
    onRequestFinancingQuote(selectedModelId, summaryNote);
  }

  return (
    <section
      id="financiamiento"
      aria-labelledby="financing-heading"
      className="py-16 sm:py-22 bg-[#121417] text-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/12 rounded-md overflow-hidden items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between bg-[#121417]">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-bold text-[#F43F5E]">
                <span className="w-6 h-[2px] bg-[#C3002F]" aria-hidden="true" />
                <span>CrediNissan Venezuela 2026</span>
              </div>

              <h2
                id="financing-heading"
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.12] max-w-xl"
              >
                Planes de financiamiento diseñados para estrenar tu Nissan 2026
              </h2>

              <p className="text-sm sm:text-base text-[#C2C8D2] leading-relaxed max-w-xl tracking-[0.01em]">
                Opciones estructuradas para clientes particulares, profesionales independientes y flotas corporativas junto a banca aliada y financiamiento directo en concesionario.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-2xl font-extrabold font-mono text-white tabular-nums">30%</p>
                <p className="text-xs text-[#9FA6B2] mt-1">Inicial mínima referencial según modelo y perfil.</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold font-mono text-white tabular-nums">12–48 m</p>
                <p className="text-xs text-[#9FA6B2] mt-1">Plazos flexibles con cuotas mensuales programadas.</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold font-mono text-white tabular-nums">Flotas</p>
                <p className="text-xs text-[#9FA6B2] mt-1">Esquemas PYME y corporativos para Frontier y Versa.</p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={handleQuotePlan}
                className="inline-flex items-center gap-2 bg-[#C3002F] hover:bg-[#A10027] text-white text-sm font-bold px-6 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Solicitar evaluación financiera</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Live Calculator Column */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 bg-[#1A1F26] border-t lg:border-t-0 lg:border-l border-white/12 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white">Simulador rápido de cuotas</h3>
                <p className="text-xs text-[#9FA6B2] mt-1">
                  Estima una cuota mensual referencial con tasa anual estimada del 14%.
                </p>
              </div>

              <div>
                <label
                  htmlFor="sim-model"
                  className="block text-xs font-semibold text-[#D4D8DF] mb-1.5"
                >
                  Modelo de referencia
                </label>
                <select
                  id="sim-model"
                  value={selectedModelId}
                  onChange={(e) => handleModelChange(e.target.value)}
                  className="w-full bg-[#121417] border border-white/15 focus:border-[#C3002F] rounded-md px-3.5 py-2.5 text-sm text-white font-semibold outline-none transition-colors"
                >
                  {NISSAN_MODELS.map((car) => (
                    <option key={car.id} value={car.id}>
                      {car.name} {car.year} — ${car.numericPrice.toLocaleString('en-US')}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sim-price"
                  className="block text-xs font-semibold text-[#D4D8DF] mb-1.5"
                >
                  Valor estimado del vehículo (USD)
                </label>
                <input
                  id="sim-price"
                  type="number"
                  min={10000}
                  max={150000}
                  step={500}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-[#121417] border border-white/15 focus:border-[#C3002F] rounded-md px-3.5 py-2.5 text-sm font-mono tabular-nums text-white font-semibold outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="sim-down"
                    className="block text-xs font-semibold text-[#D4D8DF] mb-1.5"
                  >
                    Inicial (%)
                  </label>
                  <select
                    id="sim-down"
                    value={downPercent}
                    onChange={(e) => setDownPercent(Number(e.target.value))}
                    className="w-full bg-[#121417] border border-white/15 focus:border-[#C3002F] rounded-md px-3.5 py-2.5 text-sm font-mono tabular-nums text-white font-semibold outline-none transition-colors"
                  >
                    <option value={30}>30%</option>
                    <option value={40}>40%</option>
                    <option value={50}>50%</option>
                    <option value={60}>60%</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sim-months"
                    className="block text-xs font-semibold text-[#D4D8DF] mb-1.5"
                  >
                    Plazo
                  </label>
                  <select
                    id="sim-months"
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                    className="w-full bg-[#121417] border border-white/15 focus:border-[#C3002F] rounded-md px-3.5 py-2.5 text-sm font-mono tabular-nums text-white font-semibold outline-none transition-colors"
                  >
                    <option value={12}>12 meses</option>
                    <option value={24}>24 meses</option>
                    <option value={36}>36 meses</option>
                    <option value={48}>48 meses</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12 space-y-4">
              <dl className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-[#9FA6B2]">Inicial estimada ({downPercent}%)</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">
                    ${calculation.downPayment.toLocaleString('en-US')}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9FA6B2]">Monto a financiar</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">
                    ${calculation.financedAmount.toLocaleString('en-US')}
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-white/12 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#9FA6B2]">Cuota mensual estimada</p>
                  <p className="text-3xl font-extrabold font-mono text-white tabular-nums mt-0.5">
                    ${calculation.installment.toLocaleString('en-US')}
                    <span className="text-sm font-normal text-[#9FA6B2]"> / mes</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleQuotePlan}
                  className="px-4 py-2.5 bg-white hover:bg-[#F3F4F6] text-[#121417] text-xs font-bold rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Cotizar plan
                </button>
              </div>

              <p className="text-[11px] text-[#8A929F] leading-relaxed">
                Cálculo exclusivamente referencial. No incluye seguro de casco, gastos administrativos ni variaciones de tasa bancaria.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
