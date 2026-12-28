import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';

/**
 * Layered illustrated fairytale forest backdrop for Scene 1.
 * Includes receding silhouette trees, moonbeams, colossal ancient flanking trees,
 * twisted canopy branches, swaying vines, glowing mushrooms, ferns, flowers, and mist.
 */
export default function EntranceBackground({ doorsOpen = false }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Gently sway hanging vines
      gsap.to('.entrance-vine', {
        rotation: (i) => (i % 2 === 0 ? 3.2 : -3.2),
        transformOrigin: '50% 0%',
        duration: (i) => 3.8 + (i % 3) * 0.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });

      // Soft pulsing on hanging firefly lanterns and glowing mushrooms
      gsap.to('.entrance-mushroom-glow', {
        opacity: 0.9,
        scale: 1.08,
        transformOrigin: '50% 50%',
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.35, from: 'random' },
      });

      gsap.to('.entrance-lantern-glow', {
        opacity: 0.95,
        scale: 1.12,
        transformOrigin: '50% 50%',
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.8,
      });

      // Slow drifting ground mist
      gsap.to('.entrance-mist--back', {
        xPercent: 4,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.entrance-mist--front', {
        xPercent: -5,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`entrance-bg ${doorsOpen ? 'entrance-bg--illuminated' : ''}`}
      aria-hidden="true"
    >
      {/* Distant twilight forest & dappled moonlight SVG */}
      <svg
        className="entrance-bg__svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
      >
        <defs>
          {/* Rich twilight forest sky gradient */}
          <radialGradient id="skyTwilight" cx="50%" cy="22%" r="72%">
            <stop offset="0%" stopColor="#3b5652" />
            <stop offset="30%" stopColor="#264038" />
            <stop offset="68%" stopColor="#162a23" />
            <stop offset="100%" stopColor="#0b1713" />
          </radialGradient>

          {/* Subtle lavender canopy mist */}
          <radialGradient id="lavenderCanopyGlow" cx="50%" cy="18%" r="48%">
            <stop offset="0%" stopColor="rgba(185, 166, 211, 0.24)" />
            <stop offset="55%" stopColor="rgba(120, 145, 123, 0.08)" />
            <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
          </radialGradient>

          {/* Golden moonlight shafts */}
          <linearGradient id="moonRayLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(242, 232, 213, 0.16)" />
            <stop offset="45%" stopColor="rgba(232, 199, 125, 0.06)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </linearGradient>

          <linearGradient id="moonRayRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(185, 166, 211, 0.16)" />
            <stop offset="50%" stopColor="rgba(242, 232, 213, 0.05)" />
            <stop offset="100%" stopColor="rgba(242, 232, 213, 0)" />
          </linearGradient>

          {/* Bark & ancient tree gradients */}
          <linearGradient id="barkLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#121c17" />
            <stop offset="52%" stopColor="#2a221c" />
            <stop offset="82%" stopColor="#3e3227" />
            <stop offset="100%" stopColor="#232d25" />
          </linearGradient>

          <linearGradient id="barkRight" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#121c17" />
            <stop offset="52%" stopColor="#2a221c" />
            <stop offset="82%" stopColor="#3e3227" />
            <stop offset="100%" stopColor="#232d25" />
          </linearGradient>

          <linearGradient id="groundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1f352c" />
            <stop offset="40%" stopColor="#152620" />
            <stop offset="100%" stopColor="#0a1410" />
          </linearGradient>

          <radialGradient id="mushroomGlowWarm" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(232, 199, 125, 0.65)" />
            <stop offset="45%" stopColor="rgba(232, 199, 125, 0.18)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>

          <radialGradient id="mushroomGlowLav" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(185, 166, 211, 0.62)" />
            <stop offset="45%" stopColor="rgba(185, 166, 211, 0.16)" />
            <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
          </radialGradient>

          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(248, 228, 168, 0.85)" />
            <stop offset="35%" stopColor="rgba(232, 199, 125, 0.28)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>

          <radialGradient id="pathGlow" cx="50%" cy="15%" r="65%">
            <stop offset="0%" stopColor="rgba(232, 199, 125, 0.2)" />
            <stop offset="60%" stopColor="rgba(120, 145, 123, 0.08)" />
            <stop offset="100%" stopColor="rgba(16, 28, 23, 0)" />
          </radialGradient>

          <filter id="softBlurBg" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        {/* Base sky */}
        <rect width="1440" height="900" fill="url(#skyTwilight)" />
        <ellipse cx="720" cy="180" rx="680" ry="340" fill="url(#lavenderCanopyGlow)" />

        {/* Subtle twinkling stars glimpsed through canopy gaps */}
        <g opacity="0.55">
          <circle cx="520" cy="78" r="1.4" fill="#f2e8d5" />
          <circle cx="615" cy="52" r="1.8" fill="#e8c77d" />
          <circle cx="712" cy="40" r="1.5" fill="#f2e8d5" />
          <circle cx="798" cy="64" r="1.9" fill="#b9a6d3" />
          <circle cx="888" cy="86" r="1.3" fill="#f2e8d5" />
          <circle cx="656" cy="108" r="1.2" fill="#f2e8d5" />
          <circle cx="764" cy="112" r="1.4" fill="#e8c77d" />
          <circle cx="430" cy="128" r="1.2" fill="#b9a6d3" />
          <circle cx="998" cy="118" r="1.3" fill="#e8c77d" />
        </g>

        {/* Distant haze trees (Layer 1 — farthest) */}
        <g fill="#1c322b" opacity="0.72">
          <path d="M120 0 L158 0 L176 740 L98 740 Z" />
          <path d="M265 0 L292 0 L306 720 L248 720 Z" />
          <path d="M405 0 L432 0 L446 700 L392 700 Z" />
          <path d="M510 0 L526 0 L535 690 L498 690 Z" />
          <path d="M912 0 L932 0 L942 690 L898 690 Z" />
          <path d="M998 0 L1032 0 L1046 710 L982 710 Z" />
          <path d="M1142 0 L1176 0 L1196 730 L1120 730 Z" />
          <path d="M1282 0 L1322 0 L1342 740 L1256 740 Z" />
        </g>

        {/* Soft atmospheric fog band behind midground */}
        <ellipse cx="720" cy="590" rx="760" ry="200" fill="#2d493e" opacity="0.34" filter="url(#softBlurBg)" />

        {/* Midground silhouettes (Layer 2) */}
        <g fill="#14251f" opacity="0.88">
          <path d="M180 0 C190 190, 178 400, 165 760 L256 760 C235 450, 224 220, 232 0 Z" />
          <path d="M332 0 C340 240, 326 460, 310 740 L376 740 C362 490, 355 240, 368 0 Z" />
          <path d="M1072 0 C1084 230, 1076 470, 1058 740 L1128 740 C1110 470, 1102 220, 1110 0 Z" />
          <path d="M1200 0 C1212 220, 1200 460, 1180 760 L1272 760 C1256 460, 1244 210, 1255 0 Z" />
        </g>

        {/* Soft slanted moonlight shafts */}
        <polygon points="480,0 620,0 820,760 540,760" fill="url(#moonRayLeft)" />
        <polygon points="880,0 990,0 780,760 590,760" fill="url(#moonRayRight)" />

        {/* Distant mossy hill & forest floor */}
        <path
          d="M0 640 C260 612, 480 650, 720 638 C960 626, 1180 606, 1440 636 L1440 900 L0 900 Z"
          fill="#1b3028"
        />
        <path
          d="M0 706 C300 684, 520 712, 720 700 C920 688, 1160 680, 1440 708 L1440 900 L0 900 Z"
          fill="url(#groundGradient)"
        />

        {/* Winding mossy cobblestone path leading up to the doors */}
        <path
          d="M590 702 C568 765, 515 835, 455 900 L985 900 C925 835, 872 765, 850 702 Z"
          fill="#22352c"
          opacity="0.92"
        />
        <path
          d="M590 702 C568 765, 515 835, 455 900 L985 900 C925 835, 872 765, 850 702 Z"
          fill="url(#pathGlow)"
        />
        {/* Illustrated stepping stones */}
        <g opacity="0.72">
          <ellipse cx="720" cy="730" rx="115" ry="18" fill="#3a4c43" stroke="#182720" strokeWidth="2" />
          <ellipse cx="678" cy="768" rx="64" ry="14" fill="#34463d" stroke="#182720" strokeWidth="2" />
          <ellipse cx="786" cy="772" rx="56" ry="13" fill="#3c4f45" stroke="#182720" strokeWidth="2" />
          <ellipse cx="634" cy="818" rx="68" ry="16" fill="#2f4038" stroke="#14221c" strokeWidth="2" />
          <ellipse cx="764" cy="822" rx="82" ry="17" fill="#36483e" stroke="#14221c" strokeWidth="2" />
          <ellipse cx="702" cy="872" rx="108" ry="20" fill="#2c3d35" stroke="#121e19" strokeWidth="2" />
        </g>

        {/* Left colossal ancient gnarled tree framing the entrance */}
        <g>
          <path
            d="M-30 0 L240 0 C228 140, 224 275, 250 420 C276 565, 315 645, 430 715 C360 726, 310 738, 255 765 C215 735, 190 718, 130 760 C82 785, 30 778, -30 810 Z"
            fill="url(#barkLeft)"
          />
          {/* Gnarled roots creeping onto path */}
          <path
            d="M210 645 C270 670, 350 706, 452 722 C398 730, 340 724, 270 712 C230 706, 200 680, 178 655 Z"
            fill="#322820"
          />
          <path
            d="M150 675 C210 716, 275 765, 348 800 C282 795, 224 772, 165 745 C120 724, 96 704, 80 686 Z"
            fill="#281f18"
          />
          {/* Painted bark texture striations */}
          <g fill="none" stroke="#14100d" strokeWidth="2.4" opacity="0.55" strokeLinecap="round">
            <path d="M55 40 C68 180, 48 340, 74 520" />
            <path d="M115 20 C128 210, 108 380, 148 590" />
            <path d="M174 0 C182 170, 172 340, 212 525" />
            <path d="M214 260 C235 390, 260 510, 308 625" />
          </g>
          {/* Sage moss patches clinging to the bark */}
          <path
            d="M180 560 C205 552, 232 570, 245 604 C222 612, 198 608, 176 592 Z"
            fill="#56735d"
            opacity="0.72"
          />
          <path
            d="M250 652 C282 644, 318 658, 344 684 C312 690, 278 686, 248 672 Z"
            fill="#6c8971"
            opacity="0.62"
          />
          {/* Overarching left canopy bough */}
          <path
            d="M150 40 C265 110, 415 162, 595 142 C480 176, 355 190, 215 152 Z"
            fill="#261f19"
          />
          <path
            d="M190 190 C310 232, 415 258, 520 238 C425 268, 325 270, 215 232 Z"
            fill="#231c16"
          />
        </g>

        {/* Right colossal ancient gnarled tree framing the entrance */}
        <g>
          <path
            d="M1470 0 L1200 0 C1212 140, 1216 275, 1190 420 C1164 565, 1125 645, 1010 715 C1080 726, 1130 738, 1185 765 C1225 735, 1250 718, 1310 760 C1358 785, 1410 778, 1470 810 Z"
            fill="url(#barkRight)"
          />
          {/* Gnarled roots */}
          <path
            d="M1230 645 C1170 670, 1090 706, 988 722 C1042 730, 1100 724, 1170 712 C1210 706, 1240 680, 1262 655 Z"
            fill="#322820"
          />
          <path
            d="M1290 675 C1230 716, 1165 765, 1092 800 C1158 795, 1216 772, 1275 745 C1320 724, 1344 704, 1360 686 Z"
            fill="#281f18"
          />
          {/* Bark striations */}
          <g fill="none" stroke="#14100d" strokeWidth="2.4" opacity="0.55" strokeLinecap="round">
            <path d="M1385 40 C1372 180, 1392 340, 1366 520" />
            <path d="M1325 20 C1312 210, 1332 380, 1292 590" />
            <path d="M1266 0 C1258 170, 1268 340, 1228 525" />
            <path d="M1226 260 C1205 390, 1180 510, 1132 625" />
          </g>
          {/* Moss patches */}
          <path
            d="M1260 560 C1235 552, 1208 570, 1195 604 C1218 612, 1242 608, 1264 592 Z"
            fill="#56735d"
            opacity="0.72"
          />
          <path
            d="M1190 652 C1158 644, 1122 658, 1096 684 C1128 690, 1162 686, 1192 672 Z"
            fill="#6c8971"
            opacity="0.62"
          />
          {/* Overarching right canopy bough */}
          <path
            d="M1290 40 C1175 110, 1025 162, 845 142 C960 176, 1085 190, 1225 152 Z"
            fill="#261f19"
          />
          <path
            d="M1250 190 C1130 232, 1025 258, 920 238 C1015 268, 1115 270, 1225 232 Z"
            fill="#231c16"
          />
        </g>

        {/* Lush overarching foliage canopy silhouette */}
        <g>
          <path
            d="M-40 0 L1480 0 L1480 185 C1390 215, 1300 180, 1210 210 C1110 245, 1010 155, 910 178 C830 196, 775 118, 720 132 C665 118, 610 196, 530 178 C430 155, 330 245, 230 210 C140 180, 50 215, -40 185 Z"
            fill="#142720"
          />
          <path
            d="M-40 0 L1480 0 L1480 128 C1360 164, 1245 120, 1130 148 C1020 174, 920 105, 815 118 C755 125, 720 92, 675 110 C595 140, 470 112, 360 152 C240 188, 110 122, -40 138 Z"
            fill="#1d352c"
          />
          {/* Subtle moonlit sage leaf highlights along canopy arch */}
          <path
            d="M420 138 Q460 165 505 145 M935 145 Q980 165 1020 138 M595 122 Q640 148 685 118 M755 118 Q800 148 845 122"
            fill="none"
            stroke="#5a7761"
            strokeWidth="3"
            opacity="0.4"
            strokeLinecap="round"
          />
        </g>

        {/* Swaying hanging vines with delicate leaves */}
        <g>
          <g className="entrance-vine">
            <path d="M292 140 C282 220, 304 300, 290 385" fill="none" stroke="#425d49" strokeWidth="2.5" />
            <ellipse cx="285" cy="212" rx="9" ry="4.5" fill="#638068" transform="rotate(-24 285 212)" />
            <ellipse cx="298" cy="264" rx="10" ry="5" fill="#516c56" transform="rotate(28 298 264)" />
            <ellipse cx="288" cy="322" rx="8.5" ry="4" fill="#78917b" transform="rotate(-20 288 322)" />
            <circle cx="290" cy="384" r="4" fill="#d99c9a" opacity="0.85" />
          </g>
          <g className="entrance-vine">
            <path d="M405 164 C418 228, 396 290, 412 355" fill="none" stroke="#3c5643" strokeWidth="2.2" />
            <ellipse cx="412" cy="222" rx="8" ry="4" fill="#78917b" transform="rotate(22 412 222)" />
            <ellipse cx="400" cy="278" rx="9" ry="4.5" fill="#55725b" transform="rotate(-25 400 278)" />
            <circle cx="412" cy="355" r="3.6" fill="#b9a6d3" opacity="0.85" />
          </g>
          <g className="entrance-vine">
            <path d="M1035 164 C1022 232, 1044 294, 1028 360" fill="none" stroke="#3c5643" strokeWidth="2.2" />
            <ellipse cx="1028" cy="226" rx="8.5" ry="4" fill="#78917b" transform="rotate(-22 1028 226)" />
            <ellipse cx="1038" cy="284" rx="9" ry="4.5" fill="#55725b" transform="rotate(26 1038 284)" />
            <circle cx="1028" cy="360" r="3.6" fill="#f2e8d5" opacity="0.8" />
          </g>
          <g className="entrance-vine">
            <path d="M1148 140 C1158 220, 1136 300, 1150 388" fill="none" stroke="#425d49" strokeWidth="2.5" />
            <ellipse cx="1156" cy="212" rx="9" ry="4.5" fill="#638068" transform="rotate(24 1156 212)" />
            <ellipse cx="1142" cy="268" rx="10" ry="5" fill="#516c56" transform="rotate(-28 1142 268)" />
            <ellipse cx="1152" cy="326" rx="8.5" ry="4" fill="#78917b" transform="rotate(20 1152 326)" />
            <circle cx="1150" cy="388" r="4" fill="#d99c9a" opacity="0.85" />
          </g>
        </g>

        {/* Hanging glowing glass firefly lanterns flanking the clearing */}
        <g>
          {/* Left lantern */}
          <path d="M446 215 L446 312" stroke="#3a2f24" strokeWidth="2" />
          <circle className="entrance-lantern-glow" cx="446" cy="336" r="52" fill="url(#lanternGlow)" opacity="0.72" />
          <path d="M437 318 Q446 310 455 318 L453 324 L439 324 Z" fill="#5c472f" />
          <ellipse cx="446" cy="337" rx="12" ry="15" fill="#f8e4a8" opacity="0.88" stroke="#8a6c3c" strokeWidth="1.8" />
          <ellipse cx="446" cy="337" rx="6" ry="8" fill="#fffaf0" opacity="0.95" />
          <path d="M438 351 L454 351 L449 357 L443 357 Z" fill="#5c472f" />

          {/* Right lantern */}
          <path d="M994 215 L994 312" stroke="#3a2f24" strokeWidth="2" />
          <circle className="entrance-lantern-glow" cx="994" cy="336" r="52" fill="url(#lanternGlow)" opacity="0.72" />
          <path d="M985 318 Q994 310 1003 318 L1001 324 L987 324 Z" fill="#5c472f" />
          <ellipse cx="994" cy="337" rx="12" ry="15" fill="#f8e4a8" opacity="0.88" stroke="#8a6c3c" strokeWidth="1.8" />
          <ellipse cx="994" cy="337" rx="6" ry="8" fill="#fffaf0" opacity="0.95" />
          <path d="M986 351 L1002 351 L997 357 L991 357 Z" fill="#5c472f" />
        </g>

        {/* Left glowing mushroom cluster */}
        <g>
          <circle className="entrance-mushroom-glow" cx="385" cy="706" r="46" fill="url(#mushroomGlowWarm)" opacity="0.6" />
          <path d="M372 722 Q371 704 374 696" stroke="#d8cdb8" strokeWidth="5" strokeLinecap="round" />
          <path d="M354 699 C356 680, 392 680, 394 699 Z" fill="#e8c77d" />
          <path d="M354 699 Q374 705 394 699" fill="none" stroke="#fff3c9" strokeWidth="2" />
          <circle cx="366" cy="690" r="2.2" fill="#fffaf0" opacity="0.8" />
          <circle cx="380" cy="688" r="1.8" fill="#fffaf0" opacity="0.75" />

          <path d="M398 725 Q397 713 400 706" stroke="#d8cdb8" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M386 708 C388 695, 412 695, 414 708 Z" fill="#b9a6d3" />
          <path d="M386 708 Q400 712 414 708" fill="none" stroke="#efe8fa" strokeWidth="1.5" />
        </g>

        {/* Right glowing mushroom cluster */}
        <g>
          <circle className="entrance-mushroom-glow" cx="1072" cy="712" r="48" fill="url(#mushroomGlowLav)" opacity="0.6" />
          <path d="M1066 728 Q1068 710 1065 702" stroke="#d8cdb8" strokeWidth="5" strokeLinecap="round" />
          <path d="M1046 705 C1048 686, 1084 686, 1086 705 Z" fill="#b9a6d3" />
          <path d="M1046 705 Q1066 711 1086 705" fill="none" stroke="#f0e8ff" strokeWidth="2" />
          <circle cx="1060" cy="695" r="2" fill="#fffaf0" opacity="0.85" />
          <circle cx="1074" cy="697" r="1.6" fill="#fffaf0" opacity="0.7" />

          <path d="M1094 730 Q1095 720 1093 714" stroke="#d8cdb8" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M1082 716 C1084 704, 1106 704, 1108 716 Z" fill="#e8c77d" />
        </g>

        {/* Foreground fern fronds & tiny woodland blossoms */}
        <g>
          {/* Left ferns */}
          <path d="M130 890 C165 815, 225 760, 290 738 C242 782, 200 835, 180 895 Z" fill="#213b31" />
          <path d="M40 895 C95 805, 155 752, 232 720 C174 776, 132 825, 96 895 Z" fill="#182c25" />
          <path d="M228 898 C256 838, 304 795, 360 778 C318 815, 286 854, 266 898 Z" fill="#29483b" />
          {/* Right ferns */}
          <path d="M1310 890 C1275 815, 1215 760, 1150 738 C1198 782, 1240 835, 1260 895 Z" fill="#213b31" />
          <path d="M1400 895 C1345 805, 1285 752, 1208 720 C1266 776, 1308 825, 1344 895 Z" fill="#182c25" />
          <path d="M1212 898 C1184 838, 1136 795, 1080 778 C1122 815, 1154 854, 1174 898 Z" fill="#29483b" />
          {/* Delicate wildflowers */}
          <g opacity="0.88">
            <circle cx="322" cy="762" r="4" fill="#d99c9a" />
            <circle cx="332" cy="770" r="3" fill="#f2e8d5" />
            <circle cx="428" cy="738" r="3.4" fill="#b9a6d3" />
            <circle cx="418" cy="746" r="2.8" fill="#f2e8d5" />
            <circle cx="1014" cy="744" r="3.5" fill="#d99c9a" />
            <circle cx="1028" cy="736" r="3" fill="#f2e8d5" />
            <circle cx="1116" cy="768" r="3.8" fill="#b9a6d3" />
            <circle cx="1128" cy="760" r="2.8" fill="#e8c77d" />
          </g>
        </g>
      </svg>

      {/* Atmospheric drifting mist ribbons */}
      <div className="entrance-mist entrance-mist--back" />
      <div className="entrance-mist entrance-mist--front" />
      {/* Subtle forest vignette for painterly focus on the grand doors */}
      <div className="entrance-vignette" />
    </div>
  );
}
