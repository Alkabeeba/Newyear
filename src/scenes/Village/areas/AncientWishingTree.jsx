import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';

// Hand-placed irregular leaf-cluster helper coordinates (x, y, rx, ry, rot)
// Asymmetrical composition spanning wide across the sky with open gaps for branches & sky.
const BACK_FOLIAGE = [
  { cx: 360, cy: 365, rx: 120, ry: 74, r: -14 },
  { cx: 470, cy: 280, rx: 135, ry: 82, r: -8 },
  { cx: 610, cy: 195, rx: 148, ry: 88, r: -4 },
  { cx: 790, cy: 185, rx: 162, ry: 96, r: 5 },
  { cx: 960, cy: 255, rx: 142, ry: 86, r: 10 },
  { cx: 1110, cy: 345, rx: 128, ry: 78, r: 16 },
  { cx: 245, cy: 425, rx: 95, ry: 58, r: -18 },
  { cx: 1215, cy: 410, rx: 92, ry: 56, r: 18 },
  { cx: 560, cy: 340, rx: 110, ry: 68, r: 4 },
  { cx: 885, cy: 335, rx: 120, ry: 72, r: -6 },
];

const MID_FOLIAGE = [
  // Far-left sweeping bough
  { d: 'M128 432 C110 388, 162 344, 224 358 C264 334, 326 346, 336 392 C356 418, 322 456, 266 446 C220 468, 152 464, 128 432 Z' },
  // Upper-left billowing crown
  { d: 'M278 332 C256 266, 322 204, 412 222 C458 176, 548 188, 568 256 C598 292, 558 348, 488 338 C432 368, 314 374, 278 332 Z' },
  // High central-left crest (sky gap around upper right)
  { d: 'M468 202 C448 128, 534 72, 626 98 C678 52, 768 64, 788 134 C812 178, 760 226, 686 218 C626 248, 506 246, 468 202 Z' },
  // Towering asymmetric right-upper peak
  { d: 'M712 176 C704 102, 788 44, 882 78 C938 46, 1022 86, 1018 158 C1054 204, 996 258, 916 244 C854 274, 738 252, 712 176 Z' },
  // Mid-right sprawling mass
  { d: 'M918 326 C894 252, 976 196, 1068 228 C1132 206, 1214 254, 1206 322 C1232 368, 1176 416, 1102 396 C1038 424, 944 396, 918 326 Z' },
  // Far-right drooping outer wing
  { d: 'M1118 416 C1118 366, 1184 332, 1244 358 C1292 346, 1342 384, 1326 428 C1336 462, 1278 486, 1226 464 C1180 482, 1126 458, 1118 416 Z' },
  // Lower inner framing cluster left
  { d: 'M348 412 C340 364, 404 328, 468 352 C516 336, 566 372, 548 418 C522 454, 444 460, 400 436 C370 444, 352 432, 348 412 Z' },
  // Lower inner framing cluster right
  { d: 'M882 404 C878 354, 944 324, 1012 346 C1058 332, 1106 368, 1088 414 C1060 452, 982 456, 938 432 C906 440, 886 426, 882 404 Z' },
  // Central airy crown accent bridging limbs
  { d: 'M610 318 C602 272, 668 238, 730 258 C786 244, 838 278, 822 322 C802 356, 728 364, 676 344 C640 352, 616 338, 610 318 Z' },
];

const SAGE_HIGHLIGHTS = [
  { d: 'M170 402 C188 368, 250 362, 286 382 C254 398, 206 410, 170 402 Z' },
  { d: 'M330 278 C356 226, 446 210, 502 238 C462 256, 386 286, 330 278 Z' },
  { d: 'M518 148 C550 96, 650 86, 712 118 C662 142, 578 164, 518 148 Z' },
  { d: 'M766 132 C812 80, 916 74, 976 116 C926 144, 830 156, 766 132 Z' },
  { d: 'M982 268 C1026 222, 1118 220, 1166 264 C1114 288, 1034 294, 982 268 Z' },
  { d: 'M1162 390 C1198 354, 1268 358, 1296 394 C1262 414, 1200 412, 1162 390 Z' },
  { d: 'M382 378 C416 346, 480 344, 516 372 C480 390, 424 396, 382 378 Z' },
  { d: 'M642 288 C684 252, 758 254, 796 284 C758 304, 688 306, 642 288 Z' },
  { d: 'M918 370 C958 336, 1022 340, 1054 370 C1020 388, 956 390, 918 370 Z' },
];

