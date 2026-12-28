/**
 * Reusable lightweight SVG environmental layers giving each of Scene 2's
 * five enchanted chapters rich vegetation, water features, bioluminescent
 * mushrooms & plants, wildlife (birds, bees, dragonflies, moths), and
 * subtle organic CSS animations — strictly non-interactive so characters
 * and pathway navigation remain effortless.
 */

function Fern({ x, y, scale = 1, flip = false, color = '#2f5745', tip = '#5b8262', delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      <g className="fe-sway" style={{ animationDelay: delay }}>
        <path d="M0 0 C-10 -22, -26 -38, -46 -44 C-28 -26, -16 -14, 0 0 Z" fill={color} />
        <path d="M0 0 C-4 -26, 2 -48, 12 -64 C14 -38, 10 -18, 0 0 Z" fill={tip} opacity="0.9" />
        <path d="M0 0 C14 -18, 32 -28, 50 -28 C30 -14, 16 -6, 0 0 Z" fill={color} opacity="0.92" />
      </g>
    </g>
  );
}

function GrassTuft({ x, y, scale = 1, color = '#3c664e', delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className="fe-sway-fast" style={{ animationDelay: delay }}>
        <path d="M0 0 Q-6 -20 -15 -34 Q-4 -18 2 0 Z" fill={color} />
        <path d="M0 0 Q0 -24 4 -42 Q7 -22 4 0 Z" fill={color} opacity="0.88" />
        <path d="M2 0 Q10 -18 20 -28 Q10 -12 6 0 Z" fill={color} opacity="0.8" />
      </g>
    </g>
  );
}

function Shrub({ x, y, scale = 1, base = '#1c3a2f', mid = '#2d5443', hi = '#487458', delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className="fe-sway-slow" style={{ animationDelay: delay }}>
        <ellipse cx="0" cy="0" rx="58" ry="28" fill={base} />
        <ellipse cx="-26" cy="-14" rx="32" ry="24" fill={mid} />
        <ellipse cx="24" cy="-16" rx="34" ry="25" fill={mid} />
        <ellipse cx="0" cy="-26" rx="36" ry="26" fill={hi} />
      </g>
    </g>
  );
}

function WildFlower({ x, y, scale = 1, petal = '#d99c9a', core = '#fff4c8', stem = '#486e50', delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className="fe-sway-fast" style={{ animationDelay: delay }}>
        <path d="M0 0 Q-3 -14 0 -24" fill="none" stroke={stem} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="-5" cy="-10" rx="6" ry="2.6" fill={stem} transform="rotate(-28 -5 -10)" />
        <circle cx="0" cy="-29" r="5" fill={petal} />
        <circle cx="-5.5" cy="-24" r="4.5" fill={petal} opacity="0.92" />
        <circle cx="5.5" cy="-24" r="4.5" fill={petal} opacity="0.92" />
        <circle cx="-3.5" cy="-18.5" r="4" fill={petal} opacity="0.86" />
        <circle cx="3.5" cy="-18.5" r="4" fill={petal} opacity="0.86" />
        <circle cx="0" cy="-24" r="3.4" fill={core} />
      </g>
    </g>
  );
}

function TinyMushroom({ x, y, scale = 1, cap = '#e8c77d', glow = 'rgba(232, 199, 125, 0.55)', delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx="0" cy="-14" r="22" fill={glow} className="fe-pulse" style={{ animationDelay: delay }} />
      <path d="M-2 0 Q-2 -8 0 -13" stroke="#e4d8c4" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M-12 -11 C-10 -24, 10 -24, 12 -11 Z" fill={cap} />
      <circle cx="-4" cy="-16" r="1.4" fill="#fffaf0" opacity="0.78" />
      <circle cx="4" cy="-14.5" r="1.1" fill="#fffaf0" opacity="0.72" />
    </g>
  );
}

