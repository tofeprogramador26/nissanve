import { useState } from 'react';
import type { NissanModel, PaintSwatch, SilhouetteType } from '../data/nissanData';

interface VehicleVisualProps {
  model: NissanModel;
  activeSwatch?: PaintSwatch;
  mode?: 'auto' | 'blueprint';
  className?: string;
  showDimensions?: boolean;
  interactiveHover?: boolean;
  eager?: boolean;
  preloadAllSwatches?: boolean;
}

export function getNativeAspectClass(modelId: string): string {
  if (modelId === 'frontier-2026' || modelId === 'rogue-2026' || modelId === 'leaf-2026') {
    return 'aspect-[16/9]';
  }
  if (modelId === 'versa-2026') return 'aspect-[3/2]';
  return 'aspect-[4/3]';
}

export function getCardAspectClass(modelId: string): string {
  if (modelId === 'frontier-2026' || modelId === 'rogue-2026' || modelId === 'leaf-2026') {
    return 'aspect-[16/9] sm:aspect-[4/3]';
  }
  if (modelId === 'versa-2026') return 'aspect-[3/2] sm:aspect-[4/3]';
  return 'aspect-[4/3]';
}

function getFocalClass(modelId: string): string {
  if (modelId === 'frontier-2026') return 'object-center sm:object-[72%_center]';
  if (modelId === 'rogue-2026' || modelId === 'leaf-2026') {
    return 'object-center sm:object-[68%_center]';
  }
  return 'object-center';
}

interface SilhouetteGeometry {
  body: string;
  roof?: string;
  window: string;
  beltline: string;
  headlight: string;
  taillight: string;
  frontWheel: [number, number, number];
  rearWheel: [number, number, number];
  groundY: number;
}

