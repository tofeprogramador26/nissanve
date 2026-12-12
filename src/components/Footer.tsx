import { useState } from 'react';
import { X } from 'lucide-react';
import type { SegmentKey } from '../data/nissanData';
import { NissanBrandMark } from './NissanBrandMark';

interface FooterProps {
  onSelectSegment: (segment: SegmentKey) => void;
  onOpenQuote: () => void;
  onOpenCompare: () => void;
  onOpenDealerMap: () => void;
}

type LegalTopic = 'terminos' | 'privacidad' | 'especificaciones' | null;

const LEGAL_CONTENT: Record<Exclude<LegalTopic, null>, { title: string; body: string }> = {
  terminos: {
    title: 'Términos y condiciones de referencia',
    body: 'La información comercial publicada en este portal tiene carácter orientativo para Venezuela. Los precios mostrados son referenciales, expresados en USD equivalentes, y pueden variar según versión, aranceles, disponibilidad de inventario y condiciones vigentes en cada concesionario autorizado. Este sitio integra funciones de Google Maps sujetas a las Condiciones de Servicio Adicionales de Google Maps/Google Earth.',
  },
  privacidad: {
    title: 'Protección de datos en cotizaciones',
    body: 'Los datos ingresados en el formulario de cotización (nombre, teléfono, correo electrónico y concesionario seleccionado) se utilizan exclusivamente para simular y registrar tu solicitud de referencia localmente en tu navegador. El uso de mapas interactivos se rige además por la Política de Privacidad de Google.',
  },
  especificaciones: {
    title: 'Especificaciones técnicas sujetas a cambio',
    body: 'Las fichas técnicas, cifras de potencia, autonomía eléctrica, colores exteriores y niveles de equipamiento corresponden a la gama 2026 y pueden variar según lote de importación y mercado regional (incluyendo versiones Versa, Kicks Play y Navara / Frontier).',
  },
};

export function Footer({
  onSelectSegment,
  onOpenQuote,
  onOpenCompare,
  onOpenDealerMap,
}: FooterProps) {
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);

  return (
    <footer className="bg-[#121417] text-[#A3AAB5] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <a href="#inicio" className="inline-flex items-center gap-2.5 text-white">
              <NissanBrandMark className="w-7 h-7 text-[#C3002F]" />
              <span className="text-base font-extrabold tracking-[0.14em]">NISSAN</span>
            </a>
            <p className="text-xs leading-relaxed text-[#9FA6B2]">
              Portal comercial de la gama Nissan 2026 en Venezuela. Línea de atención nacional:{' '}
              <span className="font-mono text-white tabular-nums">0800-NISSAN-VE</span>.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                {
                  label: 'Instagram',
                  title: 'Nissan en Instagram (@nissan)',
                  href: 'https://www.instagram.com/nissan/',
                  path: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z',
                },
                {
                  label: 'YouTube',
                  title: 'Nissan LATAM en YouTube (@NissanLatam)',
                  href: 'https://www.youtube.com/@NissanLatam',
                  path: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z',
                },
                {
                  label: 'X',
                  title: 'Nissan Venezuela en X (@Nissan_ve)',
                  href: 'https://x.com/Nissan_ve',
                  path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.title}
                  aria-label={social.title}
                  className="w-9 h-9 rounded-md border border-white/12 hover:border-[#C3002F] hover:bg-[#C3002F] text-white flex items-center justify-center transition-colors duration-150"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Modelos 2026 */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">Modelos 2026</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSegment('todos')}
                  className="hover:text-white transition-colors"
                >
                  Ver toda la gama (13)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSegment('sedanes')}
                  className="hover:text-white transition-colors"
                >
                  Sedanes y Deportivo Z
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSegment('suvs')}
                  className="hover:text-white transition-colors"
                >
                  SUVs y Crossovers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSegment('pickups')}
                  className="hover:text-white transition-colors"
                >
                  Nissan Frontier PRO-4X
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSegment('electricos')}
                  className="hover:text-white transition-colors"
                >
                  Nissan LEAF 100% EV
                </button>
              </li>
            </ul>
          </div>

          {/* Cotización y Financiamiento */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">Cotización y Financiamiento</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="hover:text-white transition-colors"
                >
                  Solicitar cotización directa
                </button>
              </li>
              <li>
                <a href="#financiamiento" className="hover:text-white transition-colors">
                  Simulador de cuotas 2026
                </a>
              </li>
              <li>
                <a href="#financiamiento" className="hover:text-white transition-colors">
                  Planes corporativos y flotas
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCompare}
                  className="hover:text-white transition-colors"
                >
                  Comparador técnico
                </button>
              </li>
            </ul>
          </div>

          {/* Postventa y Red */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">Postventa y Red</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#postventa" className="hover:text-white transition-colors">
                  Mantenimiento programado
                </a>
              </li>
              <li>
                <a href="#postventa" className="hover:text-white transition-colors">
                  Repuestos genuinos
                </a>
              </li>
              <li>
                <a href="#red-concesionarios" className="hover:text-white transition-colors">
                  Concesionarios autorizados
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDealerMap}
                  className="hover:text-white transition-colors"
                >
                  Mapa en Google Maps
                </button>
              </li>
              <li>
                <a href="#novedades" className="hover:text-white transition-colors">
                  Novedades tecnológicas
                </a>
              </li>
            </ul>
          </div>

          {/* Legales */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">Legales</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('terminos')}
                  className="hover:text-white transition-colors"
                >
                  Términos y condiciones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('privacidad')}
                  className="hover:text-white transition-colors"
                >
                  Política de privacidad
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('especificaciones')}
                  className="hover:text-white transition-colors"
                >
                  Especificaciones y versiones
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7E8694]">
          <p>© 2026 Nissan Venezuela. Imágenes y precios de carácter referencial.</p>
          <p>Garantía oficial sujeta a póliza vigente en concesionario.</p>
        </div>
      </div>

      {/* Inline Legal Notice Modal */}
      {legalTopic && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalTopic(null)}
        >
          <div
            className="bg-white text-[#121417] rounded-md max-w-md w-full p-6 border border-[#E2E5EA] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h4 id="legal-modal-title" className="text-base font-extrabold">
                {LEGAL_CONTENT[legalTopic].title}
              </h4>
              <button
                type="button"
                onClick={() => setLegalTopic(null)}
                aria-label="Cerrar aviso legal"
                className="p-1 text-[#555C68] hover:text-[#121417]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#555C68] mt-3 leading-relaxed">
              {LEGAL_CONTENT[legalTopic].body}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalTopic(null)}
                className="px-4 py-2 bg-[#121417] hover:bg-[#C3002F] text-white text-xs font-bold rounded-md transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
