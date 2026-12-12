import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  RefreshCw,
} from 'lucide-react';
import type { Dealership } from '../data/nissanData';

// Uses Maps JavaScript API, AdvancedMarkerElement, and Places API (New) Place.searchByText:
// https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio

interface DealershipMapProps {
  dealer: Dealership;
  onScheduleVisit: (dealershipLabel: string) => void;
}

interface ResolvedPlace {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
  nationalPhoneNumber?: string;
  weekdayDescriptions?: string[];
}

const VENEZUELA_OVERVIEW_CENTER: google.maps.LatLngLiteral = {
  lat: 8.5,
  lng: -66.5,
};

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();

function buildMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function buildMapsDirectionsUrl(destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

interface PlaceMarkerProps {
  place: ResolvedPlace;
  isSelected: boolean;
  onSelect: () => void;
  onClose: () => void;
  onSchedule: () => void;
}

function PlaceMarker({
  place,
  isSelected,
  onSelect,
  onClose,
  onSchedule,
}: PlaceMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const directionsUrl = buildMapsDirectionsUrl(
    `${place.location.lat},${place.location.lng}`
  );
  const viewUrl =
    place.googleMapsURI ??
    buildMapsSearchUrl(`${place.displayName} ${place.formattedAddress}`);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={onSelect}
        zIndex={isSelected ? 10 : 1}
      >
        <Pin
          background={isSelected ? '#C3002F' : '#121417'}
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          scale={isSelected ? 1.2 : 1}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={290}
          onCloseClick={onClose}
        >
          <div className="p-1 text-[#121417] space-y-2 font-sans">
            <h5 className="text-sm font-extrabold leading-snug">
              {place.displayName}
            </h5>
            {place.formattedAddress && (
              <p className="text-xs text-[#4B5563] leading-relaxed">
                {place.formattedAddress}
              </p>
            )}
            {place.nationalPhoneNumber && (
              <p className="text-xs font-mono text-[#121417] tabular-nums">
                {place.nationalPhoneNumber}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-[#E5E7EB]">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#C3002F] hover:bg-[#A10027] text-white text-[11px] font-bold rounded transition-colors"
              >
                <Navigation className="w-3 h-3" />
                <span>Cómo llegar</span>
              </a>
              <a
                href={viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D1D5DB] hover:border-[#121417] text-[#121417] text-[11px] font-semibold rounded transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Google Maps</span>
              </a>
              <button
                type="button"
                onClick={onSchedule}
                className="text-[11px] font-bold text-[#121417] hover:text-[#C3002F] underline underline-offset-2 ml-auto"
              >
                Cotizar
              </button>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface InteractiveDealerCanvasProps {
  dealerId: string;
  dealerCity: string;
  dealerBranch: string;
  dealerLabel: string;
  onScheduleVisit: (dealershipLabel: string) => void;
}

function InteractiveDealerCanvas({
  dealerId,
  dealerCity,
  dealerBranch,
  dealerLabel,
  onScheduleVisit,
}: InteractiveDealerCanvasProps) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const coreLibrary = useMapsLibrary('core');

  const [resultsByKey, setResultsByKey] = useState<Record<string, ResolvedPlace[]>>({});
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);

  const inFlightRef = useRef<{ key: string; promise: Promise<ResolvedPlace[]> } | null>(
    null
  );
  const lastFetchedKeyRef = useRef<string | null>(null);
  const resultsCacheRef = useRef<Record<string, ResolvedPlace[]>>({});

  const textQuery = `Nissan ${dealerCity} ${dealerBranch}, Venezuela`;
  const requestKey = `${dealerId}::${retryNonce}`;
  const placesReady = Boolean(placesLibrary);

  const fitMapToPlaces = useCallback(
    (places: ResolvedPlace[]) => {
      if (!map || places.length === 0) return;
      if (places.length === 1 || !coreLibrary) {
        map.panTo(places[0].location);
        map.setZoom(15);
        return;
      }
      const bounds = new coreLibrary.LatLngBounds();
      places.forEach((p) => bounds.extend(p.location));
      map.fitBounds(bounds, 56);
    },
    [map, coreLibrary]
  );

  useEffect(() => {
    if (!placesReady || !placesLibrary) return;

    const cached = resultsCacheRef.current[dealerId];
    if (cached && retryNonce === 0) {
      setErrorMessage(null);
      setLoading(false);
      setSelectedPlaceId(cached[0]?.id ?? null);
      fitMapToPlaces(cached);
      return;
    }

    if (lastFetchedKeyRef.current === requestKey && !inFlightRef.current) {
      return;
    }

    let cancelled = false;
    setLoading(true);
    setErrorMessage(null);

    const runSearch = async (): Promise<ResolvedPlace[]> => {
      const response = await placesLibrary.Place.searchByText({
        textQuery,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'googleMapsURI',
          'nationalPhoneNumber',
          'regularOpeningHours',
        ],
        language: 'es',
        region: 'VE',
        maxResultCount: 5,
      });

      const rawPlaces = response.places ?? [];
      return rawPlaces
        .filter((p) => Boolean(p.location))
        .map((p) => ({
          id: p.id,
          displayName: p.displayName ?? `Nissan ${dealerCity}`,
          formattedAddress: p.formattedAddress ?? '',
          location: {
            lat: p.location!.lat(),
            lng: p.location!.lng(),
          },
          googleMapsURI: p.googleMapsURI ?? undefined,
          nationalPhoneNumber: p.nationalPhoneNumber ?? undefined,
          weekdayDescriptions: p.regularOpeningHours?.weekdayDescriptions ?? undefined,
        }));
    };

    const sharedPromise =
      inFlightRef.current?.key === requestKey
        ? inFlightRef.current.promise
        : runSearch();

    inFlightRef.current = { key: requestKey, promise: sharedPromise };

    sharedPromise
      .then((resolved) => {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        resultsCacheRef.current[dealerId] = resolved;
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        setResultsByKey((prev) => ({ ...prev, [dealerId]: resolved }));
        setSelectedPlaceId(resolved[0]?.id ?? null);
        setLoading(false);
        fitMapToPlaces(resolved);
      })
      .catch((err: unknown) => {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        console.error('Error querying Google Maps Places API:', err);
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        setLoading(false);
        setErrorMessage(
          'No se pudo cargar la ubicación desde Google Maps. Verifica tu conexión o intenta de nuevo.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [
    dealerId,
    dealerCity,
    textQuery,
    requestKey,
    placesReady,
    placesLibrary,
    retryNonce,
    fitMapToPlaces,
  ]);

  const places = useMemo(() => resultsByKey[dealerId] ?? [], [resultsByKey, dealerId]);
  const selectedPlace = places.find((p) => p.id === selectedPlaceId) ?? places[0] ?? null;

  function handleSelectFromList(place: ResolvedPlace) {
    setSelectedPlaceId(place.id);
    if (map) {
      map.panTo(place.location);
      map.setZoom(16);
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative w-full h-[380px] sm:h-[430px] rounded-md overflow-hidden border border-[#DCE0E6] bg-[#EAECEF]">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={VENEZUELA_OVERVIEW_CENTER}
          defaultZoom={6}
          gestureHandling="greedy"
          mapTypeControl={false}
          streetViewControl={false}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          {places.map((place) => (
            <PlaceMarker
              key={place.id}
              place={place}
              isSelected={place.id === selectedPlaceId}
              onSelect={() => handleSelectFromList(place)}
              onClose={() => setSelectedPlaceId(null)}
              onSchedule={() => onScheduleVisit(dealerLabel)}
            />
          ))}
        </GoogleMap>

        {loading && (
          <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-2 bg-white/95 border border-[#DCE0E6] rounded-md px-3 py-2 text-xs font-semibold text-[#121417] shadow-sm">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C3002F]" />
            <span>Buscando sede en Google Maps...</span>
          </div>
        )}
      </div>

      {errorMessage ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-md border border-[#E2E5EA] bg-[#F8F9FA] text-xs">
          <p className="text-[#3A404B]">{errorMessage}</p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setRetryNonce((n) => n + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#121417] hover:bg-[#C3002F] text-white font-bold rounded-md transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reintentar</span>
            </button>
            <a
              href={buildMapsSearchUrl(textQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-[#CFD5DE] hover:border-[#121417] text-[#121417] font-bold rounded-md transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Abrir en Google Maps</span>
            </a>
          </div>
        </div>
      ) : places.length > 0 && selectedPlace ? (
        <div className="space-y-3">
          {places.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {places.map((place) => {
                const active = place.id === selectedPlace.id;
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => handleSelectFromList(place)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#C3002F] border-[#C3002F] text-white'
                        : 'bg-[#F4F5F7] border-[#DCE0E6] text-[#121417] hover:border-[#121417]'
                    }`}
                  >
                    {place.displayName}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#ECEEF2]">
            <div className="min-w-0 space-y-1">
              <p className="text-sm font-bold text-[#121417] truncate">
                {selectedPlace.displayName}
              </p>
              {selectedPlace.formattedAddress && (
                <p className="text-xs text-[#555C68]">{selectedPlace.formattedAddress}</p>
              )}
              {selectedPlace.nationalPhoneNumber && (
                <p className="inline-flex items-center gap-1.5 text-xs font-mono text-[#121417] tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-[#555C68]" />
                  <span>{selectedPlace.nationalPhoneNumber}</span>
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={buildMapsDirectionsUrl(
                  `${selectedPlace.location.lat},${selectedPlace.location.lng}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#C3002F] hover:bg-[#A10027] text-white text-xs font-bold rounded-md transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Cómo llegar</span>
              </a>
              <a
                href={
                  selectedPlace.googleMapsURI ??
                  buildMapsSearchUrl(
                    `${selectedPlace.displayName} ${selectedPlace.formattedAddress}`
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#CFD5DE] hover:border-[#121417] text-[#121417] text-xs font-bold rounded-md transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir en Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      ) : !loading ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#ECEEF2] text-xs">
          <p className="text-[#555C68]">
            No se encontraron resultados verificados para {dealerLabel}. Puedes buscar directamente en Google Maps.
          </p>
          <a
            href={buildMapsSearchUrl(textQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#121417] hover:bg-[#C3002F] text-white font-bold rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Buscar en Google Maps</span>
          </a>
        </div>
      ) : null}
    </div>
  );
}

export function DealershipMap({ dealer, onScheduleVisit }: DealershipMapProps) {
  const dealerLabel = `${dealer.city} — ${dealer.branch}`;
  const query = `Nissan ${dealer.city} ${dealer.branch}, Venezuela`;

  if (!MAPS_API_KEY) {
    return (
      <div className="h-full flex flex-col justify-between space-y-6">
        <div className="w-full h-[320px] sm:h-[360px] rounded-md border border-[#DCE0E6] studio-blueprint-grid flex flex-col items-center justify-center p-6 text-center">
          <div className="w-12 h-12 rounded-md bg-[#121417] text-white flex items-center justify-center mb-4">
            <MapPin className="w-5 h-5 text-[#F43F5E]" />
          </div>
          <p className="text-xs font-semibold text-[#C3002F]">{dealer.region}</p>
          <h4 className="text-lg font-extrabold text-[#121417] mt-1">
            Nissan {dealerLabel}
          </h4>
          <p className="text-xs text-[#555C68] max-w-md mt-2 leading-relaxed">
            Para mostrar el mapa interactivo incrustado de Google Maps, habilita la integración de Google Maps Platform en la configuración del proyecto. Mientras tanto, puedes abrir la ubicación directa en Google Maps.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
            <a
              href={buildMapsSearchUrl(query)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C3002F] hover:bg-[#A10027] text-white text-xs font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Abrir en Google Maps</span>
            </a>
            <a
              href={buildMapsDirectionsUrl(query)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#CFD5DE] hover:border-[#121417] text-[#121417] text-xs font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Cómo llegar</span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#ECEEF2] text-xs">
          <span className="text-[#555C68]">{dealer.address}</span>
          <button
            type="button"
            onClick={() => onScheduleVisit(dealerLabel)}
            className="font-bold text-[#121417] hover:text-[#C3002F] transition-colors whitespace-nowrap"
          >
            Agendar visita en esta sede →
          </button>
        </div>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['marker', 'places']}
      language="es"
      region="VE"
    >
      <InteractiveDealerCanvas
        dealerId={dealer.id}
        dealerCity={dealer.city}
        dealerBranch={dealer.branch}
        dealerLabel={dealerLabel}
        onScheduleVisit={onScheduleVisit}
      />
    </APIProvider>
  );
}