const RIM_GLOW_CLUSTERS = [
  { d: 'M528 118 C576 74, 668 68, 712 104 C664 114, 582 124, 528 118 Z', fill: 'url(#awtGoldRim)' },
  { d: 'M786 96 C842 54, 938 58, 986 102 C936 112, 846 114, 786 96 Z', fill: 'url(#awtGoldRim)' },
  { d: 'M338 244 C382 198, 456 196, 496 226 C450 236, 384 248, 338 244 Z', fill: 'url(#awtLavRim)' },
  { d: 'M1002 238 C1058 202, 1138 214, 1172 256 C1122 260, 1048 254, 1002 238 Z', fill: 'url(#awtLavRim)' },
];

const HANGING_TENDRILS = [
  { x: 204, y: 446, len: 86, curve: -12 },
  { x: 274, y: 448, len: 108, curve: 14 },
  { x: 408, y: 432, len: 74, curve: -8 },
  { x: 492, y: 438, len: 92, curve: 10 },
  { x: 960, y: 430, len: 88, curve: -10 },
  { x: 1048, y: 424, len: 104, curve: 12 },
  { x: 1186, y: 458, len: 90, curve: -11 },
  { x: 1264, y: 454, len: 72, curve: 8 },
];

const MAGIC_LIGHTS = [
  { x: 222, y: 418, r: 4.2, hue: 'gold' },
  { x: 298, y: 392, r: 3.6, hue: 'lav' },
  { x: 374, y: 320, r: 4.6, hue: 'gold' },
  { x: 446, y: 266, r: 3.4, hue: 'cream' },
  { x: 498, y: 372, r: 4.8, hue: 'gold' },
  { x: 548, y: 196, r: 4.0, hue: 'lav' },
  { x: 618, y: 158, r: 5.0, hue: 'gold' },
  { x: 658, y: 294, r: 3.8, hue: 'cream' },
  { x: 742, y: 144, r: 4.6, hue: 'gold' },
  { x: 794, y: 256, r: 3.5, hue: 'lav' },
  { x: 848, y: 124, r: 4.2, hue: 'gold' },
  { x: 912, y: 204, r: 4.8, hue: 'cream' },
  { x: 974, y: 358, r: 4.4, hue: 'gold' },
  { x: 1038, y: 282, r: 3.6, hue: 'lav' },
  { x: 1094, y: 368, r: 4.8, hue: 'gold' },
  { x: 1172, y: 318, r: 3.8, hue: 'cream' },
  { x: 1236, y: 424, r: 4.2, hue: 'gold' },
  // Delicate lights drifting near the ancient trunk & roots
  { x: 642, y: 472, r: 3.2, hue: 'gold' },
  { x: 798, y: 492, r: 3.6, hue: 'lav' },
  { x: 562, y: 638, r: 3.4, hue: 'gold' },
  { x: 882, y: 646, r: 3.8, hue: 'gold' },
];

/**
 * Enormous, ancient, organic woodland Wishing Tree SVG artwork.
 * Features massive buttress roots, gnarled textured trunk, asymmetrical
 * twisting primary/secondary branches, multi-tiered irregular foliage,
 * hanging moss tendrils, and soft twinkling magical lights.
 * (No wish cards or collection UI — purely distant environmental reveal.)
 */
