import type { ProblemCategoryId, VehicleZone } from '../data/vehicleAssistant';

interface ZoneControl {
  zone: Exclude<VehicleZone, 'general'>;
  label: string;
  shortLabel: string;
  categoryId: ProblemCategoryId;
  cx: number;
  cy: number;
  /** External callout label anchor inside SVG viewBox (0 0 820 330) */
  lx: number;
  ly: number;
  textAnchor: 'start' | 'middle' | 'end';
}

const ZONE_CONTROLS: ZoneControl[] = [
  {
    zone: 'battery',
    label: 'Battery & Starting',
    shortLabel: 'BATTERY',
    categoryId: 'starting',
    cx: 158,
    cy: 168,
    lx: 98,
    ly: 88,
    textAnchor: 'start',
  },
  {
    zone: 'engine',
    label: 'Engine',
    shortLabel: 'ENGINE',
    categoryId: 'engine-performance',
    cx: 232,
    cy: 160,
    lx: 214,
    ly: 52,
    textAnchor: 'middle',
  },
  {
    zone: 'servicing',
    label: 'General Servicing',
    shortLabel: 'SERVICING',
    categoryId: 'servicing',
    cx: 300,
    cy: 166,
    lx: 326,
    ly: 52,
    textAnchor: 'start',
  },
  {
    zone: 'brakes',
    label: 'Brakes',
    shortLabel: 'BRAKES',
    categoryId: 'braking',
    cx: 214,
    cy: 236,
    lx: 312,
    ly: 304,
    textAnchor: 'start',
  },
  {
    zone: 'suspension',
    label: 'Suspension',
    shortLabel: 'SUSPENSION',
    categoryId: 'suspension',
    cx: 604,
    cy: 204,
    lx: 682,
    ly: 84,
    textAnchor: 'middle',
  },
];

interface VehicleIllustrationProps {
  activeZone: VehicleZone;
  onSelectCategory: (categoryId: ProblemCategoryId) => void;
}

/**
 * Technically proportioned side-profile sedan cutaway diagram with accurately
 * anchored interactive hotspots, callout leader lines, smooth yellow active
 * states, and accessible text button equivalents below.
 */
