/**
 * Grand whimsical arched wooden doors surrounded by stone, roots, climbing vines,
 * blossoms, and golden ornaments. Both door panels are directly clickable to open
 * outwards and reveal a luminous forest pathway preview behind them.
 */
export default function MagicalDoors({
  doorLeftRef,
  doorRightRef,
  seamGlowRef,
  archGlowRef,
  portalRef,
  lightSpillRef,
  onOpenDoors,
  canOpen = true,
}) {
  return (
    <div className="doors-assembly" aria-label="Grand magical wooden doors">
      {/* Subtle glowing aura around the carved archway */}
      <div ref={archGlowRef} className="doors-arch-glow" aria-hidden="true" />

      {/* Mossy stone & root frame */}
      <div className="doors-archway">
        {/* Decorative carved stone keystone */}
        <svg className="doors-arch-frame" viewBox="0 0 460 580" aria-hidden="true">
          <defs>
            <linearGradient id="stoneArch" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#657569" />
              <stop offset="48%" stopColor="#404f46" />
              <stop offset="100%" stopColor="#26312a" />
            </linearGradient>
            <linearGradient id="archGoldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8e4a8" />
              <stop offset="50%" stopColor="#e8c77d" />
              <stop offset="100%" stopColor="#a9843e" />
            </linearGradient>
          </defs>

          {/* Outer mossy stone arch ring */}
          <path
            d="M28 575 L28 242 C28 106, 118 22, 230 22 C342 22, 432 106, 432 242 L432 575 L392 575 L392 242 C392 132, 320 62, 230 62 C140 62, 68 132, 68 242 L68 575 Z"
            fill="url(#stoneArch)"
            stroke="#16211c"
            strokeWidth="3"
          />

          {/* Individual carved stone segments */}
          <g stroke="#1b2822" strokeWidth="2.2" opacity="0.58">
            <line x1="28" y1="320" x2="68" y2="320" />
            <line x1="28" y1="405" x2="68" y2="405" />
            <line x1="28" y1="490" x2="68" y2="490" />
            <line x1="392" y1="320" x2="432" y2="320" />
            <line x1="392" y1="405" x2="432" y2="405" />
            <line x1="392" y1="490" x2="432" y2="490" />
            <line x1="48" y1="168" x2="86" y2="184" />
            <line x1="98" y1="84" x2="128" y2="112" />
            <line x1="362" y1="84" x2="332" y2="112" />
            <line x1="412" y1="168" x2="374" y2="184" />
          </g>

          {/* Subtle golden inner hairline arch */}
          <path
            d="M71 572 L71 242 C71 134, 142 66, 230 66 C318 66, 389 134, 389 242 L389 572"
            fill="none"
            stroke="url(#archGoldTrim)"
            strokeWidth="2.2"
            opacity="0.7"
          />

          {/* Keystone crescent ornament at top of arch */}
          <path
            d="M206 16 C220 12, 240 12, 254 16 L248 64 L212 64 Z"
            fill="#4d5e53"
            stroke="#16211c"
            strokeWidth="2.5"
          />
          <circle cx="230" cy="40" r="10" fill="none" stroke="url(#archGoldTrim)" strokeWidth="2.2" />
          <path
            d="M230 30 L232.6 37.4 L240 40 L232.6 42.6 L230 50 L227.4 42.6 L220 40 L227.4 37.4 Z"
            fill="#f8e4a8"
          />

          {/* Soft moss draping along outer arch */}
          <g fill="#5b7862" opacity="0.8">
            <path d="M24 220 C16 248, 22 280, 38 292 C40 264, 38 242, 24 220 Z" />
            <path d="M108 42 C132 32, 162 34, 178 48 C154 58, 130 56, 108 42 Z" />
            <path d="M312 36 C338 38, 362 56, 374 78 C346 74, 326 60, 312 36 Z" />
            <path d="M436 270 C444 300, 438 332, 422 346 C420 318, 422 292, 436 270 Z" />
          </g>
        </svg>

        {/* Portal viewport area */}
        <div className="doors-viewport">
          {/* Warm enchanted world revealed BEHIND the wooden doors (Scene 2 teaser!) */}
          <div ref={portalRef} className="doors-portal" aria-hidden="true">
            <svg className="doors-portal__svg" viewBox="0 0 320 510" preserveAspectRatio="xMidYMid slice">
              <defs>
                <radialGradient id="portalSun" cx="50%" cy="38%" r="72%">
                  <stop offset="0%" stopColor="#fff8e0" />
                  <stop offset="28%" stopColor="#f3d893" />
                  <stop offset="62%" stopColor="#c9a8d8" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#355849" />
                </radialGradient>
                <linearGradient id="portalPath" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#fff5d2" />
                  <stop offset="50%" stopColor="#e8c77d" />
                  <stop offset="100%" stopColor="#c59958" />
                </linearGradient>
                <radialGradient id="portalLantern" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fffaf0" />
                  <stop offset="45%" stopColor="rgba(248, 228, 168, 0.55)" />
                  <stop offset="100%" stopColor="rgba(248, 228, 168, 0)" />
                </radialGradient>
              </defs>

              {/* Glowing sky & warm clearing */}
              <rect width="320" height="510" fill="url(#portalSun)" />

              {/* Soft distant forest silhouettes inside the doorway */}
              <g fill="#5b786b" opacity="0.45">
                <path d="M22 0 L48 0 L62 420 L10 420 Z" />
                <path d="M78 0 L98 0 L106 390 L70 390 Z" />
                <path d="M224 0 L242 0 L250 390 L214 390 Z" />
                <path d="M270 0 L298 0 L312 420 L258 420 Z" />
              </g>
              <g fill="#3a5c4d" opacity="0.72">
                <path d="M-8 0 L26 0 C20 180, 32 340, 44 510 L-8 510 Z" />
                <path d="M294 0 L328 0 L328 510 L276 510 C288 340, 300 180, 294 0 Z" />
              </g>

              {/* Luminous winding pathway leading into Scene 2 */}
              <path
                d="M148 250 C142 308, 118 370, 56 510 L264 510 C208 376, 178 308, 168 250 Z"
                fill="url(#portalPath)"
                opacity="0.92"
              />
              {/* Soft warm grass banks */}
              <path
                d="M0 330 C64 318, 116 336, 134 378 C114 426, 86 472, 56 510 L0 510 Z"
                fill="#52745e"
                opacity="0.7"
              />
              <path
                d="M320 330 C256 318, 204 336, 186 378 C206 426, 234 472, 264 510 L320 510 Z"
                fill="#52745e"
                opacity="0.7"
              />

              {/* Floating golden orbs along the distant path */}
              <circle cx="158" cy="242" r="24" fill="url(#portalLantern)" />
              <circle cx="122" cy="312" r="18" fill="url(#portalLantern)" />
              <circle cx="204" cy="336" r="20" fill="url(#portalLantern)" />
              <circle cx="96" cy="396" r="22" fill="url(#portalLantern)" />
              <circle cx="222" cy="414" r="22" fill="url(#portalLantern)" />
              <circle cx="160" cy="242" r="4" fill="#fffaf0" />
              <circle cx="122" cy="312" r="3" fill="#fffaf0" />
              <circle cx="204" cy="336" r="3.2" fill="#fffaf0" />
            </svg>
          </div>

          {/* 3D Perspective Clickable Door Pair */}
          <div className={`doors-pair ${canOpen ? 'doors-pair--interactive' : ''}`}>
            {/* LEFT WOODEN DOOR */}
            <button
              ref={doorLeftRef}
              type="button"
              className="door door--left"
              onClick={onOpenDoors}
              disabled={!canOpen}
              aria-label="Open the magical wooden doors"
            >
              <svg className="door__svg" viewBox="0 0 160 510" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <clipPath id="doorArchLeft">
                    <path d="M0 510 L0 179 C0 69, 71 0, 160 0 L160 510 Z" />
                  </clipPath>
                  <linearGradient id="woodLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2b1a12" />
                    <stop offset="28%" stopColor="#4c3020" />
                    <stop offset="72%" stopColor="#65412b" />
                    <stop offset="100%" stopColor="#3d2518" />
                  </linearGradient>
                  <linearGradient id="goldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fae8b4" />
                    <stop offset="50%" stopColor="#e8c77d" />
                    <stop offset="100%" stopColor="#a78139" />
                  </linearGradient>
                </defs>

                <g clipPath="url(#doorArchLeft)">
                  {/* Main door slab */}
                  <rect x="0" y="0" width="160" height="510" fill="url(#woodLeft)" />

                  {/* Plank grooves & wood grain */}
                  <g stroke="#24150e" strokeWidth="1.6" opacity="0.62">
                    <line x1="40" y1="0" x2="40" y2="510" />
                    <line x1="82" y1="0" x2="82" y2="510" />
                    <line x1="122" y1="0" x2="122" y2="510" />
                  </g>
                  <g fill="none" stroke="#855a3e" strokeWidth="1" opacity="0.28">
                    <path d="M18 60 C24 140, 12 220, 22 300 C28 360, 16 430, 20 495" />
                    <path d="M60 40 C52 135, 68 240, 56 350 C50 410, 64 460, 58 505" />
                    <path d="M104 75 C112 160, 96 250, 108 340 C114 405, 98 465, 104 505" />
                  </g>

                  {/* Recessed carved arched upper panel */}
                  <path
                    d="M20 220 L20 122 C20 68, 62 34, 134 34 L134 220 Z"
                    fill="#372217"
                    stroke="url(#goldLeft)"
                    strokeWidth="2.4"
                  />
                  {/* Carved botanical gold filigree inside upper panel */}
                  <path
                    d="M78 198 C64 156, 68 106, 114 66 M78 148 Q54 134 48 112 M84 120 Q106 112 118 92"
                    fill="none"
                    stroke="url(#goldLeft)"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                  <circle cx="114" cy="66" r="3.6" fill="#f8e4a8" />
                  <circle cx="48" cy="112" r="2.8" fill="#e8c77d" />

                  {/* Recessed carved lower panel */}
                  <rect
                    x="20"
                    y="322"
                    width="114"
                    height="152"
                    rx="14"
                    fill="#372217"
                    stroke="url(#goldLeft)"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M42 448 C62 406, 94 378, 116 348 M68 418 Q54 396 46 376 M84 396 Q104 406 114 426"
                    fill="none"
                    stroke="url(#goldLeft)"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    opacity="0.82"
                  />

                  {/* Split central crescent-and-leaf medallion (left half) */}
                  <path
                    d="M160 222 A48 48 0 0 0 160 318"
                    fill="#2d1c13"
                    stroke="url(#goldLeft)"
                    strokeWidth="3.2"
                  />
                  <path
                    d="M160 242 A28 28 0 0 0 160 298"
                    fill="none"
                    stroke="#fae8b4"
                    strokeWidth="2"
                    opacity="0.85"
                  />
                  {/* Decorative star dots on left medallion */}
                  <circle cx="134" cy="270" r="3.2" fill="#f8e4a8" />
                  <circle cx="144" cy="248" r="2" fill="#e8c77d" />
                  <circle cx="144" cy="292" r="2" fill="#e8c77d" />

                  {/* Ornate wrought-gold hinges */}
                  <path d="M0 156 L50 156 C58 156, 60 172, 50 172 L0 172 Z" fill="url(#goldLeft)" opacity="0.85" />
                  <circle cx="46" cy="164" r="3" fill="#3a2316" />
                  <path d="M0 398 L54 398 C62 398, 64 414, 54 414 L0 414 Z" fill="url(#goldLeft)" opacity="0.85" />
                  <circle cx="50" cy="406" r="3" fill="#3a2316" />

                  {/* Right-edge golden seam border & hanging ring handle */}
                  <line x1="158.5" y1="0" x2="158.5" y2="510" stroke="#e8c77d" strokeWidth="2.5" opacity="0.65" />
                  <circle cx="122" cy="270" r="7" fill="url(#goldLeft)" />
                  <circle cx="122" cy="282" r="11" fill="none" stroke="url(#goldLeft)" strokeWidth="3.2" />
                </g>
              </svg>
            </button>

            {/* RIGHT WOODEN DOOR */}
            <button
              ref={doorRightRef}
              type="button"
              className="door door--right"
              onClick={onOpenDoors}
              disabled={!canOpen}
              aria-label="Open the magical wooden doors"
            >
              <svg className="door__svg" viewBox="0 0 160 510" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <clipPath id="doorArchRight">
                    <path d="M0 510 L0 0 C89 0, 160 69, 160 179 L160 510 Z" />
                  </clipPath>
                  <linearGradient id="woodRight" x1="100%" y1="0%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#2b1a12" />
                    <stop offset="28%" stopColor="#4c3020" />
                    <stop offset="72%" stopColor="#65412b" />
                    <stop offset="100%" stopColor="#3d2518" />
                  </linearGradient>
                  <linearGradient id="goldRight" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fae8b4" />
                    <stop offset="50%" stopColor="#e8c77d" />
                    <stop offset="100%" stopColor="#a78139" />
                  </linearGradient>
                </defs>

                <g clipPath="url(#doorArchRight)">
                  {/* Main door slab */}
                  <rect x="0" y="0" width="160" height="510" fill="url(#woodRight)" />

                  {/* Plank grooves & grain */}
                  <g stroke="#24150e" strokeWidth="1.6" opacity="0.62">
                    <line x1="38" y1="0" x2="38" y2="510" />
                    <line x1="78" y1="0" x2="78" y2="510" />
                    <line x1="120" y1="0" x2="120" y2="510" />
                  </g>
                  <g fill="none" stroke="#855a3e" strokeWidth="1" opacity="0.28">
                    <path d="M142 60 C136 140, 148 220, 138 300 C132 360, 144 430, 140 495" />
                    <path d="M100 40 C108 135, 92 240, 104 350 C110 410, 96 460, 102 505" />
                    <path d="M56 75 C48 160, 64 250, 52 340 C46 405, 62 465, 56 505" />
                  </g>

                  {/* Mirrored carved arched upper panel */}
                  <path
                    d="M140 220 L140 122 C140 68, 98 34, 26 34 L26 220 Z"
                    fill="#372217"
                    stroke="url(#goldRight)"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M82 198 C96 156, 92 106, 46 66 M82 148 Q106 134 112 112 M76 120 Q54 112 42 92"
                    fill="none"
                    stroke="url(#goldRight)"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                  <circle cx="46" cy="66" r="3.6" fill="#f8e4a8" />
                  <circle cx="112" cy="112" r="2.8" fill="#e8c77d" />

                  {/* Mirrored carved lower panel */}
                  <rect
                    x="26"
                    y="322"
                    width="114"
                    height="152"
                    rx="14"
                    fill="#372217"
                    stroke="url(#goldRight)"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M118 448 C98 406, 66 378, 44 348 M92 418 Q106 396 114 376 M76 396 Q56 406 46 426"
                    fill="none"
                    stroke="url(#goldRight)"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    opacity="0.82"
                  />

                  {/* Split central crescent-and-leaf medallion (right half) */}
                  <path
                    d="M0 222 A48 48 0 0 1 0 318"
                    fill="#2d1c13"
                    stroke="url(#goldRight)"
                    strokeWidth="3.2"
                  />
                  <path
                    d="M0 242 A28 28 0 0 1 0 298"
                    fill="none"
                    stroke="#fae8b4"
                    strokeWidth="2"
                    opacity="0.85"
                  />
                  <circle cx="26" cy="270" r="3.2" fill="#f8e4a8" />
                  <circle cx="16" cy="248" r="2" fill="#e8c77d" />
                  <circle cx="16" cy="292" r="2" fill="#e8c77d" />

                  {/* Ornate wrought-gold hinges */}
                  <path d="M160 156 L110 156 C102 156, 100 172, 110 172 L160 172 Z" fill="url(#goldRight)" opacity="0.85" />
                  <circle cx="114" cy="164" r="3" fill="#3a2316" />
                  <path d="M160 398 L106 398 C98 398, 96 414, 106 414 L160 414 Z" fill="url(#goldRight)" opacity="0.85" />
                  <circle cx="110" cy="406" r="3" fill="#3a2316" />

                  {/* Left-edge golden seam border & hanging ring handle */}
                  <line x1="1.5" y1="0" x2="1.5" y2="510" stroke="#e8c77d" strokeWidth="2.5" opacity="0.65" />
                  <circle cx="38" cy="270" r="7" fill="url(#goldRight)" />
                  <circle cx="38" cy="282" r="11" fill="none" stroke="url(#goldRight)" strokeWidth="3.2" />
                </g>
              </svg>
            </button>
          </div>

          {/* Warm golden seam light leaking between closed doors */}
          <div ref={seamGlowRef} className="doors-seam-glow" aria-hidden="true" />
        </div>

        {/* Twisting flowering vines framing the stone arch */}
        <svg className="doors-vines" viewBox="0 0 460 580" aria-hidden="true">
          {/* Left climbing vine */}
          <path
            d="M44 548 C28 470, 62 405, 42 328 C26 264, 48 164, 128 84 C160 52, 190 42, 212 36"
            fill="none"
            stroke="#3a5b44"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <g fill="#6d8b72">
            <ellipse cx="38" cy="482" rx="11" ry="5.5" transform="rotate(-32 38 482)" />
            <ellipse cx="56" cy="432" rx="11" ry="5.5" transform="rotate(26 56 432)" />
            <ellipse cx="42" cy="364" rx="12" ry="6" transform="rotate(-24 42 364)" />
            <ellipse cx="36" cy="278" rx="11" ry="5.5" transform="rotate(-18 36 278)" />
            <ellipse cx="64" cy="186" rx="12" ry="5.5" transform="rotate(34 64 186)" />
            <ellipse cx="106" cy="116" rx="11" ry="5" transform="rotate(44 106 116)" />
            <ellipse cx="164" cy="58" rx="11" ry="5" transform="rotate(-14 164 58)" />
          </g>
          {/* Left blossoms */}
          <g>
            <circle cx="58" cy="402" r="5.5" fill="#d99c9a" />
            <circle cx="58" cy="402" r="2" fill="#f8e4a8" />
            <circle cx="48" cy="238" r="6" fill="#b9a6d3" />
            <circle cx="48" cy="238" r="2.2" fill="#fff6e0" />
            <circle cx="122" cy="86" r="5.8" fill="#f2e8d5" />
            <circle cx="122" cy="86" r="2" fill="#e8c77d" />
            <circle cx="182" cy="46" r="4.8" fill="#d99c9a" />
          </g>

          {/* Right climbing vine */}
          <path
            d="M416 548 C432 470, 398 405, 418 328 C434 264, 412 164, 332 84 C300 52, 270 42, 248 36"
            fill="none"
            stroke="#3a5b44"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <g fill="#6d8b72">
            <ellipse cx="422" cy="482" rx="11" ry="5.5" transform="rotate(32 422 482)" />
            <ellipse cx="404" cy="432" rx="11" ry="5.5" transform="rotate(-26 404 432)" />
            <ellipse cx="418" cy="364" rx="12" ry="6" transform="rotate(24 418 364)" />
            <ellipse cx="424" cy="278" rx="11" ry="5.5" transform="rotate(18 424 278)" />
            <ellipse cx="396" cy="186" rx="12" ry="5.5" transform="rotate(-34 396 186)" />
            <ellipse cx="354" cy="116" rx="11" ry="5" transform="rotate(-44 354 116)" />
            <ellipse cx="296" cy="58" rx="11" ry="5" transform="rotate(14 296 58)" />
          </g>
          {/* Right blossoms */}
          <g>
            <circle cx="402" cy="402" r="5.5" fill="#b9a6d3" />
            <circle cx="402" cy="402" r="2" fill="#fff6e0" />
            <circle cx="412" cy="238" r="6" fill="#d99c9a" />
            <circle cx="412" cy="238" r="2.2" fill="#f8e4a8" />
            <circle cx="338" cy="86" r="5.8" fill="#f2e8d5" />
            <circle cx="338" cy="86" r="2" fill="#e8c77d" />
            <circle cx="278" cy="46" r="4.8" fill="#b9a6d3" />
          </g>
        </svg>

        {/* Mossy stone threshold steps anchoring doors to the forest floor */}
        <div className="doors-steps" aria-hidden="true">
          <div className="doors-step doors-step--upper" />
          <div className="doors-step doors-step--lower" />
        </div>
      </div>

      {/* Volumetric warm light spilling outward once doors open */}
      <div ref={lightSpillRef} className="doors-light-spill" aria-hidden="true" />
    </div>
  );
}
