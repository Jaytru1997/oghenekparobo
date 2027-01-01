import React from 'react'

interface IsometricDiagramProps {
  variant:
    | 'runwise'
    | 'hub'
    | 'xelfuel'
    | 'sabiwaka'
    | 'sabiwaka-mobile'
    | 'tcpri'
    | 'competelligence'
    | 'auditelligence'
    | 'japar'
    | 'aetherflow'
}

/** Shared isometric base tile helper */
const IsoTile: React.FC<{ cx: number; cy: number; rx?: number; ry?: number }> = ({
  cx,
  cy,
  rx = 88,
  ry = 50,
}) => (
  <g>
    <polygon
      points={`${cx},${cy - ry + 10} ${cx + rx},${cy + 10} ${cx},${cy + ry + 10} ${cx - rx},${cy + 10}`}
      fill="#0d0d0d"
      stroke="#2a2725"
      strokeWidth="2"
    />
    <polygon
      points={`${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`}
      fill="#1b1918"
      stroke="#383431"
      strokeWidth="1.8"
    />
  </g>
)

/** Shared isometric label helper */
const IsoLabel: React.FC<{
  x: number
  y: number
  title: string
  sub: string
  align?: 'start' | 'end' | 'middle'
}> = ({ x, y, title, sub, align = 'start' }) => (
  <g textAnchor={align}>
    <text
      x={x}
      y={y}
      fill="#ffffff"
      fontFamily='"Anton", "Helvetica Compressed", Impact, sans-serif'
      fontSize="22"
      letterSpacing="0.02em"
    >
      {title}
    </text>
    <text
      x={x}
      y={y + 19}
      fill="#a39e98"
      fontFamily='"Hanken Grotesk", system-ui, sans-serif'
      fontSize="13.5"
      fontWeight="500"
    >
      {sub}
    </text>
  </g>
)

const ArrowDef: React.FC = () => (
  <defs>
    <marker
      id="isoArrow"
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ffffff" />
    </marker>
    <marker
      id="isoArrowDim"
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#9a9590" />
    </marker>
  </defs>
)