function Bird({ x, y, scale = 1, flip = false, body = '#7d92a6', belly = '#e8dcc8', delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      <g className="fe-bird" style={{ animationDelay: delay }}>
        <path d="M-12 2 L-24 6 L-18 -2 Z" fill={body} />
        <ellipse cx="0" cy="0" rx="13" ry="9" fill={body} />
        <ellipse cx="3" cy="2" rx="8" ry="5.5" fill={belly} />
        <circle cx="9" cy="-7" r="6.5" fill={body} />
        <path d="M14 -7 L20 -5 L14 -3 Z" fill="#e8c77d" />
        <circle cx="11" cy="-8" r="1.3" fill="#1b1815" />
      </g>
    </g>
  );
}

function Dragonfly({ x, y, scale = 1, color = '#8be4f5', delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className="fe-dragonfly" style={{ animationDelay: delay }}>
        <ellipse className="fe-wing" cx="-6" cy="-4" rx="11" ry="3.2" fill="#e4faff" opacity="0.72" transform="rotate(-16 -6 -4)" />
        <ellipse className="fe-wing" cx="6" cy="-4" rx="11" ry="3.2" fill="#e4faff" opacity="0.72" transform="rotate(16 6 -4)" />
        <ellipse className="fe-wing" cx="-5" cy="1" rx="8" ry="2.2" fill="#c9f3ff" opacity="0.58" transform="rotate(12 -5 1)" />
        <ellipse className="fe-wing" cx="5" cy="1" rx="8" ry="2.2" fill="#c9f3ff" opacity="0.58" transform="rotate(-12 5 1)" />
        <line x1="0" y1="-6" x2="0" y2="12" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="0" cy="-7" r="2.6" fill="#d8fbff" />
      </g>
    </g>
  );
}

function Bee({ x, y, delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className="fe-bee" style={{ animationDelay: delay }}>
        <ellipse className="fe-wing" cx="-4" cy="-5" rx="5.5" ry="3" fill="#fffef4" opacity="0.82" transform="rotate(-24 -4 -5)" />
        <ellipse className="fe-wing" cx="4" cy="-5" rx="5.5" ry="3" fill="#fffef4" opacity="0.82" transform="rotate(24 4 -5)" />
        <ellipse cx="0" cy="0" rx="6.5" ry="4.5" fill="#f0c858" stroke="#3b2814" strokeWidth="1" />
        <line x1="-2" y1="-4" x2="-2" y2="4" stroke="#2c1d10" strokeWidth="1.6" />
        <line x1="2" y1="-4" x2="2" y2="4" stroke="#2c1d10" strokeWidth="1.6" />
      </g>
    </g>
  );
}

function Moth({ x, y, delay = '0s' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className="fe-moth" style={{ animationDelay: delay }}>
        <ellipse className="fe-wing" cx="-6" cy="0" rx="7" ry="4.2" fill="#f5e8ce" opacity="0.85" transform="rotate(-14 -6 0)" />
        <ellipse className="fe-wing" cx="6" cy="0" rx="7" ry="4.2" fill="#f5e8ce" opacity="0.85" transform="rotate(14 6 0)" />
        <circle cx="0" cy="0" r="1.8" fill="#5e4b38" />
      </g>
    </g>
  );
}

function LilyPad({ x, y, scale = 1, color = '#497866', flower = null }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className="fe-drift-water">
        <path d="M0 0 L18 -4 A18 8 0 1 0 18 4 Z" fill={color} opacity="0.9" />
        {flower ? (
          <g transform="translate(-4, -3)">
            <circle cx="-4" cy="0" r="3.6" fill={flower} />
            <circle cx="4" cy="0" r="3.6" fill={flower} />
            <circle cx="0" cy="-3" r="3.8" fill={flower} />
            <circle cx="0" cy="0" r="1.8" fill="#fff6cc" />
          </g>
        ) : null}
      </g>
    </g>
  );
}

function MossyStone({ x, y, rx = 34, ry = 14, stone = '#334640', moss = '#4e7356' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill={stone} />
      <path d={`M${-rx * 0.78} ${-ry * 0.25} Q0 ${-ry * 1.1} ${rx * 0.78} ${-ry * 0.25} Q0 ${-ry * 0.15} ${-rx * 0.78} ${-ry * 0.25} Z`} fill={moss} opacity="0.86" />
    </g>
  );
}

