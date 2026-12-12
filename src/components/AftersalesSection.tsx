import { useState } from 'react';
import { ArrowRight, Clock, Map as MapIcon, MapPin, Phone } from 'lucide-react';
import {
  AFTERSALES_PILLARS,
  DEALERSHIPS,
  INNOVATION_HIGHLIGHTS,
  type SegmentKey,
} from '../data/nissanData';
import { DealershipMap } from './DealershipMap';

export type DealerTab = 'info' | 'map';

interface AftersalesSectionProps {
  activeDealerTab: DealerTab;
  onDealerTabChange: (tab: DealerTab) => void;
  onScheduleVisit: (dealershipLabel: string) => void;
  onApplyInnovationFilter: (segment: SegmentKey, query: string) => void;
}

export function AftersalesSection({
  activeDealerTab,
  onDealerTabChange,
  onScheduleVisit,
  onApplyInnovationFilter,
}: AftersalesSectionProps) {
  const [selectedDealerId, setSelectedDealerId] = useState<string>(DEALERSHIPS[0].id);

  const activeDealer =
    DEALERSHIPS.find((dealer) => dealer.id === selectedDealerId) ?? DEALERSHIPS[0];

  return (
    <>
      {/* Postventa & Dealership Network */}
      <section
        id="postventa"
        aria-labelledby="aftersales-heading"
        className="py-16 sm:py-22 bg-white border-b border-[#E2E5EA] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#C3002F] mb-2">
              <span className="w-6 h-[2px] bg-[#C3002F]" aria-hidden="true" />
              <span>Respaldo y servicio oficial</span>
            </div>
            <h2
              id="aftersales-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#121417] tracking-tight"
            >
              Postventa certificada y red nacional
            </h2>
            <p className="text-sm sm:text-base text-[#555C68] mt-2 leading-relaxed">
              Cada vehículo Nissan 2026 cuenta con cobertura de garantía oficial, repuestos genuinos y soporte técnico especializado en las principales ciudades del país.
            </p>
          </div>

          {/* Numbered Editorial 4-Column Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mb-16">
            {AFTERSALES_PILLARS.map((pillar) => (
              <div key={pillar.index} className="pt-5 border-t border-[#121417]/20">
                <span className="font-mono text-xs font-semibold text-[#C3002F] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="text-base font-bold text-[#121417] mt-2 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#555C68] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>

          {/* Interactive Dealership Network Directory */}
          <div
            id="red-concesionarios"
            className="scroll-mt-24 border border-[#E2E5EA] rounded-md bg-[#F8F9FA] p-6 sm:p-8 lg:p-10"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2E5EA]">
              <div>
                <h3 className="text-xl font-extrabold text-[#121417]">
                  Red de concesionarios en Venezuela
                </h3>
                <p className="text-xs sm:text-sm text-[#555C68] mt-1">
                  Selecciona una sede para ver sus datos o ubicarla directamente en Google Maps ({DEALERSHIPS.length} sedes).
                </p>
              </div>

              {/* Segmented View Tabs: Info vs Google Maps */}
              <div
                role="tablist"
                aria-label="Modo de visualización de concesionarios"
                className="inline-flex bg-[#E7E9ED] p-1 rounded-md self-start md:self-auto shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDealerTab === 'info'}
                  onClick={() => onDealerTabChange('info')}
                  className={`px-3.5 py-2 text-xs font-bold rounded transition-colors whitespace-nowrap ${
                    activeDealerTab === 'info'
                      ? 'bg-white text-[#121417] shadow-sm'
                      : 'text-[#555C68] hover:text-[#121417]'
                  }`}
                >
                  Datos de sede
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDealerTab === 'map'}
                  onClick={() => onDealerTabChange('map')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded transition-colors whitespace-nowrap ${
                    activeDealerTab === 'map'
                      ? 'bg-[#121417] text-white shadow-sm'
                      : 'text-[#555C68] hover:text-[#121417]'
                  }`}
                >
                  <MapIcon className="w-3.5 h-3.5" />
                  <span>Mapa Google Maps</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-stretch">
              {/* Selector List */}
              <div
                className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2 content-start"
                role="tablist"
                aria-label="Seleccionar concesionario Nissan"
              >
                {DEALERSHIPS.map((dealer) => {
                  const isSelected = dealer.id === activeDealer.id;
                  return (
                    <button
                      key={dealer.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDealerId(dealer.id)}
                      className={`text-left px-3.5 py-3 rounded-md border transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#121417] border-[#121417] text-white'
                          : 'bg-white border-[#E2E5EA] text-[#121417] hover:border-[#121417]/50'
                      }`}
                    >
                      <span className="block text-xs font-bold truncate">{dealer.city}</span>
                      <span
                        className={`block text-[11px] truncate mt-0.5 ${
                          isSelected ? 'text-white/75' : 'text-[#555C68]'
                        }`}
                      >
                        {dealer.branch}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Branch Content: Info OR Google Maps */}
              <div className="lg:col-span-8 flex flex-col justify-between bg-white border border-[#E2E5EA] rounded-md p-6 sm:p-7">
                {activeDealerTab === 'map' ? (
                  <DealershipMap
                    dealer={activeDealer}
                    onScheduleVisit={onScheduleVisit}
                  />
                ) : (
                  <>
                    <div>
                      <p className="text-xs font-semibold text-[#C3002F]">
                        {activeDealer.region}
                      </p>
                      <h4 className="text-2xl font-extrabold text-[#121417] mt-1">
                        Nissan {activeDealer.city} — {activeDealer.branch}
                      </h4>

                      <dl className="mt-5 space-y-3 text-sm text-[#2A303A]">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 text-[#555C68] shrink-0 mt-1" />
                          <div>
                            <dt className="sr-only">Dirección</dt>
                            <dd>{activeDealer.address}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="w-4 h-4 text-[#555C68] shrink-0 mt-1" />
                          <div>
                            <dt className="sr-only">Horario</dt>
                            <dd>{activeDealer.hours}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Phone className="w-4 h-4 text-[#555C68] shrink-0 mt-1" />
                          <div>
                            <dt className="sr-only">Teléfono</dt>
                            <dd className="font-mono text-xs sm:text-sm tabular-nums">
                              {activeDealer.phone}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      <p className="mt-5 pt-4 border-t border-[#ECEEF2] text-xs text-[#555C68]">
                        <span className="font-semibold text-[#121417]">Servicios: </span>
                        {activeDealer.services.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onScheduleVisit(`${activeDealer.city} — ${activeDealer.branch}`)
                        }
                        className="inline-flex items-center gap-2 bg-[#121417] hover:bg-[#C3002F] text-white text-xs font-bold px-5 py-3 rounded-md transition-colors duration-150 whitespace-nowrap"
                      >
                        <span>Agendar visita o cotizar</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDealerTabChange('map')}
                        className="inline-flex items-center gap-2 bg-white border border-[#CFD5DE] hover:border-[#121417] text-[#121417] text-xs font-bold px-5 py-3 rounded-md transition-colors duration-150 whitespace-nowrap"
                      >
                        <MapIcon className="w-4 h-4 text-[#C3002F]" />
                        <span>Ver en Google Maps</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Novedades Tecnológicas 2026 (Asymmetric Editorial Row) */}
      <section
        id="novedades"
        aria-labelledby="news-heading"
        className="py-16 bg-[#F4F5F7] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-[#C3002F] mb-2">
                <span className="w-6 h-[2px] bg-[#C3002F]" aria-hidden="true" />
                <span>Novedades 2026</span>
              </div>
              <h2
                id="news-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#121417] tracking-tight"
              >
                Ingeniería y sistemas destacados
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {INNOVATION_HIGHLIGHTS.map((item, idx) => (
              <article
                key={item.title}
                className={`bg-white border border-[#E2E5EA] rounded-md p-7 flex flex-col justify-between ${
                  idx === 0 ? 'lg:col-span-5' : idx === 1 ? 'lg:col-span-4' : 'lg:col-span-3'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-[#C3002F]">{item.label}</p>
                  <h3 className="text-lg font-extrabold text-[#121417] mt-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#555C68] mt-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECEEF2]">
                  <button
                    type="button"
                    onClick={() => onApplyInnovationFilter(item.segment, item.filterQuery)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#121417] hover:text-[#C3002F] transition-colors whitespace-nowrap"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
