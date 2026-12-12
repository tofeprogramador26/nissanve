import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  DEALERSHIPS,
  NISSAN_MODELS,
  type QuoteRecord,
} from '../data/nissanData';

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialModelId?: string;
  initialDealership?: string;
  initialFinancing?: boolean;
  initialComments?: string;
  recentQuotes: QuoteRecord[];
  onSubmitQuote: (record: QuoteRecord) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
}

const DEFAULT_DEALER = `${DEALERSHIPS[0].city} — ${DEALERSHIPS[0].branch}`;

export function QuoteDrawer({
  isOpen,
  onClose,
  initialModelId,
  initialDealership,
  initialFinancing = false,
  initialComments = '',
  recentQuotes,
  onSubmitQuote,
}: QuoteDrawerProps) {
  const [modelId, setModelId] = useState(initialModelId || NISSAN_MODELS[0].id);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dealership, setDealership] = useState(initialDealership || DEFAULT_DEALER);
  const [wantsFinancing, setWantsFinancing] = useState(initialFinancing);
  const [comments, setComments] = useState(initialComments);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<QuoteRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedRecord(null);
    setErrors({});
    setModelId(initialModelId || NISSAN_MODELS[0].id);
    setDealership(initialDealership || DEFAULT_DEALER);
    setWantsFinancing(initialFinancing);
    setComments(initialComments);
  }, [isOpen, initialModelId, initialDealership, initialFinancing, initialComments]);

  if (!isOpen) return null;

  const selectedModel =
    NISSAN_MODELS.find((car) => car.id === modelId) ?? NISSAN_MODELS[0];

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Ingresa tu nombre y apellido.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Ingresa un número de teléfono o WhatsApp válido (mín. 10 dígitos).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    return nextErrors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const code = `NIS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: QuoteRecord = {
      reference: code,
      modelName: `${selectedModel.name} ${selectedModel.year}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      dealership,
      wantsFinancing,
      comments: comments.trim(),
      createdAt: new Date().toLocaleDateString('es-VE', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    onSubmitQuote(record);
    setSubmittedRecord(record);
  }

  function handleNewQuote() {
    setSubmittedRecord(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setComments('');
    setErrors({});
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-[#E2E5EA] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#121417] text-white flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#F43F5E]">Atención comercial directa</p>
            <h2 id="quote-drawer-title" className="text-lg font-extrabold mt-0.5">
              Cotizar Nissan 2026
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de cotización"
            className="w-10 h-10 rounded-md bg-white/10 hover:bg-[#C3002F] text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {submittedRecord ? (
            <div className="py-6 space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-mono font-semibold text-emerald-700 tabular-nums">
                    Solicitud {submittedRecord.reference} confirmada
                  </p>
                  <h3 className="text-xl font-extrabold text-[#121417] mt-1">
                    Hemos registrado tu cotización
                  </h3>
                  <p className="text-sm text-[#555C68] mt-1.5 leading-relaxed">
                    Gracias, <span className="font-semibold text-[#121417]">{submittedRecord.fullName}</span>. Un asesor de{' '}
                    <span className="font-semibold text-[#121417]">Nissan {submittedRecord.dealership}</span> te contactará con disponibilidad, condiciones vigentes y detalles de entrega.
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#ECEEF2] border-y border-[#ECEEF2] text-xs">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#555C68]">Referencia</dt>
                  <dd className="font-mono font-semibold text-[#121417] tabular-nums">
                    {submittedRecord.reference}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#555C68]">Modelo</dt>
                  <dd className="font-semibold text-[#121417]">{submittedRecord.modelName}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#555C68]">Concesionario</dt>
                  <dd className="font-semibold text-[#121417] text-right">
                    {submittedRecord.dealership}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#555C68]">Financiamiento CrediNissan</dt>
                  <dd className="font-semibold text-[#121417]">
                    {submittedRecord.wantsFinancing ? 'Solicitado' : 'Compra de contado'}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#555C68]">Contacto</dt>
                  <dd className="font-semibold text-[#121417] text-right">
                    {submittedRecord.phone} · {submittedRecord.email}
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleNewQuote}
                  className="py-3 px-4 border border-[#CFD5DE] hover:border-[#121417] text-[#121417] text-xs font-bold rounded-md transition-colors"
                >
                  Cotizar otro modelo
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="py-3 px-4 bg-[#121417] hover:bg-[#C3002F] text-white text-xs font-bold rounded-md transition-colors"
                >
                  Volver al catálogo
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="quote-model"
                  className="block text-xs font-bold text-[#121417] mb-1.5"
                >
                  Modelo Nissan 2026
                </label>
                <select
                  id="quote-model"
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#F4F5F7] border border-[#D8DCE3] focus:border-[#121417] focus:bg-white rounded-md outline-none transition-colors"
                >
                  {NISSAN_MODELS.map((car) => (
                    <option key={car.id} value={car.id}>
                      {car.name} {car.year} — {car.priceLabel}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-[#555C68] mt-1">
                  {selectedModel.segmentLabel} · {selectedModel.version}
                </p>
              </div>

              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-bold text-[#121417] mb-1.5"
                >
                  Nombre y apellido
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8DCE3] focus:border-[#121417] rounded-md outline-none transition-colors"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#C3002F] font-medium mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-bold text-[#121417] mb-1.5"
                  >
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+58 412 555 0192"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8DCE3] focus:border-[#121417] rounded-md outline-none transition-colors"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#C3002F] font-medium mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-xs font-bold text-[#121417] mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8DCE3] focus:border-[#121417] rounded-md outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#C3002F] font-medium mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-dealer"
                  className="block text-xs font-bold text-[#121417] mb-1.5"
                >
                  Ciudad y concesionario
                </label>
                <select
                  id="quote-dealer"
                  value={dealership}
                  onChange={(e) => setDealership(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8DCE3] focus:border-[#121417] rounded-md outline-none transition-colors"
                >
                  {DEALERSHIPS.map((dealer) => {
                    const label = `${dealer.city} — ${dealer.branch}`;
                    return (
                      <option key={dealer.id} value={label}>
                        {label}
                      </option>
                    );
                  })}
                  <option value="San Cristóbal — Av. Ferrero Tamayo">
                    San Cristóbal — Av. Ferrero Tamayo
                  </option>
                </select>
              </div>

              <label className="flex items-start gap-3 py-3 border-y border-[#ECEEF2] text-xs font-semibold text-[#121417]">
                <input
                  type="checkbox"
                  checked={wantsFinancing}
                  onChange={(e) => setWantsFinancing(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-[#C3002F]"
                />
                <span>Deseo recibir opciones de financiamiento CrediNissan 2026</span>
              </label>

              <div>
                <label
                  htmlFor="quote-comments"
                  className="block text-xs font-bold text-[#121417] mb-1.5"
                >
                  Comentario o versión preferida (opcional)
                </label>
                <textarea
                  id="quote-comments"
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Indica color de preferencia, versión o si requieres atención para flota..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8DCE3] focus:border-[#121417] rounded-md outline-none resize-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C3002F] hover:bg-[#A10027] text-white font-bold py-3.5 px-6 rounded-md text-sm transition-colors duration-150"
              >
                Enviar solicitud de cotización
              </button>
            </form>
          )}

          {/* Recent local quote history if user already sent requests */}
          {recentQuotes.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#E2E5EA]">
              <h3 className="text-xs font-bold text-[#555C68] mb-3">
                Solicitudes recientes en este navegador ({recentQuotes.length})
              </h3>
              <ul className="divide-y divide-[#ECEEF2] text-xs">
                {recentQuotes.slice(0, 3).map((item) => (
                  <li key={item.reference} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-[#121417] truncate">{item.modelName}</p>
                      <p className="text-[#555C68] truncate">{item.dealership}</p>
                    </div>
                    <div className="text-right shrink-0 font-mono text-[11px] text-[#555C68] tabular-nums">
                      <span className="block text-[#121417] font-semibold">{item.reference}</span>
                      <span>{item.createdAt}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