export default function ForestFloraAndWildlife({ variant = 'mysterious' }) {
  if (variant === 'mysterious') {
    return (
      <svg className="chapter-flora-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {/* Quiet mossy left brook sneaking between ancient roots */}
        <path d="M-10 712 C110 704, 210 742, 290 790 C350 826, 392 868, 412 908 L260 908 C222 860, 142 820, -10 806 Z" fill="#1e494d" opacity="0.72" />
        <path className="fe-water-shimmer" d="M22 740 Q120 738 205 768" fill="none" stroke="#8fd0cf" strokeWidth="2.5" strokeLinecap="round" opacity="0.48" />
        <path className="fe-water-shimmer" d="M110 788 Q210 796 292 838" fill="none" stroke="#8fd0cf" strokeWidth="2" strokeLinecap="round" opacity="0.4" style={{ animationDelay: '1.1s' }} />

        {/* Layered dark bushes & deep undergrowth */}
        <Shrub x={130} y={640} scale={1.5} base="#0d211b" mid="#163329" hi="#264d3e" />
        <Shrub x={312} y={616} scale={1.08} base="#0e241d" mid="#1a3a2f" hi="#2d5746" delay="0.6s" />
        <Shrub x={1156} y={626} scale={1.18} base="#0e241d" mid="#1a3a2f" hi="#2d5746" delay="0.4s" />
        <Shrub x={1324} y={652} scale={1.55} base="#0c1f19" mid="#153026" hi="#244a3b" delay="1.2s" />

        {/* Mossy stones & climbing root vines */}
        <MossyStone x={242} y={760} rx={38} ry={14} stone="#273a34" moss="#3f664a" />
        <MossyStone x={1184} y={752} rx={44} ry={16} stone="#273a34" moss="#3f664a" />
        <MossyStone x={108} y={818} rx={32} ry={12} stone="#23342e" moss="#3a5e44" />

        {/* Climbing ivy hugging left and right colossal trunks */}
        <g className="fe-sway-slow" style={{ animationDelay: '0.8s' }}>
          <path d="M196 580 C210 470, 174 390, 212 280 C236 212, 198 150, 216 92" fill="none" stroke="#345640" strokeWidth="3.2" />
          <ellipse cx="192" cy="442" rx="10" ry="5" fill="#4f7558" transform="rotate(-24 192 442)" />
          <ellipse cx="212" cy="340" rx="11" ry="5" fill="#5b8262" transform="rotate(28 212 340)" />
          <ellipse cx="204" cy="218" rx="9" ry="4.5" fill="#466b4e" transform="rotate(-20 204 218)" />
        </g>
        <g className="fe-sway-slow" style={{ animationDelay: '1.4s' }}>
          <path d="M1248 594 C1228 486, 1266 392, 1230 276 C1210 212, 1244 150, 1228 96" fill="none" stroke="#345640" strokeWidth="3.2" />
          <ellipse cx="1248" cy="456" rx="10" ry="5" fill="#4f7558" transform="rotate(22 1248 456)" />
          <ellipse cx="1230" cy="352" rx="10.5" ry="5" fill="#5b8262" transform="rotate(-24 1230 352)" />
        </g>

        {/* Rich ferns & tall swaying grasses */}
        <Fern x={64} y={718} scale={1.15} color="#1e3d31" tip="#3a634b" />
        <Fern x={392} y={694} scale={0.92} flip color="#214235" tip="#416b51" delay="0.8s" />
        <Fern x={1054} y={694} scale={0.95} color="#214235" tip="#416b51" delay="0.5s" />
        <Fern x={1380} y={726} scale={1.2} flip color="#1b382d" tip="#355c46" delay="1.1s" />
        <GrassTuft x={182} y={722} scale={1.08} color="#2b523f" />
        <GrassTuft x={442} y={840} scale={1.2} color="#284c3a" delay="0.4s" />
        <GrassTuft x={984} y={846} scale={1.25} color="#284c3a" delay="0.9s" />
        <GrassTuft x={1268} y={782} scale={1.1} color="#2b523f" delay="1.3s" />

        {/* Tiny root mushroom clusters in warm gold, turquoise & lavender */}
        <TinyMushroom x={282} y={744} scale={0.85} cap="#e8c77d" glow="rgba(232, 199, 125, 0.42)" />
        <TinyMushroom x={312} y={754} scale={0.62} cap="#7ecdc8" glow="rgba(126, 205, 200, 0.45)" delay="0.7s" />
        <TinyMushroom x={1142} y={742} scale={0.82} cap="#b9a6d3" glow="rgba(185, 166, 211, 0.42)" delay="0.4s" />
        <TinyMushroom x={1172} y={750} scale={0.58} cap="#e8c77d" glow="rgba(232, 199, 125, 0.4)" delay="1.2s" />

        {/* Fallen autumn leaves along pathway edge */}
        <g opacity="0.72">
          <ellipse cx="478" cy="792" rx="7" ry="3.2" fill="#9c6c46" transform="rotate(-18 478 792)" />
          <ellipse cx="526" cy="836" rx="6" ry="2.8" fill="#7d563c" transform="rotate(24 526 836)" />
          <ellipse cx="904" cy="818" rx="7.5" ry="3.2" fill="#9c6c46" transform="rotate(14 904 818)" />
          <ellipse cx="868" cy="768" rx="5.5" ry="2.6" fill="#b47e4e" transform="rotate(-22 868 768)" />
        </g>

        {/* Quiet woodland songbird resting on overhanging branch */}
        <Bird x={486} y={171} scale={0.95} body="#6a818f" belly="#e4d6c0" />
        {/* Tiny wild blooms tucked by roots */}
        <WildFlower x={212} y={784} scale={0.78} petal="#c8a8d8" stem="#365c45" />
        <WildFlower x={1214} y={786} scale={0.82} petal="#d99c9a" stem="#365c45" delay="0.5s" />
      </svg>
    );
  }

  if (variant === 'mushrooms') {
    return (
      <svg className="chapter-flora-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {/* Small reflective bioluminescent forest pool on lower-right */}
        <ellipse cx="1180" cy="814" rx="188" ry="52" fill="#234d5e" opacity="0.78" />
        <ellipse cx="1180" cy="812" rx="130" ry="28" fill="none" stroke="#8fd8f0" strokeWidth="1.6" className="fe-ripple" opacity="0.48" />
        <ellipse cx="1180" cy="812" rx="76" ry="15" fill="none" stroke="#d0b6f8" strokeWidth="1.4" className="fe-ripple" opacity="0.42" style={{ animationDelay: '1.3s' }} />
        <LilyPad x={1108} y={810} scale={0.95} color="#3b6e68" flower="#f2c8df" />
        <LilyPad x={1252} y={822} scale={0.82} color="#356660" flower="#c7e6ff" />

        {/* Layered lush emerald-lavender undergrowth */}
        <Shrub x={118} y={668} scale={1.45} base="#142d2d" mid="#244a48" hi="#3b6e62" />
        <Shrub x={318} y={632} scale={1.0} base="#183232" mid="#2a544f" hi="#497b6d" delay="0.5s" />
        <Shrub x={1326} y={662} scale={1.4} base="#142d2d" mid="#244a48" hi="#3b6e62" delay="0.9s" />

        {/* Terraced glowing shelf mushrooms clinging to distant trunks */}
        <g>
          <path d="M164 388 C196 376, 212 396, 174 406 Z" fill="#89dcd8" opacity="0.92" />
          <path d="M162 418 C186 408, 198 424, 168 432 Z" fill="#f0b6d0" opacity="0.88" />
          <path d="M1076 346 C1048 336, 1036 354, 1068 362 Z" fill="#c7b0f0" opacity="0.92" />
          <path d="M1078 376 C1054 368, 1044 382, 1072 390 Z" fill="#f2cf7e" opacity="0.9" />
        </g>

        {/* Bioluminescent mushroom clusters in turquoise, pink, lavender & warm gold */}
        <TinyMushroom x={118} y={766} scale={1.25} cap="#76dcd8" glow="rgba(118, 220, 216, 0.55)" />
        <TinyMushroom x={158} y={784} scale={0.9} cap="#ee9ec4" glow="rgba(238, 158, 196, 0.52)" delay="0.6s" />
        <TinyMushroom x={486} y={770} scale={0.78} cap="#b9a6d3" glow="rgba(185, 166, 211, 0.48)" delay="1.1s" />
        <TinyMushroom x={516} y={780} scale={0.58} cap="#f0cf78" glow="rgba(240, 207, 120, 0.45)" delay="0.3s" />
        <TinyMushroom x={934} y={776} scale={0.82} cap="#76dcd8" glow="rgba(118, 220, 216, 0.48)" delay="0.8s" />
        <TinyMushroom x={1330} y={744} scale={1.15} cap="#f0a8ca" glow="rgba(240, 168, 202, 0.52)" delay="0.5s" />

        {/* Glowing ferns & coiled magical plants */}
        <Fern x={64} y={742} scale={1.12} color="#285856" tip="#6fc7c0" />
        <Fern x={412} y={732} scale={0.88} flip color="#325064" tip="#b9a6d3" delay="0.6s" />
        <Fern x={988} y={736} scale={0.9} color="#285856" tip="#6fc7c0" delay="0.9s" />
        <WildFlower x={256} y={772} scale={1.08} petal="#e4a6cc" core="#fff7d8" stem="#4e8a7c" />
        <WildFlower x={448} y={818} scale={0.94} petal="#8ae0dc" core="#fff7d8" stem="#4e8a7c" delay="0.4s" />
        <WildFlower x={1024} y={832} scale={1.02} petal="#c9b2f2" core="#fff7d8" stem="#4e8a7c" delay="0.8s" />
        <WildFlower x={1294} y={796} scale={0.92} petal="#f2cf7e" core="#fffaf0" stem="#4e8a7c" delay="1.2s" />

        {/* Mossy stones glowing softly from neighboring mushrooms */}
        <MossyStone x={238} y={796} rx={34} ry={13} stone="#283d46" moss="#5a8880" />
        <MossyStone x={1074} y={778} rx={32} ry={12} stone="#283d46" moss="#5a8880" />

        {/* Hovering luminous dragonflies & moths near the giant mushrooms */}
        <Dragonfly x={302} y={406} scale={0.95} color="#8fe8f2" />
        <Dragonfly x={1112} y={448} scale={0.9} color="#d6b8f8" delay="1.4s" />
        <Moth x={1224} y={644} delay="0.8s" />
      </svg>
    );
  }

  if (variant === 'moonlit') {
    return (
      <svg className="chapter-flora-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {/* Mini cascading moonlit waterfall pouring over mossy rocks on left bank */}
        <g>
          <MossyStone x={198} y={562} rx={58} ry={22} stone="#1c384a" moss="#3b6e78" />
          <MossyStone x={256} y={584} rx={42} ry={18} stone="#183244" moss="#34626c" />
          <path d="M188 558 C184 606, 174 646, 178 688 L226 688 C222 642, 224 606, 218 558 Z" fill="#8ad8f2" opacity="0.62" />
          <path className="fe-waterfall" d="M196 558 L194 684 M210 560 L212 686" stroke="#eaf9ff" strokeWidth="3.5" strokeDasharray="12 10" opacity="0.8" />
          <ellipse cx="202" cy="692" rx="46" ry="12" fill="none" stroke="#c8f0ff" strokeWidth="2" className="fe-ripple" opacity="0.72" />
          <ellipse cx="202" cy="692" rx="28" ry="8" fill="none" stroke="#ffffff" strokeWidth="1.5" className="fe-ripple" opacity="0.58" style={{ animationDelay: '1.1s' }} />
        </g>

        {/* Reflective moonlit stream lily pads, floating silver flowers & mossy stepping stones */}
        <LilyPad x={346} y={762} scale={1.08} color="#2f6672" flower="#e4f6ff" />
        <LilyPad x={428} y={794} scale={0.86} color="#295966" flower="#cbbdf0" />
        <LilyPad x={1064} y={778} scale={1.04} color="#2f6672" flower="#e4f6ff" />
        <LilyPad x={1152} y={754} scale={0.88} color="#295966" />
        <ellipse cx="520" cy="790" rx="42" ry="10" fill="none" stroke="#bcebff" strokeWidth="1.5" className="fe-ripple" opacity="0.45" />
        <ellipse cx="940" cy="774" rx="46" ry="11" fill="none" stroke="#bcebff" strokeWidth="1.5" className="fe-ripple" opacity="0.45" style={{ animationDelay: '1.5s' }} />

        {/* Stepping stones emerging along left edge */}
        <MossyStone x={264} y={730} rx={26} ry={9} stone="#3b5a6c" moss="#6699aa" />
        <MossyStone x={1188} y={792} rx={28} ry={10} stone="#3b5a6c" moss="#6699aa" />

        {/* Silver-blue reeds, ferns & luminous plants framing banks */}
        <Shrub x={102} y={668} scale={1.25} base="#0e2436" mid="#1a3e54" hi="#2f6076" />
        <Shrub x={1348} y={672} scale={1.32} base="#0e2436" mid="#1a3e54" hi="#2f6076" delay="0.7s" />
        <Fern x={62} y={744} scale={1.12} color="#1a4254" tip="#68b6cc" />
        <Fern x={1376} y={746} scale={1.15} flip color="#1a4254" tip="#68b6cc" delay="0.8s" />
        <GrassTuft x={148} y={732} scale={1.2} color="#3a7488" />
        <GrassTuft x={1276} y={738} scale={1.2} color="#3a7488" delay="0.5s" />
        <GrassTuft x={302} y={692} scale={0.95} color="#458599" delay="0.9s" />

        {/* Glowing crystal-blue plants & mushroom clusters */}
        <TinyMushroom x={132} y={778} scale={0.95} cap="#7cd8f5" glow="rgba(124, 216, 245, 0.55)" />
        <TinyMushroom x={1282} y={766} scale={0.9} cap="#b4d2fa" glow="rgba(180, 210, 250, 0.52)" delay="0.6s" />
        <WildFlower x={256} y={688} scale={0.95} petal="#9ce0f8" core="#ffffff" stem="#3a7488" />
        <WildFlower x={1216} y={694} scale={0.98} petal="#c2dcf8" core="#ffffff" stem="#3a7488" delay="0.7s" />

        {/* Dragonflies hovering gracefully above the moonlit stream & silver moths near lanterns */}
        <Dragonfly x={456} y={624} scale={1.1} color="#8ce6ff" />
        <Dragonfly x={972} y={616} scale={1.0} color="#cce8ff" delay="1.2s" />
        <Dragonfly x={706} y={598} scale={0.86} color="#a0d8ff" delay="2.1s" />
        <Moth x={392} y={488} delay="0.4s" />
        <Moth x={1054} y={482} delay="1.3s" />
      </svg>
    );
  }

  if (variant === 'golden') {
    return (
      <svg className="chapter-flora-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {/* Sparkling brook shimmer, lily pads & stepping stones */}
        <path className="fe-water-shimmer" d="M1146 626 Q1166 658 1196 688" fill="none" stroke="#eefcff" strokeWidth="2.6" strokeLinecap="round" opacity="0.62" />
        <path className="fe-water-shimmer" d="M1222 726 Q1258 764 1296 810" fill="none" stroke="#eefcff" strokeWidth="2.4" strokeLinecap="round" opacity="0.58" style={{ animationDelay: '0.9s' }} />
        <LilyPad x={1242} y={718} scale={0.92} color="#4d7e60" flower="#fff4d6" />
        <LilyPad x={1326} y={806} scale={1.02} color="#467558" flower="#f2bfc2" />
        <MossyStone x={1156} y={702} rx={24} ry={9} stone="#7e8878" moss="#648c5c" />

        {/* Lush golden-sage flowering bushes framing both sides of the sunlit meadow */}
        <Shrub x={108} y={644} scale={1.38} base="#3d5e41" mid="#587c52" hi="#84a36e" />
        <Shrub x={274} y={612} scale={0.96} base="#426444" mid="#618656" hi="#94b072" delay="0.6s" />
        <Shrub x={1338} y={654} scale={1.32} base="#3d5e41" mid="#587c52" hi="#84a36e" delay="0.4s" />

        {/* Climbing flowering vines winding up the wooden Village Ahead signpost */}
        <g className="fe-sway-slow" style={{ animationDelay: '0.5s' }}>
          <path d="M980 666 C968 624, 992 590, 976 544" fill="none" stroke="#4f7c4a" strokeWidth="2.8" />
          <circle cx="972" cy="616" r="4.5" fill="#e89c9a" />
          <circle cx="988" cy="586" r="4.2" fill="#f5e2a0" />
          <circle cx="975" cy="558" r="3.8" fill="#c8b4e2" />
        </g>

        {/* Rich swaying ferns, tall sunlit grasses & abundant colorful wildflowers */}
        <Fern x={62} y={744} scale={1.18} color="#467047" tip="#88a862" />
        <Fern x={388} y={796} scale={0.86} flip color="#4e784c" tip="#a8be6a" delay="0.5s" />
        <Fern x={1054} y={818} scale={0.88} color="#4e784c" tip="#a8be6a" delay="0.9s" />
        <GrassTuft x={172} y={782} scale={1.22} color="#6d945a" />
        <GrassTuft x={338} y={742} scale={1.08} color="#7ea362" delay="0.4s" />
        <GrassTuft x={1092} y={764} scale={1.1} color="#6d945a" delay="0.8s" />
        <GrassTuft x={1256} y={856} scale={1.2} color="#5e864f" delay="1.2s" />

        <WildFlower x={196} y={746} scale={1.1} petal="#e89e9c" core="#fff0a6" stem="#4b7548" />
        <WildFlower x={252} y={792} scale={0.96} petal="#c9b2e6" core="#fff4c4" stem="#4b7548" delay="0.4s" />
        <WildFlower x={312} y={762} scale={1.02} petal="#f7dc84" core="#b5763a" stem="#4b7548" delay="0.8s" />
        <WildFlower x={436} y={824} scale={0.9} petal="#f8f2e4" core="#f0c858" stem="#4b7548" delay="1.1s" />
        <WildFlower x={1004} y={752} scale={1.04} petal="#e89e9c" core="#fff0a6" stem="#4b7548" delay="0.3s" />
        <WildFlower x={1064} y={796} scale={0.94} petal="#c9b2e6" core="#fff4c4" stem="#4b7548" delay="0.7s" />
        <WildFlower x={1118} y={832} scale={1.0} petal="#f7dc84" core="#b5763a" stem="#4b7548" delay="1.2s" />

        {/* Tiny cheerful bees visiting flowers & songbirds on sunlit branches */}
        <Bee x={208} y={696} delay="0.2s" />
        <Bee x={324} y={718} delay="1.4s" />
        <Bee x={1016} y={708} delay="0.9s" />
        <Bird x={258} y={92} scale={1.0} body="#b07c58" belly="#f7ecd8" />
        <Bird x={1196} y={82} scale={0.92} flip body="#6d92a0" belly="#f7ecd8" delay="1.1s" />
      </svg>
    );
  }

  // Chapter V — Woodland Village Reveal
  return (
    <svg className="chapter-flora-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* Sparkling village stream ripples & lily pads */}
      <path className="fe-water-shimmer" d="M46 710 Q144 700 228 712" fill="none" stroke="#eefcff" strokeWidth="2.4" strokeLinecap="round" opacity="0.62" />
      <path className="fe-water-shimmer" d="M266 726 Q356 724 446 718" fill="none" stroke="#eefcff" strokeWidth="2" strokeLinecap="round" opacity="0.54" style={{ animationDelay: '1.0s' }} />
      <LilyPad x={108} y={726} scale={0.96} color="#4d8476" flower="#f6d2d8" />
      <LilyPad x={378} y={728} scale={0.86} color="#467a6c" flower="#fff6da" />

      {/* Charming wooden garden picket fences around both cottages */}
      <g fill="#dfd0b8" stroke="#856e56" strokeWidth="1.6">
        {[72, 92, 112, 132].map((fx) => (
          <path key={fx} d={`M${fx} 608 L${fx + 6} 596 L${fx + 12} 608 L${fx + 12} 642 L${fx} 642 Z`} />
        ))}
        <rect x="66" y="616" width="76" height="5" rx="2" />
        {[1282, 1302, 1322, 1342].map((fx) => (
          <path key={fx} d={`M${fx} 612 L${fx + 6} 600 L${fx + 12} 612 L${fx + 12} 646 L${fx} 646 Z`} />
        ))}
        <rect x="1276" y="620" width="76" height="5" rx="2" />
      </g>

      {/* Lush cottage garden bushes, ferns & colorful flowers */}
      <Shrub x={82} y={644} scale={1.1} base="#3d5f46" mid="#5a815e" hi="#84a87e" />
      <Shrub x={364} y={626} scale={0.82} base="#3d5f46" mid="#5a815e" hi="#84a87e" delay="0.6s" />
      <Shrub x={1048} y={628} scale={0.88} base="#3d5f46" mid="#5a815e" hi="#84a87e" delay="0.4s" />
      <Shrub x={1354} y={652} scale={1.15} base="#3d5f46" mid="#5a815e" hi="#84a87e" delay="1.0s" />

      <Fern x={46} y={766} scale={1.08} color="#446d4c" tip="#7ea372" />
      <Fern x={1384} y={774} scale={1.1} flip color="#446d4c" tip="#7ea372" delay="0.7s" />
      <GrassTuft x={148} y={772} scale={1.1} color="#58805c" />
      <GrassTuft x={1282} y={784} scale={1.12} color="#58805c" delay="0.5s" />

      {/* Colorful cottage garden blossoms */}
      <WildFlower x={124} y={668} scale={0.96} petal="#e49fa0" core="#fff2b0" stem="#48704e" />
      <WildFlower x={362} y={652} scale={0.9} petal="#c8b0e2" core="#fff6d4" stem="#48704e" delay="0.4s" />
      <WildFlower x={418} y={684} scale={0.96} petal="#f6d884" core="#b57a3c" stem="#48704e" delay="0.8s" />
      <WildFlower x={1032} y={686} scale={0.96} petal="#e49fa0" core="#fff2b0" stem="#48704e" delay="0.3s" />
      <WildFlower x={1088} y={666} scale={0.92} petal="#c8b0e2" core="#fff6d4" stem="#48704e" delay="0.9s" />
      <WildFlower x={1324} y={676} scale={0.96} petal="#f6d884" core="#b57a3c" stem="#48704e" delay="1.2s" />

      {/* Little decorative cottage mushrooms */}
      <TinyMushroom x={338} y={644} scale={0.62} cap="#d99c9a" glow="rgba(217, 156, 154, 0.4)" />
      <TinyMushroom x={1108} y={654} scale={0.64} cap="#e8c77d" glow="rgba(232, 199, 125, 0.45)" delay="0.6s" />

      {/* Cheerful birds perched on cottage roofs & tiny moths orbiting village lanterns */}
      <Bird x={222} y={442} scale={0.92} body="#c88278" belly="#f9f0e0" />
      <Bird x={1196} y={452} scale={0.88} flip body="#769ab0" belly="#f9f0e0" delay="1.2s" />
      <Moth x={576} y={488} delay="0.3s" />
      <Moth x={866} y={492} delay="1.1s" />
    </svg>
  );
}