export const IsometricDiagram: React.FC<IsometricDiagramProps> = ({ variant }) => {
  if (variant === 'runwise') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="RunWise multi-tenant enterprise ERP architecture">
        <ArrowDef />
        <line x1="186" y1="224" x2="290" y2="224" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="420" y1="188" x2="508" y2="128" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="420" y1="262" x2="508" y2="322" stroke="#9a9590" strokeWidth="3" strokeDasharray="10 8" className="iso-flow-slow" markerEnd="url(#isoArrowDim)" />

        {/* 3-TIER GATING (left) */}
        <g>
          <IsoTile cx={126} cy={224} rx={86} ry={48} />
          {[14, 7, 0].map((dy, i) => (
            <polygon
              key={i}
              points={`126,${182 + dy} 172,${208 + dy} 126,${234 + dy} 80,${208 + dy}`}
              fill={i === 2 ? '#f7f5f2' : '#cfcbc5'}
              stroke="#111"
              strokeWidth="2"
            />
          ))}
          <circle cx="126" cy="208" r="5" fill="#d0312d" />
        </g>

        {/* NEXT.JS 16 ERP (center) */}
        <g>
          <IsoTile cx={354} cy={224} rx={96} ry={54} />
          <polygon points="354,166 416,202 354,238 292,202" fill="#d0312d" stroke="#111" strokeWidth="2.2" />
          <polygon points="292,202 354,238 354,262 292,226" fill="#9c211e" stroke="#111" strokeWidth="1.5" />
          <polygon points="416,202 354,238 354,262 416,226" fill="#b72a26" stroke="#111" strokeWidth="1.5" />
          <polygon points="334,198 354,186 374,198 354,210" fill="#fff" />
        </g>

        {/* SUPABASE RLS (top right) */}
        <g>
          <IsoTile cx={562} cy={120} rx={88} ry={48} />
          <path d="M518,74 L518,120 A44,20 0 0,0 606,120 L606,74 Z" fill="#e8e6e1" stroke="#111" strokeWidth="2" />
          <ellipse cx="562" cy="74" rx="44" ry="20" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <ellipse cx="562" cy="74" rx="18" ry="8" fill="none" stroke="#d0312d" strokeWidth="2.2" />
        </g>

        {/* GEMINI 2.5 BI (bottom right) */}
        <g>
          <IsoTile cx={562} cy={340} rx={88} ry={48} />
          <polygon points="562,292 612,320 562,348 512,320" fill="#f2f0ec" stroke="#111" strokeWidth="2" />
          <polyline points="532,322 548,312 562,324 584,308" fill="none" stroke="#1b1918" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="584" cy="308" r="4" fill="#d0312d" />
        </g>

        <IsoLabel x={26} y={316} title="3-TIER GATING" sub="Company -> Outlet -> Role" />
        <IsoLabel x={282} y={322} title="NEXT.JS 16 ERP" sub="9 Modules · EMR · POS" />
        <IsoLabel x={488} y={56} title="SUPABASE RLS" sub="Realtime CDC + ledgers" />
        <IsoLabel x={486} y={425} title="GEMINI 2.5 BI" sub="30/90/180d forecasts" />
      </svg>
    )
  }

  if (variant === 'hub') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="Lesous Business Hub multi-tenant storefront architecture">
        <ArrowDef />
        <line x1="184" y1="220" x2="310" y2="148" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="435" y1="150" x2="532" y2="206" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="184" y1="278" x2="310" y2="348" stroke="#9a9590" strokeWidth="3" strokeDasharray="10 8" className="iso-flow-slow" markerEnd="url(#isoArrowDim)" />

        {/* NEXT 16 PROXY (left) */}
        <g>
          <IsoTile cx={128} cy={248} rx={86} ry={48} />
          <polygon points="128,200 180,230 128,260 76,230" fill="#f5f3ef" stroke="#111" strokeWidth="2.4" />
          <polygon points="128,208 166,230 128,252 90,230" fill="#1d1b19" />
          <line x1="104" y1="230" x2="152" y2="230" stroke="#d0312d" strokeWidth="3" />
          <circle cx="128" cy="230" r="5" fill="#fff" />
        </g>

        {/* HUB STUDIO (top center) */}
        <g>
          <IsoTile cx={375} cy={135} rx={96} ry={54} />
          <polygon points="375,86 432,116 375,148 318,116" fill="#f3f1ed" stroke="#111" strokeWidth="2" />
          <polygon points="375,30 432,60 375,92 318,60" fill="#d0312d" stroke="#111" strokeWidth="2.2" />
          <polygon points="318,60 375,92 375,108 318,76" fill="#9c211e" stroke="#111" strokeWidth="1.5" />
          <polygon points="432,60 375,92 375,108 432,76" fill="#b72a26" stroke="#111" strokeWidth="1.5" />
          <rect x="364" y="54" width="22" height="14" rx="2" fill="#fff" />
        </g>

        {/* RUNWISE SYNC (right) */}
        <g>
          <IsoTile cx={578} cy={248} rx={96} ry={54} />
          {[
            [548, 226],
            [598, 214],
            [562, 260],
          ].map(([x, y], i) => (
            <polygon
              key={i}
              points={`${x},${y - 16} ${x + 28},${y} ${x},${y + 16} ${x - 28},${y}`}
              fill={i === 1 ? '#d0312d' : '#f2f0ec'}
              stroke="#111"
              strokeWidth="2"
            />
          ))}
        </g>

        {/* MONGODB 9 (bottom center) */}
        <g>
          <IsoTile cx={375} cy={365} rx={96} ry={54} />
          <path d="M325,305 L325,365 A50,24 0 0,0 425,365 L425,305 Z" fill="#e8e6e1" stroke="#111" strokeWidth="2" />
          <ellipse cx="375" cy="305" rx="50" ry="24" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <ellipse cx="375" cy="305" rx="22" ry="10" fill="none" stroke="#1b1918" strokeWidth="2.4" />
        </g>

        <IsoLabel x={28} y={338} title="NEXT 16 PROXY" sub="Custom domain + IndexNow" />
        <IsoLabel x={492} y={84} title="HUB STUDIO" sub="30 templates · WhatsApp cart" />
        <IsoLabel x={582} y={346} title="RUNWISE SYNC" sub="AES-256 + HMAC-v2" align="middle" />
        <IsoLabel x={486} y={425} title="MONGODB 9" sub="Analytics + AI budget caps" />
      </svg>
    )
  }

  if (variant === 'sabiwaka') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="SabiWaka multi-vendor e-commerce and telehealth architecture">
        <ArrowDef />
        <line x1="186" y1="224" x2="290" y2="224" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="420" y1="188" x2="508" y2="128" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="420" y1="262" x2="508" y2="322" stroke="#9a9590" strokeWidth="3" strokeDasharray="10 8" className="iso-flow-slow" markerEnd="url(#isoArrowDim)" />

        {/* STOREFRONT + CMS (left) */}
        <g>
          <IsoTile cx={126} cy={224} rx={86} ry={48} />
          <polygon points="126,176 178,206 126,236 74,206" fill="#f5f3ef" stroke="#111" strokeWidth="2.4" />
          <polygon points="126,184 166,206 126,228 86,206" fill="#1d1b19" />
          <line x1="104" y1="202" x2="146" y2="212" stroke="#d0312d" strokeWidth="3" />
          <line x1="104" y1="212" x2="136" y2="220" stroke="#a39e98" strokeWidth="2.5" />
        </g>

        {/* STRIPE / PAYSTACK (center) */}
        <g>
          <IsoTile cx={354} cy={224} rx={96} ry={54} />
          <polygon points="354,166 416,202 354,238 292,202" fill="#d0312d" stroke="#111" strokeWidth="2.2" />
          <polygon points="292,202 354,238 354,262 292,226" fill="#9c211e" stroke="#111" strokeWidth="1.5" />
          <polygon points="416,202 354,238 354,262 416,226" fill="#b72a26" stroke="#111" strokeWidth="1.5" />
          <circle cx="354" cy="202" r="14" fill="none" stroke="#fff" strokeWidth="3" />
          <circle cx="354" cy="202" r="4" fill="#fff" />
        </g>

        {/* PRISMA MYSQL (top right) */}
        <g>
          <IsoTile cx={562} cy={120} rx={88} ry={48} />
          <path d="M518,74 L518,120 A44,20 0 0,0 606,120 L606,74 Z" fill="#e8e6e1" stroke="#111" strokeWidth="2" />
          <ellipse cx="562" cy="74" rx="44" ry="20" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <ellipse cx="562" cy="74" rx="18" ry="8" fill="none" stroke="#1b1918" strokeWidth="2.2" />
        </g>

        {/* RABBITMQ WORKER (bottom right) */}
        <g>
          <IsoTile cx={562} cy={340} rx={88} ry={48} />
          {[
            [534, 318],
            [562, 304],
            [590, 318],
          ].map(([x, y], i) => (
            <polygon
              key={i}
              points={`${x},${y - 12} ${x + 22},${y} ${x},${y + 12} ${x - 22},${y}`}
              fill={i === 1 ? '#d0312d' : '#f2f0ec'}
              stroke="#111"
              strokeWidth="2"
            />
          ))}
        </g>

        <IsoLabel x={24} y={316} title="STOREFRONT + CMS" sub="Next 16 · Tiptap" />
        <IsoLabel x={274} y={322} title="STRIPE / PAYSTACK" sub="Region-routed + Coins" />
        <IsoLabel x={486} y={56} title="PRISMA MYSQL" sub="Vendors · TOTP 2FA" />
        <IsoLabel x={476} y={425} title="RABBITMQ WORKER" sub="Daily.co + reminders" />
      </svg>
    )
  }

  if (variant === 'sabiwaka-mobile') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="SabiWaka Mobile Expo React Native telehealth architecture">
        <ArrowDef />
        <line x1="184" y1="224" x2="290" y2="224" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="420" y1="188" x2="508" y2="128" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="420" y1="262" x2="508" y2="322" stroke="#9a9590" strokeWidth="3" strokeDasharray="10 8" className="iso-flow-slow" markerEnd="url(#isoArrowDim)" />

        {/* EXPO RN APP (left) */}
        <g>
          <IsoTile cx={126} cy={224} rx={86} ry={48} />
          <polygon points="126,166 168,190 126,216 84,192" fill="#f5f3ef" stroke="#111" strokeWidth="2.4" />
          <polygon points="84,192 126,216 126,246 84,222" fill="#c7c3bd" stroke="#111" strokeWidth="1.5" />
          <polygon points="168,190 126,216 126,246 168,220" fill="#dad6d0" stroke="#111" strokeWidth="1.5" />
          <circle cx="126" cy="191" r="6" fill="#d0312d" />
        </g>

        {/* SECURE API CLIENT (center) */}
        <g>
          <IsoTile cx={354} cy={224} rx={96} ry={54} />
          <polygon points="354,168 414,202 354,236 294,202" fill="#f3f1ed" stroke="#111" strokeWidth="2.4" />
          <polygon points="354,180 398,202 354,224 310,202" fill="#1e1c1a" />
          <path d="M342,202 L352,210 L368,194" fill="none" stroke="#d0312d" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* COIN WALLET (top right) */}
        <g>
          <IsoTile cx={562} cy={120} rx={88} ry={48} />
          {[14, 7, 0].map((dy, i) => (
            <ellipse
              key={i}
              cx="562"
              cy={84 + dy}
              rx="34"
              ry="16"
              fill={i === 0 ? '#d0312d' : '#e6e4df'}
              stroke="#111"
              strokeWidth="2"
            />
          ))}
        </g>

        {/* TELEHEALTH (bottom right) */}
        <g>
          <IsoTile cx={562} cy={340} rx={88} ry={48} />
          <polygon points="562,292 612,320 562,348 512,320" fill="#f2f0ec" stroke="#111" strokeWidth="2" />
          <polygon points="546,312 572,302 572,334 546,324" fill="#1d1b19" />
          <polygon points="574,312 588,306 588,330 574,324" fill="#d0312d" />
        </g>

        <IsoLabel x={34} y={316} title="EXPO RN APP" sub="iOS · Android · Biometrics" />
        <IsoLabel x={274} y={322} title="SECURE API CLIENT" sub="sabiwakanatural.com" />
        <IsoLabel x={494} y={56} title="COIN WALLET" sub="Stripe + Paystack" />
        <IsoLabel x={488} y={425} title="TELEHEALTH" sub="Video consultations" />
      </svg>
    )
  }

  if (variant === 'tcpri') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="TCPRI executive LMS and QR diploma verification architecture">
        <ArrowDef />
        <line x1="184" y1="220" x2="310" y2="148" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="435" y1="150" x2="532" y2="206" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="184" y1="278" x2="310" y2="348" stroke="#9a9590" strokeWidth="3" strokeDasharray="10 8" className="iso-flow-slow" markerEnd="url(#isoArrowDim)" />

        {/* SCHOLAR PORTAL (left) */}
        <g>
          <IsoTile cx={128} cy={248} rx={86} ry={48} />
          <polygon points="128,200 180,230 128,260 76,230" fill="#f5f3ef" stroke="#111" strokeWidth="2.4" />
          <polygon points="128,208 166,230 128,252 90,230" fill="#1d1b19" />
          <polygon points="122,222 140,230 122,238" fill="#d0312d" />
        </g>

        {/* NEXT 15 + MONGO (top center) */}
        <g>
          <IsoTile cx={375} cy={135} rx={96} ry={54} />
          <polygon points="375,86 432,116 375,148 318,116" fill="#f3f1ed" stroke="#111" strokeWidth="2" />
          <polygon points="375,30 432,60 375,92 318,60" fill="#d0312d" stroke="#111" strokeWidth="2.2" />
          <polygon points="318,60 375,92 375,108 318,76" fill="#9c211e" stroke="#111" strokeWidth="1.5" />
          <polygon points="432,60 375,92 375,108 432,76" fill="#b72a26" stroke="#111" strokeWidth="1.5" />
          <line x1="358" y1="60" x2="392" y2="60" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* QR DIPLOMAS (right) */}
        <g>
          <IsoTile cx={578} cy={248} rx={96} ry={54} />
          <polygon points="578,196 630,226 578,256 526,226" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <rect x="562" y="212" width="12" height="12" fill="#111" />
          <rect x="580" y="212" width="12" height="12" fill="#d0312d" />
          <rect x="562" y="228" width="12" height="12" fill="#111" />
          <rect x="580" y="228" width="6" height="6" fill="#111" />
        </g>

        {/* USD / NGN LEDGER (bottom center) */}
        <g>
          <IsoTile cx={375} cy={365} rx={96} ry={54} />
          <path d="M325,305 L325,365 A50,24 0 0,0 425,365 L425,305 Z" fill="#e8e6e1" stroke="#111" strokeWidth="2" />
          <ellipse cx="375" cy="305" rx="50" ry="24" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <polyline points="350,310 364,300 376,308 398,296" fill="none" stroke="#d0312d" strokeWidth="3" strokeLinecap="round" />
        </g>

        <IsoLabel x={28} y={338} title="SCHOLAR PORTAL" sub="HD video · Joyride" />
        <IsoLabel x={492} y={84} title="NEXT 15 + MONGO" sub="Grading + RBAC" />
        <IsoLabel x={582} y={346} title="QR DIPLOMAS" sub="/verify/[id] live check" align="middle" />
        <IsoLabel x={486} y={425} title="USD / NGN LEDGER" sub="Stripe + Paystack" />
      </svg>
    )
  }

  if (variant === 'competelligence') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="Competelligence LMS architecture">
        <ArrowDef />
        <line x1="185" y1="220" x2="310" y2="148" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="185" y1="278" x2="310" y2="348" stroke="#9a9590" strokeWidth="3" strokeDasharray="10 8" className="iso-flow-slow" markerEnd="url(#isoArrowDim)" />
        <line x1="435" y1="150" x2="532" y2="206" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />

        {/* FASTAPI CORE (top center) */}
        <g>
          <IsoTile cx={375} cy={135} rx={96} ry={54} />
          <polygon points="375,110 432,140 375,172 318,140" fill="#e6e4df" stroke="#111" strokeWidth="2" />
          <polygon points="318,140 375,172 375,190 318,158" fill="#bdb9b3" stroke="#111" strokeWidth="1.5" />
          <polygon points="432,140 375,172 375,190 432,158" fill="#d6d2cc" stroke="#111" strokeWidth="1.5" />
          <polygon points="375,86 432,116 375,148 318,116" fill="#f3f1ed" stroke="#111" strokeWidth="2" />
          <polygon points="318,116 375,148 375,164 318,132" fill="#cac6c0" stroke="#111" strokeWidth="1.5" />
          <polygon points="432,116 375,148 375,164 432,132" fill="#dedad4" stroke="#111" strokeWidth="1.5" />
          <polygon points="375,26 432,56 375,88 318,56" fill="#d0312d" stroke="#111" strokeWidth="2.2" />
          <polygon points="318,56 375,88 375,102 318,70" fill="#9c211e" stroke="#111" strokeWidth="1.5" />
          <polygon points="432,56 375,88 375,102 432,70" fill="#b72a26" stroke="#111" strokeWidth="1.5" />
          <path d="M360,57 L375,48 L390,57 L375,66 Z" fill="#fff" />
        </g>

        {/* NEXT.JS 15 Matrix (left) */}
        <g>
          <IsoTile cx={128} cy={248} rx={86} ry={48} />
          <polygon points="128,202 180,232 128,262 76,232" fill="#f5f3ef" stroke="#111" strokeWidth="2.4" />
          <polygon points="128,210 168,232 128,254 88,232" fill="#181716" />
          <line x1="106" y1="226" x2="148" y2="236" stroke="#d0312d" strokeWidth="3" />
          <line x1="106" y1="236" x2="136" y2="244" stroke="#a39e98" strokeWidth="2.5" />
        </g>

        {/* REDIS 7 SYNC (right) */}
        <g>
          <IsoTile cx={578} cy={248} rx={96} ry={54} />
          {[
            [545, 224],
            [595, 212],
            [558, 260],
            [608, 248],
          ].map(([x, y], i) => (
            <g key={i}>
              <polygon points={`${x},${y - 16} ${x + 30},${y} ${x},${y + 16} ${x - 30},${y}`} fill="#f2f0ec" stroke="#111" strokeWidth="2" />
              <polygon points={`${x},${y - 10} ${x + 20},${y} ${x},${y + 10} ${x - 20},${y}`} fill="#242220" />
              <line x1={x - 10} y1={y - 1} x2={x + 8} y2={y + 4} stroke="#f2f0ec" strokeWidth="2" />
            </g>
          ))}
        </g>

        {/* POSTGRES WORM cylinder (bottom center) */}
        <g>
          <IsoTile cx={375} cy={365} rx={96} ry={54} />
          <path d="M325,305 L325,365 A50,24 0 0,0 425,365 L425,305 Z" fill="#e8e6e1" stroke="#111" strokeWidth="2" />
          <ellipse cx="375" cy="305" rx="50" ry="24" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <ellipse cx="375" cy="305" rx="22" ry="10" fill="none" stroke="#d0312d" strokeWidth="2.5" />
          <path d="M325,332 A50,24 0 0,0 425,332" fill="none" stroke="#bdb9b2" strokeWidth="2.5" />
          <circle cx="404" cy="340" r="3" fill="#777" />
          <circle cx="404" cy="368" r="3" fill="#777" />
        </g>

        <IsoLabel x={492} y={84} title="FASTAPI CORE" sub="Presenton S3 + JWKS SSO" />
        <IsoLabel x={34} y={338} title="NEXT.JS 15" sub="O(1) matrix for 10k+ users" />
        <IsoLabel x={582} y={346} title="REDIS 7 SYNC" sub="<200ms live slides" align="middle" />
        <IsoLabel x={486} y={425} title="POSTGRES WORM" sub="SHA-256 hash ledger" />
      </svg>
    )
  }

  if (variant === 'auditelligence') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="Auditelligence dual-provider LLM architecture">
        <ArrowDef />
        <line x1="184" y1="224" x2="288" y2="224" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="418" y1="188" x2="508" y2="128" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="418" y1="262" x2="508" y2="322" stroke="#9a9590" strokeWidth="3" strokeDasharray="10 8" className="iso-flow-slow" markerEnd="url(#isoArrowDim)" />

        {/* AVA COPILOT (left) */}
        <g>
          <IsoTile cx={126} cy={224} rx={86} ry={48} />
          <polygon points="126,174 176,204 126,234 76,204" fill="#f5f3ef" stroke="#111" strokeWidth="2.4" />
          <polygon points="126,182 162,204 126,226 90,204" fill="#1d1b19" />
          <circle cx="116" cy="204" r="4" fill="#d0312d" />
          <circle cx="128" cy="204" r="4" fill="#f0eee9" />
          <circle cx="140" cy="204" r="4" fill="#a39e98" />
        </g>

        {/* PROVIDER FACTORY (center) */}
        <g>
          <IsoTile cx={354} cy={224} rx={96} ry={54} />
          <polygon points="354,166 416,202 354,238 292,202" fill="#d0312d" stroke="#111" strokeWidth="2.2" />
          <polygon points="292,202 354,238 354,262 292,226" fill="#9c211e" stroke="#111" strokeWidth="1.5" />
          <polygon points="416,202 354,238 354,262 416,226" fill="#b72a26" stroke="#111" strokeWidth="1.5" />
          <path d="M336,202 L354,190 L372,202 L354,214 Z" fill="#fff" />
        </g>

        {/* AWS BEDROCK (top right) */}
        <g>
          <IsoTile cx={562} cy={120} rx={88} ry={48} />
          <polygon points="562,74 612,102 562,130 512,102" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <polygon points="512,102 562,130 562,148 512,120" fill="#c7c3bd" stroke="#111" strokeWidth="1.5" />
          <polygon points="612,102 562,130 562,148 612,120" fill="#dad6d0" stroke="#111" strokeWidth="1.5" />
          <circle cx="562" cy="102" r="9" fill="#1b1918" />
        </g>

        {/* OPENAI GPT-4O (bottom right) */}
        <g>
          <IsoTile cx={562} cy={340} rx={88} ry={48} />
          <polygon points="562,294 612,322 562,350 512,322" fill="#e8e6e1" stroke="#111" strokeWidth="2" />
          <polygon points="512,322 562,350 562,368 512,340" fill="#bdb9b3" stroke="#111" strokeWidth="1.5" />
          <polygon points="612,322 562,350 562,368 612,340" fill="#d4d0ca" stroke="#111" strokeWidth="1.5" />
          <ellipse cx="562" cy="322" rx="14" ry="8" fill="none" stroke="#1b1918" strokeWidth="2.8" />
        </g>

        <IsoLabel x={40} y={316} title="AVA COPILOT" sub="Real-time SSE streaming" />
        <IsoLabel x={282} y={322} title="PROVIDER FACTORY" sub="Dynamic failover + Locust" />
        <IsoLabel x={488} y={56} title="AWS BEDROCK" sub="Claude 3.5 Sonnet / Haiku" />
        <IsoLabel x={486} y={425} title="OPENAI GPT-4O" sub="Structured ISO parity" />
      </svg>
    )
  }

  if (variant === 'xelfuel') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="Xelfuel n8n dual-telephony dispatch architecture">
        <ArrowDef />
        <line x1="406" y1="184" x2="508" y2="122" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="292" y1="248" x2="188" y2="310" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="408" y1="248" x2="506" y2="306" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />

        {/* N8N ENGINE (center) */}
        <g>
          <IsoTile cx={350} cy={222} rx={98} ry={56} />
          <polygon points="350,174 422,214 350,254 278,214" fill="#f3f1ed" stroke="#111" strokeWidth="2.4" />
          <polygon points="278,214 350,254 350,270 278,230" fill="#c7c3bd" stroke="#111" strokeWidth="1.5" />
          <polygon points="422,214 350,254 350,270 422,230" fill="#dad6d0" stroke="#111" strokeWidth="1.5" />
          <polygon points="350,185 406,215 350,245 294,215" fill="#1e1c1a" />
          <line x1="318" y1="215" x2="348" y2="198" stroke="#d9d5ce" strokeWidth="4" strokeLinecap="round" />
          <line x1="336" y1="226" x2="366" y2="209" stroke="#d9d5ce" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="372" cy="224" rx="12" ry="7.5" fill="#d0312d" stroke="#111" strokeWidth="1.5" />
        </g>

        {/* TWILIO IVR (top right) */}
        <g>
          <IsoTile cx={552} cy={112} rx={84} ry={48} />
          <polygon points="552,60 584,78 584,126 552,144 520,126 520,78" fill="#e6e4df" stroke="#111" strokeWidth="2" />
          <polygon points="552,44 592,66 552,88 512,66" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <path d="M565,58 Q582,24 596,42" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
        </g>

        {/* TTS FALLBACK (bottom left) */}
        <g>
          <IsoTile cx={136} cy={340} rx={86} ry={48} />
          {[
            [114, 290],
            [156, 304],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 16} y={y - 26} width="32" height="58" rx="6" fill="#f0eee9" stroke="#111" strokeWidth="2" />
              <rect x={x - 10} y={y - 16} width="20" height="18" rx="2" fill="#23211f" />
              <line x1={x + 8} y1={y - 26} x2={x + 8} y2={y - 52} stroke="#e0e0e0" strokeWidth="4" strokeLinecap="round" />
              <circle cx={x} cy={y + 18} r="4" fill="#d0312d" />
            </g>
          ))}
        </g>

        {/* XELRUNNER (bottom right) */}
        <g>
          <IsoTile cx={552} cy={340} rx={88} ry={48} />
          {[
            [522, 318],
            [568, 306],
            [538, 352],
            [584, 340],
          ].map(([x, y], i) => (
            <g key={i}>
              <polygon points={`${x},${y - 14} ${x + 26},${y} ${x},${y + 14} ${x - 26},${y}`} fill="#f2f0ec" stroke="#111" strokeWidth="2" />
              <polygon points={`${x},${y - 8} ${x + 17},${y} ${x},${y + 8} ${x - 17},${y}`} fill="#242220" />
            </g>
          ))}
        </g>

        <IsoLabel x={256} y={142} title="N8N + XELWALLET" sub="Depot sub-accounts + NRS QR" align="end" />
        <IsoLabel x={378} y={64} title="TWILIO IVR" sub="Primary voice robot" />
        <IsoLabel x={198} y={422} title="TTS FALLBACK" sub="NigeriaBulkSMS + SMS" />
        <IsoLabel x={578} y={420} title="XELRUNNER" sub="<45s · Sturges pump rates" align="middle" />
      </svg>
    )
  }

  if (variant === 'japar') {
    return (
      <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="Japar Gemini 2.0 and pgvector RAG architecture">
        <ArrowDef />
        <line x1="204" y1="158" x2="294" y2="210" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
        <line x1="494" y1="158" x2="412" y2="206" stroke="#9a9590" strokeWidth="3" strokeDasharray="10 8" className="iso-flow-slow" markerEnd="url(#isoArrowDim)" />
        <line x1="406" y1="278" x2="484" y2="324" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />

        {/* MENTEE QUERY (top left) */}
        <g>
          <IsoTile cx={150} cy={138} rx={84} ry={46} />
          <polygon points="150,104 196,130 150,156 104,130" fill="#e6e4df" stroke="#111" strokeWidth="2" />
          <polygon points="150,58 196,84 196,130 150,104" fill="#23211f" stroke="#f0eee9" strokeWidth="3" />
          <line x1="160" y1="84" x2="184" y2="98" stroke="#d0312d" strokeWidth="3" />
          <line x1="160" y1="96" x2="178" y2="106" stroke="#a39e98" strokeWidth="2.5" />
        </g>

        {/* GEMINI 2.0 (top right) */}
        <g>
          <IsoTile cx={542} cy={138} rx={84} ry={46} />
          <polygon points="542,104 588,130 542,156 496,130" fill="#e6e4df" stroke="#111" strokeWidth="2" />
          <polygon points="542,58 496,84 496,130 542,104" fill="#23211f" stroke="#f0eee9" strokeWidth="3" />
          <line x1="532" y1="84" x2="508" y2="98" stroke="#98c379" strokeWidth="3" />
          <line x1="532" y1="96" x2="514" y2="106" stroke="#a39e98" strokeWidth="2.5" />
        </g>

        {/* PGVECTOR RAG (center) */}
        <g>
          <IsoTile cx={348} cy={246} rx={104} ry={58} />
          <polygon points="326,184 374,210 326,238 278,212" fill="#d0312d" stroke="#111" strokeWidth="2" />
          <polygon points="278,212 326,238 326,262 278,236" fill="#9a201d" stroke="#111" strokeWidth="1.5" />
          <polygon points="374,210 326,238 326,262 374,234" fill="#b72a26" stroke="#111" strokeWidth="1.5" />
          <polygon points="378,210 426,236 378,264 330,238" fill="#f5f3ef" stroke="#111" strokeWidth="2" />
          <polygon points="330,238 378,264 378,288 330,262" fill="#c7c3bd" stroke="#111" strokeWidth="1.5" />
          <polygon points="426,236 378,264 378,288 426,260" fill="#dcd8d2" stroke="#111" strokeWidth="1.5" />
        </g>

        {/* DAILY WEBRTC + ESCROW (bottom right) */}
        <g>
          <IsoTile cx={532} cy={358} rx={86} ry={48} />
          <polygon points="532,320 584,348 532,376 480,348" fill="#dedad4" stroke="#111" strokeWidth="2" />
          <polygon points="532,300 568,320 532,340 496,320" fill="#f7f5f2" stroke="#111" strokeWidth="2" />
          <line x1="532" y1="316" x2="532" y2="256" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <polygon points="532,256 576,272 532,292" fill="#f5f3ef" stroke="#111" strokeWidth="2" />
          <path d="M542,272 L548,278 L558,268" fill="none" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <IsoLabel x={96} y={248} title="MENTEE QUERY" sub="Visa + career trajectory" />
        <IsoLabel x={582} y={228} title="GEMINI 2.0" sub="768-dim embeddings" align="middle" />
        <IsoLabel x={198} y={358} title="PGVECTOR RAG" sub="<85ms semantic match" />
        <IsoLabel x={392} y={442} title="DAILY WEBRTC" sub="UK Innovators Fund" />
      </svg>
    )
  }

  // 'aetherflow' multi-chain protocol
  return (
    <svg className="iso-diagram-svg" viewBox="0 0 700 470" role="img" aria-label="AetherFlow multi-chain settlement architecture">
      <ArrowDef />
      <line x1="184" y1="184" x2="292" y2="122" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
      <line x1="428" y1="120" x2="516" y2="170" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
      <line x1="518" y1="274" x2="424" y2="328" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />
      <line x1="294" y1="328" x2="196" y2="274" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="10 8" className="iso-flow" markerEnd="url(#isoArrow)" />

      {/* FLOWENGINE (top center) */}
      <g>
        <IsoTile cx={360} cy={104} rx={84} ry={46} />
        <polygon points="360,64 416,96 360,128 304,96" fill="#f5f3ef" stroke="#111" strokeWidth="2.2" />
        <path d="M332,96 L360,80 L388,96 M360,80 L360,114" fill="none" stroke="#1b1918" strokeWidth="4" strokeLinecap="round" />
        <circle cx="332" cy="96" r="5" fill="#d0312d" />
        <circle cx="388" cy="96" r="5" fill="#1b1918" />
        <circle cx="360" cy="114" r="5" fill="#1b1918" />
      </g>

      {/* ROUTER.SOL (right) */}
      <g>
        <IsoTile cx={562} cy={224} rx={90} ry={50} />
        <polygon points="562,174 622,208 562,242 502,208" fill="#f2f0ec" stroke="#111" strokeWidth="2" />
        <polygon points="502,208 562,242 562,268 502,234" fill="#c7c3bd" stroke="#111" strokeWidth="1.5" />
        <polygon points="622,208 562,242 562,268 622,234" fill="#dedad4" stroke="#111" strokeWidth="1.5" />
        <ellipse cx="562" cy="208" rx="28" ry="16" fill="#d0312d" stroke="#111" strokeWidth="2" />
        <ellipse cx="562" cy="208" rx="10" ry="6" fill="#1b1918" />
      </g>

      {/* SOLANA SPL (bottom center) */}
      <g>
        <IsoTile cx={360} cy={344} rx={86} ry={48} />
        {[12, 6, 0].map((dy, i) => (
          <g key={i}>
            <polygon
              points={`360,${298 + dy} 412,${326 + dy} 360,${354 + dy} 308,${326 + dy}`}
              fill={i === 2 ? '#f7f5f2' : '#d6d2cc'}
              stroke="#111"
              strokeWidth="2"
            />
          </g>
        ))}
        <line x1="336" y1="322" x2="368" y2="306" stroke="#1b1918" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="348" y1="332" x2="384" y2="314" stroke="#8a847e" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* EVM / USDT (left) */}
      <g>
        <IsoTile cx={142} cy={224} rx={84} ry={46} />
        <polygon points="104,164 176,204 176,252 104,212" fill="#f3f1ed" stroke="#111" strokeWidth="2.4" />
        <polygon points="112,180 168,211 168,242 112,211" fill="#1d1b19" />
        <line x1="120" y1="196" x2="152" y2="214" stroke="#f0eee9" strokeWidth="2.5" />
        <line x1="120" y1="205" x2="144" y2="218" stroke="#d0312d" strokeWidth="2.5" />
      </g>

      <IsoLabel x={480} y={84} title="FLOWENGINE" sub="Nonce + EIP-1559 gas" />
      <IsoLabel x={576} y={322} title="ROUTER.SOL" sub="Solidity ^0.8.20" align="middle" />
      <IsoLabel x={458} y={404} title="SOLANA SPL" sub="Auto ATA settlement" />
      <IsoLabel x={52} y={346} title="EVM / USDT" sub="EIP-712 gasless permits" />
    </svg>
  )
}