const SILHOUETTES: Record<SilhouetteType, SilhouetteGeometry> = {
  'sedan-exec': {
    body: 'M62 204 L76 168 L142 152 L228 114 L388 112 L478 150 L536 158 L544 188 L528 206 L486 206 A40 40 0 0 0 406 206 L196 206 A40 40 0 0 0 116 206 Z',
    roof: 'M216 120 L229 112 L389 110 L446 134 L424 132 L384 118 L236 120 Z',
    window: 'M234 123 L380 121 L448 148 L272 150 L170 151 Z',
    beltline: 'M86 169 L532 162',
    headlight: 'M68 172 L108 164 L98 175 L66 178 Z',
    taillight: 'M514 159 L539 162 L541 174 L518 171 Z',
    frontWheel: [156, 206, 35],
    rearWheel: [446, 206, 35],
    groundY: 242,
  },
  'sedan-compact': {
    body: 'M78 204 L92 168 L156 153 L236 115 L376 114 L462 151 L520 160 L526 190 L512 206 L474 206 A38 38 0 0 0 398 206 L208 206 A38 38 0 0 0 132 206 Z',
    roof: 'M228 119 L238 113 L378 112 L428 134 L410 132 L372 120 L244 120 Z',
    window: 'M242 124 L368 123 L434 149 L276 151 L182 152 Z',
    beltline: 'M102 170 L516 164',
    headlight: 'M84 172 L120 164 L112 175 L82 178 Z',
    taillight: 'M496 161 L522 164 L523 176 L500 172 Z',
    frontWheel: [170, 206, 33],
    rearWheel: [436, 206, 33],
    groundY: 240,
  },
  'coupe-sport': {
    body: 'M58 206 L74 170 L172 148 L266 112 L384 114 L496 152 L542 164 L544 192 L526 208 L484 208 A40 40 0 0 0 404 208 L196 208 A40 40 0 0 0 116 208 Z',
    roof: 'M252 119 L268 110 L386 112 L462 140 L440 138 L380 119 L274 119 Z',
    window: 'M270 123 L376 123 L438 148 L220 150 Z',
    beltline: 'M84 172 L534 166',
    headlight: 'M64 173 L112 162 L100 175 L62 180 Z',
    taillight: 'M518 164 L542 167 L542 178 L516 175 Z',
    frontWheel: [156, 208, 35],
    rearWheel: [444, 208, 35],
    groundY: 244,
  },
  'crossover-urban': {
    body: 'M80 198 L90 154 L158 140 L236 96 L434 96 L498 138 L518 158 L522 188 L506 200 L470 200 A42 42 0 0 0 386 200 L212 200 A42 42 0 0 0 128 200 Z',
    roof: 'M222 104 L236 94 L440 94 L484 126 L464 126 L428 103 L242 104 Z',
    window: 'M242 108 L422 108 L470 138 L272 141 L184 142 Z',
    beltline: 'M98 158 L512 152',
    headlight: 'M83 158 L128 151 L122 161 L82 165 Z',
    taillight: 'M488 148 L518 154 L519 167 L492 162 Z',
    frontWheel: [170, 200, 37],
    rearWheel: [428, 200, 37],
    groundY: 238,
  },
  'crossover-classic': {
    body: 'M84 199 L96 156 L162 142 L238 99 L422 99 L490 140 L514 160 L518 188 L502 201 L466 201 A41 41 0 0 0 384 201 L212 201 A41 41 0 0 0 130 201 Z',
    roof: 'M228 105 L240 97 L428 97 L474 128 L456 128 L418 106 L246 106 Z',
    window: 'M246 110 L414 110 L462 139 L274 142 L188 143 Z',
    beltline: 'M104 160 L508 154',
    headlight: 'M88 160 L132 153 L124 163 L87 167 Z',
    taillight: 'M486 150 L514 156 L515 168 L490 163 Z',
    frontWheel: [171, 201, 36],
    rearWheel: [425, 201, 36],
    groundY: 238,
  },
  'crossover-phev': {
    body: 'M68 197 L78 148 L156 135 L234 90 L452 90 L512 134 L530 156 L532 188 L514 200 L476 200 A43 43 0 0 0 390 200 L206 200 A43 43 0 0 0 120 200 Z',
    roof: 'M222 98 L236 88 L460 88 L498 118 L478 118 L446 98 L242 98 Z',
    window: 'M242 103 L442 103 L486 134 L276 137 L182 138 Z',
    beltline: 'M86 152 L524 146',
    headlight: 'M72 152 L120 146 L115 155 L70 159 Z',
    taillight: 'M494 143 L528 148 L529 160 L498 156 Z',
    frontWheel: [163, 200, 38],
    rearWheel: [433, 200, 38],
    groundY: 239,
  },
  'crossover-coupe': {
    body: 'M64 198 L76 154 L154 139 L240 94 L424 94 L504 138 L534 156 L536 188 L518 200 L478 200 A44 44 0 0 0 390 200 L206 200 A44 44 0 0 0 118 200 Z',
    roof: 'M226 102 L242 92 L430 92 L492 128 L470 128 L420 101 L248 102 Z',
    window: 'M248 107 L418 107 L474 136 L278 139 L184 141 Z',
    beltline: 'M84 157 L526 150',
    headlight: 'M68 158 L118 150 L110 159 L67 164 Z',
    taillight: 'M496 146 L532 152 L532 162 L500 157 Z',
    frontWheel: [162, 200, 39],
    rearWheel: [434, 200, 39],
    groundY: 240,
  },
  'suv-3row': {
    body: 'M58 197 L66 145 L150 132 L226 85 L478 85 L526 130 L538 154 L540 189 L522 200 L482 200 A44 44 0 0 0 394 200 L198 200 A44 44 0 0 0 110 200 Z',
    roof: 'M216 93 L228 83 L486 83 L514 114 L494 114 L472 93 L234 93 Z',
    window: 'M234 98 L470 98 L504 130 L272 133 L176 135 Z',
    beltline: 'M74 149 L532 145',
    headlight: 'M61 150 L108 144 L104 155 L60 159 Z',
    taillight: 'M506 142 L537 146 L538 160 L508 156 Z',
    frontWheel: [154, 200, 39],
    rearWheel: [438, 200, 39],
    groundY: 240,
  },
  'suv-flagship': {
    body: 'M54 195 L60 138 L152 126 L224 78 L496 78 L536 124 L544 152 L546 188 L528 200 L486 200 A46 46 0 0 0 394 200 L196 200 A46 46 0 0 0 104 200 Z',
    roof: 'M214 86 L226 76 L502 76 L526 106 L506 106 L490 86 L232 86 Z',
    window: 'M232 92 L488 92 L516 124 L270 127 L174 129 Z',
    beltline: 'M68 142 L538 140',
    headlight: 'M56 144 L102 139 L100 152 L55 156 Z',
    taillight: 'M514 138 L543 142 L544 162 L514 158 Z',
    frontWheel: [150, 200, 41],
    rearWheel: [440, 200, 41],
    groundY: 242,
  },
  'pickup-4x4': {
    body: 'M52 194 L62 142 L154 130 L220 84 L366 84 L374 134 L540 136 L546 184 L528 198 L486 198 A46 46 0 0 0 394 198 L194 198 A46 46 0 0 0 102 198 Z',
    window: 'M228 96 L354 96 L360 130 L176 132 Z',
    beltline: 'M68 147 L540 144',
    headlight: 'M55 148 L98 143 L96 156 L54 160 Z',
    taillight: 'M522 142 L544 145 L544 164 L522 161 Z',
    frontWheel: [148, 198, 41],
    rearWheel: [440, 198, 41],
    groundY: 240,
  },
};

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#14171B" />
      <circle cx={cx} cy={cy} r={r * 0.72} fill="#252A32" stroke="#525A66" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={r * 0.56} fill="#1A1E24" />
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = cx + Math.cos(rad) * (r * 0.22);
        const y1 = cy + Math.sin(rad) * (r * 0.22);
        const x2 = cx + Math.cos(rad) * (r * 0.67);
        const y2 = cy + Math.sin(rad) * (r * 0.67);
        return (
          <line
            key={angle}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#C7CDD6"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r * 0.2} fill="#C3002F" />
      <circle cx={cx} cy={cy} r={r * 0.1} fill="#14171B" />
    </g>
  );
}