export function VehicleIllustration({
  activeZone,
  onSelectCategory,
}: VehicleIllustrationProps) {
  const activeColor = '#FFD200';
  const idleStroke = 'rgba(255,255,255,0.24)';

  const isActive = (zone: ZoneControl['zone']) => activeZone === zone;

  return (
    <div className="w-full">
      <div className="relative w-full rounded-lg bg-[#101114] border border-white/10 p-3 sm:p-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-xs font-medium text-[#B8BDC5]">
            Select a component area on the vehicle diagram or use the buttons below
          </p>
          <span className="text-xs text-[#FFD200] font-semibold sm:whitespace-nowrap">
            Active:{' '}
            {activeZone === 'general'
              ? 'Full Overview'
              : ZONE_CONTROLS.find((z) => z.zone === activeZone)?.label ?? 'Full Overview'}
          </span>
        </div>

        <svg
          viewBox="0 0 820 330"
          role="img"
          aria-label="Technical side-profile diagram of a modern sedan showing battery, engine, general servicing, brake, and suspension locations"
          className="w-full h-auto block select-none"
        >
          {/* Workshop Datum & Technical Crosshairs */}
          <line x1="36" y1="281" x2="784" y2="281" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
          <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
            <line x1="214" y1="30" x2="214" y2="281" />
            <line x1="604" y1="30" x2="604" y2="281" />
            <line x1="40" y1="164" x2="780" y2="164" />
            <line x1="40" y1="236" x2="780" y2="236" />
          </g>

          {/* Subtle Tire Ground Shadows */}
          <ellipse cx="214" cy="282" rx="44" ry="4" fill="rgba(0,0,0,0.65)" />
          <ellipse cx="604" cy="282" rx="44" ry="4" fill="rgba(0,0,0,0.65)" />

          {/* Modern Sedan Body Silhouette (balanced wheelbase & overhangs) */}
          <path
            d="M84 232
               C81 224 81 206 86 190
               C90 172 99 159 118 153
               L236 138
               C266 134 294 114 334 93
               C372 74 416 69 472 69
               L538 69
               C584 69 620 88 654 118
               L716 133
               C732 137 742 152 742 172
               L742 220
               C742 230 735 236 724 236
               L666 236
               A62 62 0 0 0 542 236
               L276 236
               A62 62 0 0 0 152 236
               L96 236
               C89 236 86 235 84 232 Z"
            fill="#1B1D21"
            stroke="rgba(255,255,255,0.44)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Lower Rocker Sill & Body Crease */}
          <path
            d="M276 226 L542 226"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2"
          />
          <path
            d="M288 154 C382 146 530 144 698 148"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M294 196 L536 194"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.2"
          />

          {/* Front & Rear Side Windows */}
          <path
            d="M282 132
               C312 114 344 96 376 86
               C402 79 426 78 462 78
               L462 134
               L282 134 Z"
            fill="#101216"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.4"
          />
          <path
            d="M474 78
               L532 78
               C572 78 602 94 630 120
               L630 134
               L474 134 Z"
            fill="#101216"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.4"
          />

          {/* Wing Mirror & Door Seam / Handles */}
          <path
            d="M312 131 L336 122 L344 132 L322 136 Z"
            fill="#25282D"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="1.2"
          />
          <line x1="468" y1="134" x2="468" y2="226" stroke="rgba(255,255,255,0.16)" strokeWidth="1.4" />
          <line x1="316" y1="135" x2="294" y2="226" stroke="rgba(255,255,255,0.11)" strokeWidth="1.2" />
          <line x1="600" y1="135" x2="570" y2="180" stroke="rgba(255,255,255,0.11)" strokeWidth="1.2" />
          <rect x="424" y="146" width="24" height="5" rx="2" fill="rgba(255,255,255,0.3)" />
          <rect x="562" y="146" width="24" height="5" rx="2" fill="rgba(255,255,255,0.3)" />

          {/* Headlight & Taillight */}
          <path
            d="M90 172 L128 164 L120 178 L87 183 Z"
            fill="rgba(255,210,0,0.25)"
            stroke="rgba(255,210,0,0.65)"
            strokeWidth="1.2"
          />
          <path
            d="M716 142 L741 150 L741 167 L720 162 Z"
            fill="rgba(239,68,68,0.28)"
            stroke="rgba(239,68,68,0.65)"
            strokeWidth="1.2"
          />

          {/* Engine Bay Cutaway Frame */}
          <path
            d="M126 154 L318 136 L332 196 L126 196 Z"
            fill="rgba(16,17,20,0.82)"
            stroke={
              isActive('engine') || isActive('battery') || isActive('servicing')
                ? activeColor
                : 'rgba(255,255,255,0.16)'
            }
            strokeWidth="1.2"
            strokeDasharray="4 3"
            className="transition-colors duration-200"
          />

          {/* Component 1: Battery & Starting System */}
          <g className="transition-opacity duration-200">
            <rect
              x="138"
              y="156"
              width="40"
              height="30"
              rx="3"
              fill={isActive('battery') ? 'rgba(255,210,0,0.24)' : '#14161A'}
              stroke={isActive('battery') ? activeColor : idleStroke}
              strokeWidth={isActive('battery') ? '2' : '1.3'}
            />
            <rect x="145" y="151" width="6" height="5" fill={isActive('battery') ? activeColor : '#B8BDC5'} />
            <rect x="165" y="151" width="6" height="5" fill="#EF4444" />
            <text
              x="158"
              y="175"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={isActive('battery') ? activeColor : '#B8BDC5'}
            >
              12V
            </text>
            {/* Positive terminal lead towards engine */}
            <path
              d="M171 153 C182 146 190 146 196 154"
              fill="none"
              stroke={isActive('battery') ? activeColor : 'rgba(239,68,68,0.55)'}
              strokeWidth="1.5"
            />
          </g>

          {/* Component 2: Engine Block & Cylinders */}
          <g>
            <rect
              x="194"
              y="144"
              width="76"
              height="42"
              rx="4"
              fill={isActive('engine') ? 'rgba(255,210,0,0.24)' : '#14161A'}
              stroke={isActive('engine') ? activeColor : idleStroke}
              strokeWidth={isActive('engine') ? '2' : '1.3'}
            />
            {/* Cylinder Head Ribs */}
            <g stroke={isActive('engine') ? activeColor : 'rgba(255,255,255,0.24)'} strokeWidth="2.2">
              <line x1="210" y1="152" x2="210" y2="178" />
              <line x1="226" y1="152" x2="226" y2="178" />
              <line x1="242" y1="152" x2="242" y2="178" />
              <line x1="258" y1="152" x2="258" y2="178" />
            </g>
          </g>

          {/* Component 3: Oil Filler / General Servicing Zone */}
          <g>
            <rect
              x="280"
              y="149"
              width="40"
              height="36"
              rx="4"
              fill={isActive('servicing') ? 'rgba(255,210,0,0.24)' : '#14161A'}
              stroke={isActive('servicing') ? activeColor : idleStroke}
              strokeWidth={isActive('servicing') ? '2' : '1.3'}
            />
            <path
              d="M300 156 C300 156 291 166 291 171 A9 9 0 0 0 309 171 C309 166 300 156 300 156 Z"
              fill={isActive('servicing') ? activeColor : 'rgba(255,255,255,0.32)'}
            />
          </g>

          {/* Front Strut hint inside wheel arch */}
          <g opacity={isActive('suspension') ? '1' : '0.45'}>
            <line x1="214" y1="184" x2="214" y2="214" stroke={isActive('suspension') ? activeColor : '#B8BDC5'} strokeWidth="2" />
            <path
              d="M208 189 L220 194 L208 199 L220 204"
              fill="none"
              stroke={activeColor}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* Component 5: Rear Suspension Strut & Coil Spring */}
          <g>
            <rect
              x="598"
              y="170"
              width="12"
              height="48"
              rx="2"
              fill={isActive('suspension') ? 'rgba(255,210,0,0.28)' : '#25282D'}
              stroke={isActive('suspension') ? activeColor : idleStroke}
              strokeWidth={isActive('suspension') ? '2' : '1.3'}
            />
            <path
              d="M591 178 L617 185 L591 192 L617 199 L591 206 L617 213"
              fill="none"
              stroke={isActive('suspension') ? activeColor : 'rgba(255,210,0,0.52)'}
              strokeWidth={isActive('suspension') ? '3.2' : '2.2'}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Front Wheel with Alloy Rim, Ventilated Rotor & Brake Caliper */}
          <g transform="translate(214 236)">
            <circle r="44" fill="#0B0C0E" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
            <circle
              r="30"
              fill="#191B1F"
              stroke={isActive('brakes') ? activeColor : 'rgba(255,255,255,0.24)'}
              strokeWidth="1.8"
            />
            {/* Ventilated Brake Disc */}
            <circle
              r="21"
              fill={isActive('brakes') ? 'rgba(255,210,0,0.22)' : '#14161A'}
              stroke={isActive('brakes') ? activeColor : 'rgba(255,255,255,0.34)'}
              strokeWidth={isActive('brakes') ? '2.4' : '1.4'}
            />
            {/* Brake Caliper */}
            <path
              d="M11 -18 A22 22 0 0 1 22 0 L27 0 A27 27 0 0 0 13 -22 Z"
              fill={activeColor}
              opacity={isActive('brakes') ? '1' : '0.72'}
            />
            {/* 5 Alloy Wheel Spokes */}
            <g stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round">
              <line x1="0" y1="-29" x2="0" y2="-8" />
              <line x1="27" y1="-9" x2="8" y2="-3" />
              <line x1="17" y1="24" x2="5" y2="7" />
              <line x1="-17" y1="24" x2="-5" y2="7" />
              <line x1="-27" y1="-9" x2="-8" y2="-3" />
            </g>
            <circle r="7" fill="#25282D" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          </g>

          {/* Rear Wheel */}
          <g transform="translate(604 236)">
            <circle r="44" fill="#0B0C0E" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />
            <circle r="30" fill="#191B1F" stroke="rgba(255,255,255,0.24)" strokeWidth="1.8" />
            <circle
              r="21"
              fill="#14161A"
              stroke={isActive('suspension') ? 'rgba(255,210,0,0.55)' : 'rgba(255,255,255,0.26)'}
              strokeWidth="1.4"
            />
            <g stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round">
              <line x1="0" y1="-29" x2="0" y2="-8" />
              <line x1="27" y1="-9" x2="8" y2="-3" />
              <line x1="17" y1="24" x2="5" y2="7" />
              <line x1="-17" y1="24" x2="-5" y2="7" />
              <line x1="-27" y1="-9" x2="-8" y2="-3" />
            </g>
            <circle r="7" fill="#25282D" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          </g>

          {/* Leader Callout Lines + Labels (hidden on narrow mobile where buttons below are full-size) */}
          {ZONE_CONTROLS.map((item) => {
            const active = isActive(item.zone);
            return (
              <g
                key={`callout-${item.zone}`}
                pointerEvents="none"
                className="hidden sm:block"
              >
                <line
                  x1={item.cx}
                  y1={item.cy}
                  x2={item.lx}
                  y2={item.ly + (item.ly > item.cy ? -10 : 8)}
                  stroke={active ? activeColor : 'rgba(255,255,255,0.24)'}
                  strokeWidth={active ? '1.5' : '1'}
                  strokeDasharray={active ? undefined : '3 3'}
                />
                <text
                  x={item.lx}
                  y={item.ly}
                  textAnchor={item.textAnchor}
                  fontSize="11.5"
                  fontWeight="700"
                  letterSpacing="0.1em"
                  fill={active ? activeColor : '#B8BDC5'}
                  fontFamily="Inter, sans-serif"
                >
                  {item.shortLabel}
                </text>
              </g>
            );
          })}

          {/* Interactive Hotspot Markers */}
          {ZONE_CONTROLS.map((item) => {
            const active = isActive(item.zone);
            return (
              <g
                key={item.zone}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${item.label}`}
                aria-pressed={active}
                onClick={() => onSelectCategory(item.categoryId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCategory(item.categoryId);
                  }
                }}
                className="group cursor-pointer focus:outline-none"
              >
                <circle
                  cx={item.cx}
                  cy={item.cy}
                  r={24}
                  fill="none"
                  stroke="#FFD200"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                  className="opacity-0 group-focus-visible:opacity-100 transition-opacity"
                  pointerEvents="none"
                />
                <circle
                  cx={item.cx}
                  cy={item.cy}
                  r={active ? 18 : 13}
                  fill={active ? 'rgba(255,210,0,0.22)' : 'rgba(16,17,20,0.72)'}
                  stroke={active ? '#FFD200' : 'rgba(255,255,255,0.75)'}
                  strokeWidth={active ? 2.5 : 1.5}
                />
                <circle
                  cx={item.cx}
                  cy={item.cy}
                  r={active ? 6 : 4.5}
                  fill={active ? '#FFD200' : '#FFFFFF'}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Accessible Text Button Equivalents */}
      <div
        role="group"
        aria-label="Vehicle component zones"
        className="mt-3 flex flex-wrap gap-2"
      >
        {ZONE_CONTROLS.map((item) => {
          const active = isActive(item.zone);
          return (
            <button
              key={item.zone}
              type="button"
              onClick={() => onSelectCategory(item.categoryId)}
              aria-pressed={active}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors duration-150 min-h-[40px] whitespace-nowrap ${
                active
                  ? 'bg-[#FFD200] text-[#101114] border-[#FFD200] font-semibold'
                  : 'bg-[#101114] text-[#D0D4DC] border-white/15 hover:border-[#FFD200]/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