export default function AncientWishingTree({ pulseCount = 0, awakened = false }) {
  const treeRef = useRef(null);
  const pulseAuraRef = useRef(null);
  const trunkGlowRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.awt-aura', {
        opacity: 0.94,
        scale: 1.06,
        transformOrigin: '50% 50%',
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.awt-sway-left', {
        rotation: 0.9,
        transformOrigin: '92% 72%',
        duration: 5.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.awt-sway-right', {
        rotation: -0.9,
        transformOrigin: '8% 72%',
        duration: 5.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.awt-tendril', {
        rotation: (i) => (i % 2 === 0 ? 3.2 : -3.2),
        transformOrigin: '50% 0%',
        duration: (i) => 3.6 + (i % 3) * 0.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.22,
      });

      gsap.to('.awt-light', {
        opacity: 1,
        scale: 1.32,
        transformOrigin: '50% 50%',
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.18, from: 'random' },
      });

      gsap.to('.awt-light-halo', {
        opacity: 0.92,
        scale: 1.24,
        transformOrigin: '50% 50%',
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.24, from: 'random' },
      });
    }, treeRef);

    return () => ctx.revert();
  }, []);

  // Subtle luminous ripple whenever a wish ornament is opened
  useEffect(() => {
    if (pulseCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pulseAuraRef.current,
        { opacity: 0, scale: 0.82 },
        {
          opacity: 0.85,
          scale: 1.12,
          transformOrigin: '50% 50%',
          duration: 0.75,
          ease: 'power2.out',
          onComplete: () => gsap.to(pulseAuraRef.current, { opacity: 0, duration: 0.9 }),
        },
      );
      gsap.fromTo(
        '.awt-light-halo',
        { scale: 1 },
        { scale: 1.65, opacity: 1, duration: 0.45, yoyo: true, repeat: 1, stagger: { each: 0.03, from: 'random' } },
      );
    }, treeRef);
    return () => ctx.revert();
  }, [pulseCount]);

  // Full canopy & trunk awakening sequence once all 10 wishes are discovered
  useEffect(() => {
    if (!awakened) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.to(trunkGlowRef.current, {
        opacity: 0.92,
        duration: reduced ? 0 : 1.9,
        ease: 'power2.out',
      });
      gsap.to('.awt-aura', {
        opacity: 1,
        scale: 1.18,
        transformOrigin: '50% 50%',
        duration: reduced ? 0 : 2.1,
        ease: 'power2.out',
      });
      if (!reduced) {
        gsap.to('.awt-light', {
          scale: 1.65,
          opacity: 1,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: { each: 0.08, from: 'random' },
        });
      }
    }, treeRef);
    return () => ctx.revert();
  }, [awakened]);

  return (
    <g ref={treeRef} className={`awt-root ${awakened ? 'awt-root--awakened' : ''}`}>
      <defs>
        {/* Warm atmospheric heart halo behind canopy */}
        <radialGradient id="awtCanopyHalo" cx="50%" cy="42%" r="54%">
          <stop offset="0%" stopColor="rgba(255, 245, 206, 0.76)" />
          <stop offset="32%" stopColor="rgba(232, 199, 125, 0.34)" />
          <stop offset="62%" stopColor="rgba(185, 166, 211, 0.2)" />
          <stop offset="100%" stopColor="rgba(36, 61, 53, 0)" />
        </radialGradient>

        {/* Bark gradients for massive organic trunk & twisting limbs */}
        <linearGradient id="awtBarkMain" x1="15%" y1="0%" x2="88%" y2="0%">
          <stop offset="0%" stopColor="#261912" />
          <stop offset="28%" stopColor="#3e2a1d" />
          <stop offset="60%" stopColor="#5e412c" />
          <stop offset="82%" stopColor="#463022" />
          <stop offset="100%" stopColor="#251a13" />
        </linearGradient>

        <linearGradient id="awtBarkDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#312319" />
          <stop offset="100%" stopColor="#1d140f" />
        </linearGradient>

        <linearGradient id="awtRootHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b281c" />
          <stop offset="50%" stopColor="#725036" />
          <stop offset="100%" stopColor="#2e2017" />
        </linearGradient>

        {/* Multi-tier foliage gradients */}
        <linearGradient id="awtLeafBack" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#2c4e43" />
          <stop offset="65%" stopColor="#1e3830" />
          <stop offset="100%" stopColor="#162923" />
        </linearGradient>

        <linearGradient id="awtLeafMid" x1="25%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%" stopColor="#3f6652" />
          <stop offset="48%" stopColor="#29483b" />
          <stop offset="100%" stopColor="#1c332b" />
        </linearGradient>

        <linearGradient id="awtLeafSage" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#94ab8f" />
          <stop offset="58%" stopColor="#69856c" />
          <stop offset="100%" stopColor="#3f5d48" />
        </linearGradient>

        <linearGradient id="awtGoldRim" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="rgba(248, 224, 152, 0.56)" />
          <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
        </linearGradient>

        <linearGradient id="awtLavRim" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="rgba(196, 178, 224, 0.48)" />
          <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
        </linearGradient>

        <radialGradient id="awtOrbGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 248, 214, 0.92)" />
          <stop offset="40%" stopColor="rgba(232, 199, 125, 0.4)" />
          <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
        </radialGradient>

        <radialGradient id="awtOrbLav" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(240, 232, 255, 0.9)" />
          <stop offset="42%" stopColor="rgba(185, 166, 211, 0.36)" />
          <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
        </radialGradient>
      </defs>

      {/* Soft ethereal backdrop halo radiating behind the entire ancient tree */}
      <ellipse className="awt-aura" cx="720" cy="340" rx="640" ry="340" fill="url(#awtCanopyHalo)" opacity="0.78" />
      <ellipse
        ref={pulseAuraRef}
        cx="720"
        cy="300"
        rx="560"
        ry="300"
        fill="url(#awtCanopyHalo)"
        opacity="0"
        pointerEvents="none"
      />

      {/* TIER 1: Deep back-layer foliage & recessed branches giving monumental volume */}
      <g opacity="0.88">
        {BACK_FOLIAGE.map((b, i) => (
          <ellipse
            key={i}
            cx={b.cx}
            cy={b.cy}
            rx={b.rx}
            ry={b.ry}
            transform={`rotate(${b.r} ${b.cx} ${b.cy})`}
            fill="url(#awtLeafBack)"
          />
        ))}
      </g>

      {/* Rear shadow limbs peeking through distant foliage gaps */}
      <g fill="url(#awtBarkDark)" opacity="0.82">
        <path d="M685 450 C630 390, 560 330, 480 280 C520 330, 580 390, 650 470 Z" />
        <path d="M755 445 C820 378, 910 318, 1005 268 C948 320, 868 386, 795 468 Z" />
        <path d="M715 390 C708 310, 692 240, 668 176 C684 242, 696 312, 702 396 Z" />
      </g>

      {/* Soft drifting willow/moss tendrils under outer canopy limbs */}
      <g fill="none" stroke="#53725b" strokeWidth="2.4" strokeLinecap="round" opacity="0.62">
        {HANGING_TENDRILS.map((t, i) => (
          <g key={i} className="awt-tendril">
            <path
              d={`M${t.x} ${t.y} Q${t.x + t.curve} ${t.y + t.len * 0.5} ${t.x - t.curve * 0.4} ${t.y + t.len}`}
            />
            <circle cx={t.x - t.curve * 0.4} cy={t.y + t.len} r="2.6" fill="#e8c77d" opacity="0.72" stroke="none" />
          </g>
        ))}
      </g>

      {/* Massive gnarled ancient trunk & sweeping buttress roots */}
      <g>
        {/* Outer rear roots grounding the tree wide across the ridge */}
        <path
          d="M598 598 C508 628, 410 662, 312 698 C390 692, 486 672, 578 656 Z"
          fill="#2d2018"
        />
        <path
          d="M842 598 C936 628, 1044 656, 1138 696 C1058 692, 962 674, 862 658 Z"
          fill="#2d2018"
        />

        {/* Core massive twisting ancient trunk */}
        <path
          d="M542 686 C568 612, 594 520, 608 430 C618 368, 616 322, 598 286 L836 276 C818 326, 820 378, 834 446 C850 532, 874 614, 912 688 C860 682, 804 686, 756 694 C692 678, 616 680, 542 686 Z"
          fill="url(#awtBarkMain)"
        />

        {/* Sculpted thick primary buttress roots gripping the earth */}
        <path
          d="M618 530 C570 598, 488 646, 368 708 C422 706, 492 688, 560 658 C600 640, 628 608, 646 570 Z"
          fill="url(#awtRootHighlight)"
        />
        <path
          d="M674 584 C650 634, 604 676, 526 720 C574 716, 636 694, 682 654 C702 636, 712 612, 716 588 Z"
          fill="#4a3324"
        />
        <path
          d="M786 544 C824 606, 902 654, 1028 712 C970 706, 898 684, 834 652 C796 632, 774 602, 762 568 Z"
          fill="url(#awtRootHighlight)"
        />
        <path
          d="M726 600 C738 644, 778 684, 846 724 C812 720, 766 700, 734 666 C714 646, 708 624, 708 602 Z"
          fill="#3f2b1e"
        />

        {/* Organic swirling bark texture grooves & knots */}
        <g fill="none" stroke="#1e140e" strokeLinecap="round" opacity="0.58">
          <path d="M624 342 C634 426, 616 520, 588 628" strokeWidth="4.2" />
          <path d="M668 318 C678 418, 662 532, 650 656" strokeWidth="3.6" />
          <path d="M722 308 C712 414, 732 518, 720 652" strokeWidth="4.4" />
          <path d="M774 328 C768 424, 792 528, 824 640" strokeWidth="3.8" />
          <path d="M812 362 C806 436, 830 518, 868 626" strokeWidth="3" />
          {/* Ancient knot hollow */}
          <ellipse cx="702" cy="492" rx="18" ry="26" strokeWidth="3" />
          <ellipse cx="702" cy="492" rx="9" ry="15" fill="#18100c" stroke="none" opacity="0.82" />
        </g>

        {/* Warm golden rim light along sunlit bark edges */}
        <g fill="none" stroke="rgba(248, 224, 152, 0.34)" strokeWidth="2.8" strokeLinecap="round">
          <path d="M618 332 C628 408, 610 492, 580 582" />
          <path d="M816 334 C812 408, 832 496, 866 592" />
        </g>

        {/* Golden luminous veins running up the trunk (illuminated during All-10 Awakening!) */}
        <g
          ref={trunkGlowRef}
          fill="none"
          stroke="#ffe9a6"
          strokeLinecap="round"
          opacity="0"
          pointerEvents="none"
        >
          <path d="M640 660 C662 560, 672 440, 676 310" strokeWidth="4.2" opacity="0.75" />
          <path d="M722 654 C716 542, 728 430, 722 292" strokeWidth="5.2" opacity="0.92" />
          <path d="M798 656 C784 556, 774 446, 766 308" strokeWidth="4.2" opacity="0.75" />
          <path d="M510 666 C586 632, 646 572, 680 500" strokeWidth="3.2" opacity="0.65" />
          <path d="M936 668 C856 632, 796 574, 756 502" strokeWidth="3.2" opacity="0.65" />
        </g>

        {/* Soft sage moss cushions nestled among roots */}
        <g fill="#5f7e63" opacity="0.78">
          <path d="M462 668 Q506 648 548 668 Q514 684 462 668 Z" />
          <path d="M622 678 Q666 660 704 676 Q664 692 622 678 Z" />
          <path d="M896 672 Q948 650 996 672 Q952 688 896 672 Z" />
          <path d="M628 432 Q652 418 674 434 Q648 446 628 432 Z" />
        </g>
      </g>

      {/* Massive twisting primary & secondary branches spreading wide across sky */}
      <g fill="url(#awtBarkMain)">
        {/* Far-left colossal sweeping bough */}
        <path
          d="M624 388 C540 364, 444 378, 336 404 C264 422, 206 426, 156 414 C216 402, 272 388, 344 364 C446 330, 540 326, 626 332 Z"
        />
        {/* Upper-left twisting fork */}
        <path
          d="M642 326 C572 288, 496 254, 412 248 C358 244, 326 266, 294 278 C334 246, 378 220, 440 222 C522 224, 594 252, 668 294 Z"
        />
        {/* High central-left soaring limb */}
        <path
          d="M686 296 C666 230, 626 178, 566 138 C538 118, 514 112, 488 112 C524 98, 560 106, 600 132 C658 170, 702 224, 722 292 Z"
        />
        {/* High central-right crown limb */}
        <path
          d="M736 296 C762 224, 804 166, 868 122 C906 96, 944 92, 974 102 C934 112, 896 134, 854 172 C806 216, 774 264, 756 306 Z"
        />
        {/* Mid-right expansive twisting bough */}
        <path
          d="M798 336 C894 294, 984 266, 1072 276 C1126 282, 1170 296, 1212 296 C1168 312, 1114 316, 1054 312 C968 308, 886 338, 806 382 Z"
        />
        {/* Far-right low gracefully arching limb */}
        <path
          d="M808 386 C902 368, 998 378, 1110 404 C1184 422, 1246 420, 1296 408 C1242 400, 1182 390, 1106 368 C1000 338, 900 334, 808 342 Z"
        />
      </g>

      {/* Delicate secondary twigs weaving into canopy clusters */}
      <g fill="none" stroke="#362419" strokeWidth="5.5" strokeLinecap="round" opacity="0.88">
        <path d="M446 346 Q418 308 382 292" />
        <path d="M350 384 Q306 350 264 342" />
        <path d="M566 238 Q554 192 528 168" />
        <path d="M850 180 Q898 158 938 164" />
        <path d="M1006 290 Q1058 250 1106 238" />
        <path d="M1098 378 Q1152 346 1196 344" />
        <path d="M726 268 Q716 206 734 152" />
      </g>

      {/* TIER 2 & 3: Asymmetrical layered foliage masses swaying softly in breeze */}
      <g className="awt-sway-left">
        {MID_FOLIAGE.slice(0, 3).map((m, i) => (
          <path key={i} d={m.d} fill="url(#awtLeafMid)" />
        ))}
        {MID_FOLIAGE.slice(6, 7).map((m, i) => (
          <path key={`li-${i}`} d={m.d} fill="url(#awtLeafMid)" />
        ))}
        {SAGE_HIGHLIGHTS.slice(0, 3).map((s, i) => (
          <path key={`sl-${i}`} d={s.d} fill="url(#awtLeafSage)" opacity="0.84" />
        ))}
        {SAGE_HIGHLIGHTS.slice(6, 7).map((s, i) => (
          <path key={`sli-${i}`} d={s.d} fill="url(#awtLeafSage)" opacity="0.78" />
        ))}
      </g>

      <g className="awt-sway-right">
        {MID_FOLIAGE.slice(3, 6).map((m, i) => (
          <path key={i} d={m.d} fill="url(#awtLeafMid)" />
        ))}
        {MID_FOLIAGE.slice(7).map((m, i) => (
          <path key={`ri-${i}`} d={m.d} fill="url(#awtLeafMid)" />
        ))}
        {SAGE_HIGHLIGHTS.slice(3, 6).map((s, i) => (
          <path key={`sr-${i}`} d={s.d} fill="url(#awtLeafSage)" opacity="0.84" />
        ))}
        {SAGE_HIGHLIGHTS.slice(7).map((s, i) => (
          <path key={`sri-${i}`} d={s.d} fill="url(#awtLeafSage)" opacity="0.78" />
        ))}
      </g>

      {/* TIER 4: Subtle golden & misty-lavender sunlit crown rims */}
      <g pointerEvents="none">
        {RIM_GLOW_CLUSTERS.map((r, i) => (
          <path key={i} d={r.d} fill={r.fill} />
        ))}
      </g>

      {/* Subtle magical floating lights nestled naturally among branches & leaves */}
      <g>
        {MAGIC_LIGHTS.map((l, i) => (
          <g key={i}>
            <circle
              className="awt-light-halo"
              cx={l.x}
              cy={l.y}
              r={l.r * 5.2}
              fill={l.hue === 'lav' ? 'url(#awtOrbLav)' : 'url(#awtOrbGold)'}
              opacity="0.58"
            />
            <circle
              className="awt-light"
              cx={l.x}
              cy={l.y}
              r={l.r}
              fill={l.hue === 'lav' ? '#ece2ff' : l.hue === 'cream' ? '#ffffff' : '#fff3c4'}
              opacity="0.85"
            />
          </g>
        ))}
      </g>
    </g>
  );
}