export function VehicleVisual({
  model,
  activeSwatch,
  mode = 'auto',
  className = '',
  showDimensions = true,
  interactiveHover = true,
  eager = false,
  preloadAllSwatches = false,
}: VehicleVisualProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, true>>({});

  const rawSwatchSrc = activeSwatch?.image;
  const photoSrc =
    rawSwatchSrc && !failedSrcs[rawSwatchSrc]
      ? rawSwatchSrc
      : model.image && !failedSrcs[model.image]
        ? model.image
        : undefined;
  const shouldShowPhoto = mode === 'auto' && Boolean(photoSrc);
  const focalClass = getFocalClass(model.id);

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  if (shouldShowPhoto && photoSrc) {
    if (preloadAllSwatches) {
      const layerSources = Array.from(
        new Set(
          [
            model.image,
            ...model.swatches.map((s) => s.image),
          ].filter((src): src is string => typeof src === 'string' && src.length > 0 && !failedSrcs[src])
        )
      );

      return (
        <div className={`relative overflow-hidden bg-[#ECEEF1] ${className}`}>
          {layerSources.map((src) => {
            const isActive = src === photoSrc;
            const matchedSwatch = model.swatches.find((s) => s.image === src);
            const label = matchedSwatch
              ? `${model.name} ${model.year} en ${matchedSwatch.name}`
              : `${model.name} ${model.year} — ${model.segmentLabel}`;
            return (
              <img
                key={src}
                src={src}
                alt={label}
                aria-hidden={!isActive}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                onError={() => markFailed(src)}
                className={`absolute inset-0 w-full h-full object-cover ${focalClass} transition-opacity duration-200 ease-out ${
                  isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
                }`}
              />
            );
          })}
        </div>
      );
    }

    const colorSuffix = activeSwatch?.image ? ` en ${activeSwatch.name}` : ` — ${model.segmentLabel}`;
    return (
      <div className={`relative overflow-hidden bg-[#ECEEF1] ${className}`}>
        <img
          key={photoSrc}
          src={photoSrc}
          alt={`${model.name} ${model.year}${colorSuffix}`}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => markFailed(photoSrc)}
          className={`w-full h-full object-cover ${focalClass} transition-transform duration-300 ease-out ${
            interactiveHover ? 'group-hover:scale-[1.03]' : ''
          }`}
        />
      </div>
    );
  }

  const swatch = activeSwatch ?? model.swatches[0];
  const geo = SILHOUETTES[model.silhouette];
  const gradId = `paint-${model.id}-${swatch.hex.replace('#', '')}`;
  const glassId = `glass-${model.id}`;

  return (
    <div className={`relative overflow-hidden studio-blueprint-grid flex flex-col justify-between ${className}`}>
      <div className="flex items-center justify-between px-4 pt-3 text-[11px] font-mono text-[#5B6270] tabular-nums">
        <span>Perfil técnico</span>
        <span>{swatch.name}</span>
      </div>

      <div className="flex-1 flex items-center justify-center px-3">
        <svg
          viewBox="0 0 600 268"
          role="img"
          aria-label={`Perfil lateral de ${model.name} ${model.year} en color ${swatch.name}`}
          className={`w-full h-auto max-h-full transition-transform duration-300 ease-out ${
            interactiveHover ? 'group-hover:scale-[1.025]' : ''
          }`}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="32%" stopColor={swatch.hex} stopOpacity="1" />
              <stop offset="100%" stopColor="#0E1014" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2F3742" />
              <stop offset="55%" stopColor="#171B21" />
              <stop offset="100%" stopColor="#2A3039" />
            </linearGradient>
          </defs>

          {/* Ground contact shadow */}
          <ellipse cx="300" cy={geo.groundY + 2} rx="242" ry="9" fill="rgba(18, 20, 23, 0.22)" />

          {/* Lower sill dark cladding */}
          <line
            x1={geo.frontWheel[0] + geo.frontWheel[2] - 4}
            y1={geo.frontWheel[1] + 2}
            x2={geo.rearWheel[0] - geo.rearWheel[2] + 4}
            y2={geo.rearWheel[1] + 2}
            stroke="#16191E"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Main painted body */}
          <path d={geo.body} fill={swatch.hex} stroke="#1B2028" strokeWidth="1.4" strokeLinejoin="round" />
          <path d={geo.body} fill={`url(#${gradId})`} opacity="0.48" />

          {/* Optional contrasting two-tone roof */}
          {geo.roof && swatch.roofHex && (
            <path d={geo.roof} fill={swatch.roofHex} />
          )}

          {/* Cabin greenhouse */}
          <path d={geo.window} fill={`url(#${glassId})`} stroke="#14171C" strokeWidth="1.2" />

          {/* B-pillar detail */}
          <line
            x1="312"
            y1="94"
            x2="306"
            y2="152"
            stroke="#121417"
            strokeWidth="4.5"
            opacity="0.72"
          />

          {/* Sculpted character crease */}
          <path d={geo.beltline} stroke="rgba(255,255,255,0.42)" strokeWidth="1.6" fill="none" />

          {/* Headlight & crimson signature taillight */}
          <path d={geo.headlight} fill="#F9FAFB" stroke="#9CA3AF" strokeWidth="0.7" />
          <path d={geo.taillight} fill="#C3002F" />

          {/* Wheel arches inner shadow */}
          <circle cx={geo.frontWheel[0]} cy={geo.frontWheel[1]} r={geo.frontWheel[2] + 4} fill="#0F1115" />
          <circle cx={geo.rearWheel[0]} cy={geo.rearWheel[1]} r={geo.rearWheel[2] + 4} fill="#0F1115" />

          {/* Alloy wheels */}
          <Wheel cx={geo.frontWheel[0]} cy={geo.frontWheel[1]} r={geo.frontWheel[2]} />
          <Wheel cx={geo.rearWheel[0]} cy={geo.rearWheel[1]} r={geo.rearWheel[2]} />
        </svg>
      </div>

      {showDimensions && (
        <div className="flex items-center justify-between px-4 pb-2.5 text-[11px] font-mono text-[#5B6270] tabular-nums border-t border-black/[0.05] pt-2">
          <span>Largo {model.dimensions.length}</span>
          <span>Despeje {model.dimensions.clearance}</span>
        </div>
      )}
    </div>
  );
}
