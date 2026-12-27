import type { ReactNode } from 'react';

// Brand illustrations (flat + outline style, 400×400). Colours follow the theme tokens.
const F = 'var(--color-forest)';
const FS = 'var(--color-forest-soft)';
const S = 'var(--color-sage)';
const C = 'var(--color-copper)';
const CB = 'var(--color-copper-bright)';
const T = 'var(--color-thread)';
const SA = 'var(--color-sand)';
const P = 'var(--color-paper)';

const line = { stroke: F, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

function Sparkle({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
  return (
    <path
      d={`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`}
      fill={CB}
    />
  );
}

function Backdrop() {
  return (
    <>
      <circle cx="200" cy="205" r="160" fill="#fff" opacity=".5" />
      <circle cx="200" cy="205" r="176" fill="none" stroke={C} strokeWidth="2" strokeDasharray="6 9" opacity=".45" />
      <ellipse cx="200" cy="356" rx="125" ry="11" fill={F} opacity=".12" />
    </>
  );
}

/** Measuring tape along a path (yellow strip + tick marks). */
function Tape({ d }: { d: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={F} strokeWidth="15" strokeLinecap="round" />
      <path d={d} fill="none" stroke={CB} strokeWidth="11" strokeLinecap="round" />
      <path d={d} fill="none" stroke={F} strokeWidth="5" strokeDasharray="1.5 7" opacity=".7" />
    </>
  );
}

function Scissors({ transform }: { transform: string }) {
  return (
    <g transform={transform} {...line}>
      <path d="M-4 -6 L-70 -92 L6 -2 Z" fill={P} />
      <path d="M6 -4 L-86 -60 L-2 6 Z" fill={P} />
      <circle cx="-10" cy="24" r="16" fill={CB} />
      <circle cx="-10" cy="24" r="7" fill={P} />
      <circle cx="26" cy="10" r="16" fill={CB} />
      <circle cx="26" cy="10" r="7" fill={P} />
      <circle cx="1" cy="0" r="4" fill={F} />
    </g>
  );
}

function Hanger() {
  return (
    <g {...line} fill="none">
      <path d="M200 92 L200 80 Q214 74 214 62 Q214 48 200 48 Q187 48 186 60" />
      <path d="M118 126 L200 90 L282 126" strokeWidth="4" />
    </g>
  );
}

function Spool({ x, y, color, h = 70 }: { x: number; y: number; color: string; h?: number }) {
  return (
    <g {...line}>
      <rect x={x - 22} y={y - h} width="44" height={h} fill={color} />
      {[0.25, 0.5, 0.75].map((t) => (
        <path key={t} d={`M${x - 22} ${y - h * t} H${x + 22}`} strokeWidth="1.5" opacity=".35" />
      ))}
      <rect x={x - 30} y={y} width="60" height="11" rx="3" fill={SA} />
      <rect x={x - 30} y={y - h - 11} width="60" height="11" rx="3" fill={SA} />
    </g>
  );
}

function Jacket({ fill = FS, crest = false, stripes = false }: { fill?: string; crest?: boolean; stripes?: boolean }) {
  return (
    <g {...line}>
      <path d="M176 96 L224 96 L200 172 Z" fill={P} />
      <path d="M193 104 L207 104 L204 114 L196 114 Z" fill={T} />
      <path d="M196 114 L190 124 L200 178 L210 124 L204 114 Z" fill={C} />
      {stripes && <path d="M192 134 L208 128 M193 150 L208 144 M195 166 L206 162" stroke={P} strokeWidth="3" />}
      <path d="M176 96 L128 116 Q118 120 118 132 L122 332 L200 332 L200 196 Z" fill={fill} />
      <path d="M224 96 L272 116 Q282 120 282 132 L278 332 L200 332 L200 196 Z" fill={fill} />
      <path d="M176 96 L163 150 L200 202 Z" fill={F} />
      <path d="M224 96 L237 150 L200 202 Z" fill={F} />
      <circle cx="200" cy="238" r="4.5" fill={CB} />
      <circle cx="200" cy="272" r="4.5" fill={CB} />
      <path d="M136 276 L172 272 M228 272 L264 276" />
      {crest ? (
        <path d="M238 146 L262 146 L262 162 Q262 176 250 182 Q238 176 238 162 Z" fill={CB} />
      ) : (
        <>
          <path d="M236 164 L262 160" />
          <path d="M240 162 L246 146 L252 152 L258 144 L260 160" fill={CB} />
        </>
      )}
    </g>
  );
}

const scenes: Record<string, ReactNode> = {
  machine: (
    <>
      <Backdrop />
      <g {...line}>
        <rect x="70" y="282" width="260" height="34" rx="8" fill={F} />
        <path d="M92 282 L250 282 L262 262 L104 262 Z" fill={S} />
        <path d="M112 272 H170" stroke={T} strokeDasharray="7 6" />
        <path d="M120 150 Q120 128 142 128 L300 128 Q322 128 322 150 L322 282 L262 282 L262 186 L168 186 L168 220 Q168 232 156 232 L132 232 Q120 232 120 220 Z" fill={P} />
        <rect x="140" y="146" width="150" height="8" rx="4" fill={CB} stroke="none" />
        <rect x="272" y="198" width="38" height="54" rx="8" fill={SA} />
        <circle cx="291" cy="216" r="7" fill={C} />
        <path d="M145 232 V252" strokeWidth="5" />
        <path d="M145 252 V264" strokeWidth="2" />
        <rect x="133" y="256" width="24" height="7" rx="2" fill={F} />
        <circle cx="324" cy="168" r="27" fill={CB} />
        <circle cx="324" cy="168" r="8" fill={F} />
        <rect x="230" y="100" width="22" height="28" rx="3" fill={T} />
        <path d="M226 100 H256 M226 128 H256" strokeWidth="4" />
        <path d="M241 100 C241 80 160 90 150 128" fill="none" stroke={T} strokeWidth="2" />
      </g>
      <Sparkle x={92} y={110} />
      <Sparkle x={330} y={96} r={6} />
    </>
  ),
  doorstep: (
    <>
      <Backdrop />
      <g {...line}>
        <rect x="120" y="96" width="160" height="250" fill={SA} />
        <path d="M108 98 L200 50 L292 98 Z" fill={C} />
        <path d="M150 346 L150 190 Q150 140 200 140 Q250 140 250 190 L250 346 Z" fill={F} />
        <rect x="166" y="198" width="68" height="52" rx="8" fill={FS} stroke="none" />
        <rect x="166" y="264" width="68" height="66" rx="8" fill={FS} stroke="none" />
        <circle cx="238" cy="262" r="5" fill={CB} stroke="none" />
        <rect x="186" y="110" width="28" height="18" rx="4" fill={P} />
        <rect x="138" y="346" width="124" height="12" rx="4" fill={C} />
        <rect x="300" y="312" width="36" height="36" rx="4" fill={C} />
        <ellipse cx="308" cy="292" rx="10" ry="22" fill={S} transform="rotate(-20 308 292)" />
        <ellipse cx="330" cy="290" rx="10" ry="22" fill={S} transform="rotate(22 330 290)" />
        <path d="M318 160 C300 136 296 126 296 114 A22 22 0 1 1 340 114 C340 126 336 136 318 160 Z" fill={C} />
        <circle cx="318" cy="114" r="8" fill={P} />
        <circle cx="94" cy="318" r="26" fill={CB} />
        <circle cx="94" cy="318" r="8" fill={F} />
      </g>
      <Tape d="M116 334 Q140 352 196 352" />
      <Sparkle x={80} y={130} />
    </>
  ),
  shirt: (
    <>
      <Backdrop />
      <Hanger />
      <g {...line}>
        <path d="M162 106 L120 124 L96 212 L128 220 L136 182 L136 330 Q136 338 144 338 L256 338 Q264 338 264 330 L264 182 L272 220 L304 212 L280 124 L238 106 Z" fill={P} />
        <path d="M128 220 L96 212 L99 200 L131 208 Z M272 220 L304 212 L301 200 L269 208 Z" fill={S} />
        <path d="M168 104 Q200 94 232 104" fill="none" />
        <path d="M168 104 L200 132 L184 150 L158 116 Z" fill={P} />
        <path d="M232 104 L200 132 L216 150 L242 116 Z" fill={P} />
        <path d="M200 132 V338" strokeWidth="2" />
        {[166, 204, 242, 280].map((y) => (
          <circle key={y} cx="200" cy={y} r="4" fill={CB} />
        ))}
        <rect x="218" y="172" width="28" height="30" rx="3" fill="none" strokeWidth="2" />
      </g>
      <Sparkle x={96} y={96} />
      <Sparkle x={316} y={290} r={6} />
    </>
  ),
  suit: (
    <>
      <Backdrop />
      <g {...line}>
        <path d="M200 332 V360" strokeWidth="6" />
        <ellipse cx="200" cy="362" rx="42" ry="8" fill={F} />
        <rect x="186" y="66" width="28" height="30" rx="8" fill={SA} />
        <ellipse cx="200" cy="64" rx="17" ry="6" fill={C} />
      </g>
      <Jacket />
      <Sparkle x={96} y={120} />
      <Sparkle x={318} y={300} r={6} />
    </>
  ),
  blazer: (
    <>
      <Backdrop />
      <Hanger />
      <g transform="translate(0 6)">
        <Jacket fill={F} crest stripes />
      </g>
      <Sparkle x={98} y={92} />
      <Sparkle x={316} y={300} r={6} />
    </>
  ),
  alterations: (
    <>
      <Backdrop />
      <g {...line}>
        <path d="M140 76 L260 76 L272 340 L214 340 L200 156 L186 340 L128 340 Z" fill={FS} />
        <rect x="140" y="76" width="120" height="20" fill={F} />
        <path d="M166 104 L158 330 M234 104 L242 330" strokeWidth="1.5" opacity=".5" />
        <path d="M132 306 H186 M214 306 H268" stroke={P} strokeDasharray="7 6" />
      </g>
      <Tape d="M104 66 Q200 34 296 70" />
      <Scissors transform="translate(300 272) rotate(-8)" />
      <Sparkle x={90} y={250} />
    </>
  ),
  wedding: (
    <>
      <Backdrop />
      <g {...line}>
        <path d="M150 82 L250 82 L262 340 L138 340 Z" fill={P} />
        <path d="M150 86 L196 196 L196 332 L142 340 L132 122 Z" fill={C} />
        <path d="M250 86 L204 196 L204 332 L258 340 L268 122 Z" fill={C} />
        <path d="M200 100 L178 88 L178 112 Z M200 100 L222 88 L222 112 Z" fill={F} />
        <circle cx="200" cy="100" r="5" fill={F} />
        {[220, 254, 288].map((y) => (
          <circle key={y} cx="210" cy={y} r="4" fill={CB} />
        ))}
        <path d="M150 252 L180 248 M220 248 L250 252" />
        <path d="M158 146 L150 178 M158 146 L170 176" stroke={FS} />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={166 + 9 * Math.cos((a * Math.PI) / 180)} cy={138 + 9 * Math.sin((a * Math.PI) / 180)} r="7" fill={T} />
        ))}
        <circle cx="166" cy="138" r="5" fill={CB} />
      </g>
      <Sparkle x={104} y={96} />
      <Sparkle x={302} y={150} />
      <Sparkle x={290} y={84} r={5} />
    </>
  ),
  kids: (
    <>
      <Backdrop />
      <path d="M30 112 Q200 146 370 112" fill="none" stroke={F} strokeWidth="3" />
      <g {...line}>
        <path d="M102 126 L124 120 Q140 136 156 120 L178 126 L192 160 L174 167 L168 152 L168 234 L112 234 L112 152 L106 167 L88 160 Z" fill={S} />
        <path d="M124 120 Q140 150 156 120" fill="none" />
        <rect x="118" y="112" width="9" height="20" rx="2" fill={CB} />
        <rect x="153" y="112" width="9" height="20" rx="2" fill={CB} />
        <path d="M224 132 L300 132 L308 226 L272 226 L262 172 L252 226 L216 226 Z" fill={C} />
        <path d="M224 146 H300" />
        <rect x="230" y="120" width="9" height="20" rx="2" fill={CB} />
        <rect x="285" y="120" width="9" height="20" rx="2" fill={CB} />
      </g>
      <Sparkle x={330} y={240} />
      <Sparkle x={72} y={250} r={6} />
    </>
  ),
  tshirts: (
    <>
      <Backdrop />
      {[
        { x: 148, y: 206, r: -12, fill: S, polo: false },
        { x: 252, y: 206, r: 12, fill: C, polo: false },
        { x: 200, y: 226, r: 0, fill: FS, polo: true },
      ].map((t, i) => (
        <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.r})`} {...line}>
          <path d="M-30 -86 Q0 -72 30 -86 L72 -66 L94 -22 L62 -8 L56 -28 L56 92 L-56 92 L-56 -28 L-62 -8 L-94 -22 L-72 -66 Z" fill={t.fill} />
          {t.polo ? (
            <>
              <path d="M-30 -86 L-6 -62 L-18 -52 Z M30 -86 L6 -62 L18 -52 Z" fill={P} />
              <path d="M0 -70 V-30" />
              <circle cx="0" cy="-54" r="3" fill={CB} />
              <circle cx="0" cy="-38" r="3" fill={CB} />
            </>
          ) : (
            <path d="M-30 -86 Q0 -58 30 -86" fill="none" />
          )}
        </g>
      ))}
      <Sparkle x={96} y={96} />
      <Sparkle x={318} y={104} r={6} />
    </>
  ),
  embroidery: (
    <>
      <Backdrop />
      <g {...line}>
        <circle cx="196" cy="214" r="118" fill={C} />
        <circle cx="196" cy="214" r="102" fill={P} />
        <rect x="184" y="80" width="24" height="26" rx="4" fill={CB} />
        <circle cx="196" cy="74" r="7" fill={CB} />
        <path d="M196 230 Q188 270 202 300" fill="none" stroke={FS} strokeWidth="5" />
        <ellipse cx="178" cy="270" rx="18" ry="8" fill={S} transform="rotate(30 178 270)" />
        <ellipse cx="216" cy="262" rx="18" ry="8" fill={S} transform="rotate(-30 216 262)" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="196" cy="186" rx="13" ry="28" fill={T} transform={`rotate(${a} 196 210)`} />
        ))}
        <circle cx="196" cy="210" r="13" fill={CB} />
      </g>
      <path d="M300 92 L250 172" stroke={F} strokeWidth="4" strokeLinecap="round" />
      <path d="M300 92 C340 120 300 200 230 214" fill="none" stroke={T} strokeWidth="2.5" strokeDasharray="6 5" />
      <Sparkle x={86} y={110} />
      <Sparkle x={330} y={300} r={6} />
    </>
  ),
  coat: (
    <>
      <Backdrop />
      <Hanger />
      <g {...line}>
        <path d="M160 102 L120 118 L100 302 L130 308 L136 200 L136 350 L264 350 L264 200 L270 308 L300 302 L280 118 L240 102 Z" fill={P} />
        <path d="M176 102 L224 102 L200 124 Z" fill={S} />
        <path d="M160 102 L200 124 L186 192 L172 152 Z" fill={SA} />
        <path d="M240 102 L200 124 L214 192 L228 152 Z" fill={SA} />
        <path d="M200 124 V350" strokeWidth="2" />
        {[224, 264, 304].map((y) => (
          <circle key={y} cx="200" cy={y} r="4" fill={F} />
        ))}
        <path d="M226 170 L226 156 M236 170 L236 150" stroke={C} strokeWidth="4" />
        <rect x="218" y="168" width="32" height="30" rx="3" fill={P} />
        <path d="M168 110 C148 176 150 232 186 252" fill="none" stroke={F} strokeWidth="5" />
        <path d="M232 110 C246 150 240 196 216 222" fill="none" stroke={F} strokeWidth="5" />
        <circle cx="196" cy="256" r="11" fill={CB} />
      </g>
      <Sparkle x={86} y={120} />
      <Sparkle x={320} y={300} r={6} />
    </>
  ),
  chef: (
    <>
      <Backdrop />
      <g {...line}>
        <path d="M152 110 Q136 74 172 74 Q182 48 212 56 Q244 44 252 78 Q276 86 250 112 Z" fill={P} />
        <rect x="160" y="108" width="82" height="20" rx="3" fill={P} />
        <path d="M156 146 L114 162 L98 300 L128 306 L136 220 L136 340 L264 340 L264 220 L272 306 L302 300 L286 162 L244 146 Z" fill={P} />
        <rect x="170" y="138" width="60" height="14" rx="4" fill={C} />
        <path d="M232 152 V340" strokeWidth="2" />
        {[190, 232, 274].map((y) => (
          <g key={y}>
            <circle cx="182" cy={y} r="5" fill={F} />
            <circle cx="216" cy={y} r="5" fill={F} />
          </g>
        ))}
        <path d="M108 280 L128 284 M292 280 L272 284" stroke={C} strokeWidth="5" />
      </g>
      <Sparkle x={86} y={112} />
      <Sparkle x={316} y={96} r={6} />
    </>
  ),
  corporate: (
    <>
      <Backdrop />
      <Hanger />
      <g {...line}>
        <path d="M162 106 L120 124 L96 212 L128 220 L136 182 L136 330 Q136 338 144 338 L256 338 Q264 338 264 330 L264 182 L272 220 L304 212 L280 124 L238 106 Z" fill={S} />
        <path d="M168 104 L200 132 L184 150 L158 116 Z" fill={P} />
        <path d="M232 104 L200 132 L216 150 L242 116 Z" fill={P} />
        <path d="M194 132 L206 132 L212 220 L200 236 L188 220 Z" fill={F} />
        <path d="M174 118 L194 244 M226 118 L206 244" stroke={C} strokeWidth="5" />
        <rect x="176" y="240" width="48" height="62" rx="6" fill={P} />
        <rect x="188" y="252" width="24" height="20" rx="3" fill={CB} />
        <path d="M186 284 H214 M190 292 H210" strokeWidth="2" />
      </g>
      <Sparkle x={92} y={96} />
      <Sparkle x={318} y={290} r={6} />
    </>
  ),
  tools: (
    <>
      <Backdrop />
      <Tape d="M330 322 Q220 352 92 338" />
      <Spool x={118} y={300} color={T} />
      <Spool x={176} y={300} color={S} h={54} />
      <Spool x={146} y={214} color={CB} h={44} />
      <g {...line}>
        <rect x="222" y="296" width="60" height="16" rx="4" fill={SA} />
        <path d="M216 296 Q216 246 252 246 Q288 246 288 296 Z" fill={T} />
        <path d="M252 246 V296 M232 252 Q228 274 232 296 M272 252 Q276 274 272 296" strokeWidth="1.5" opacity=".4" />
        <path d="M238 254 L226 226 M256 250 L262 220 M270 258 L290 236" strokeWidth="2" />
        <circle cx="226" cy="226" r="5" fill={CB} />
        <circle cx="262" cy="220" r="5" fill={P} />
        <circle cx="290" cy="236" r="5" fill={CB} />
        <circle cx="330" cy="304" r="28" fill={CB} />
        <circle cx="330" cy="304" r="9" fill={F} />
      </g>
      <Scissors transform="translate(296 158) rotate(40) scale(.85)" />
      <Sparkle x={84} y={120} />
    </>
  ),
};

export type ArtName = keyof typeof scenes;

const tones: Record<string, string> = {
  sand: 'bg-sand',
  sage: 'bg-[#dfe9e1]',
  peach: 'bg-[#f5e2d2]',
  cream: 'bg-ivory',
};

/** Illustration panel. Fills its parent (parent needs a size, e.g. aspect-square or h-56). */
export default function Art({
  name,
  label,
  tone = 'sand',
  className = '',
}: {
  name: ArtName;
  label: string;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <div className={`absolute inset-0 ${tones[tone]} ${className}`}>
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label} className="size-full">
        {scenes[name]}
      </svg>
    </div>
  );
}
