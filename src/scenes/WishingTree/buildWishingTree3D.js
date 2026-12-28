import * as THREE from 'three';

/* --------------------------------------------------------------------------
 * Seeded PRNG so the ancient wishing tree keeps its exact sculptural
 * silhouette, roots, branches, moss, and clearing layout on every load.
 * -------------------------------------------------------------------------- */
function createRng(seed = 202704) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

function hashNoise(a, b, c) {
  return (
    Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 0.5 +
    Math.sin(a * 3.17 - b * 5.23 + c * 2.91) * 0.35 +
    Math.cos(a * 7.41 + b * 2.71 - c * 4.37) * 0.15
  );
}

/* --------------------------------------------------------------------------
 * Procedural Canvas Textures (bark diffuse/bump/roughness, mossy floor,
 * soft radial glow sprites, sky dome gradient) — zero external loads!
 * -------------------------------------------------------------------------- */
function createBarkTextures(rng) {
  const w = 512;
  const h = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d');

  // Rich warm ancient umber base
  cCtx.fillStyle = '#3f3024';
  cCtx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#7c7c7c';
  bCtx.fillRect(0, 0, w, h);

  // Longitudinal carved bark fissures & ridges
  for (let i = 0; i < 180; i += 1) {
    const x = rng() * w;
    const width = 2 + rng() * 10;
    const sway = (rng() - 0.5) * 34;
    const dark = rng() < 0.48;

    cCtx.strokeStyle = dark
      ? `rgba(26, 18, 13, ${0.32 + rng() * 0.36})`
      : `rgba(116, 89, 62, ${0.22 + rng() * 0.28})`;
    cCtx.lineWidth = width;
    cCtx.lineCap = 'round';
    cCtx.beginPath();
    cCtx.moveTo(x, -10);
    cCtx.bezierCurveTo(x + sway, h * 0.33, x - sway * 0.6, h * 0.66, x + sway * 0.35, h + 10);
    cCtx.stroke();

    bCtx.strokeStyle = dark
      ? `rgba(24, 24, 24, ${0.42 + rng() * 0.35})`
      : `rgba(232, 232, 232, ${0.32 + rng() * 0.35})`;
    bCtx.lineWidth = width * 0.85;
    bCtx.beginPath();
    bCtx.moveTo(x, -10);
    bCtx.bezierCurveTo(x + sway, h * 0.33, x - sway * 0.6, h * 0.66, x + sway * 0.35, h + 10);
    bCtx.stroke();
  }

  // Organic bark knots
  for (let i = 0; i < 14; i += 1) {
    const kx = rng() * w;
    const ky = rng() * h;
    const rx = 8 + rng() * 16;
    const ry = 16 + rng() * 26;
    const grad = cCtx.createRadialGradient(kx, ky, 2, kx, ky, ry);
    grad.addColorStop(0, 'rgba(24, 16, 11, 0.72)');
    grad.addColorStop(0.55, 'rgba(92, 68, 46, 0.35)');
    grad.addColorStop(1, 'rgba(63, 48, 36, 0)');
    cCtx.fillStyle = grad;
    cCtx.beginPath();
    cCtx.ellipse(kx, ky, rx, ry, 0, 0, Math.PI * 2);
    cCtx.fill();

    const bGrad = bCtx.createRadialGradient(kx, ky, 2, kx, ky, ry);
    bGrad.addColorStop(0, 'rgba(18, 18, 18, 0.8)');
    bGrad.addColorStop(0.65, 'rgba(220, 220, 220, 0.45)');
    bGrad.addColorStop(1, 'rgba(128, 128, 128, 0)');
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.ellipse(kx, ky, rx, ry, 0, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Soft olive-sage moss streaks clinging in crevices
  for (let i = 0; i < 42; i += 1) {
    const mx = rng() * w;
    const my = rng() * h;
    const mr = 14 + rng() * 34;
    const mGrad = cCtx.createRadialGradient(mx, my, 2, mx, my, mr);
    mGrad.addColorStop(0, `rgba(74, 108, 66, ${0.28 + rng() * 0.28})`);
    mGrad.addColorStop(1, 'rgba(74, 108, 66, 0)');
    cCtx.fillStyle = mGrad;
    cCtx.beginPath();
    cCtx.ellipse(mx, my, mr * 0.65, mr, rng() * Math.PI, 0, Math.PI * 2);
    cCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 3);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 3);

  return { map, bumpMap };
}

function createGroundTexture(rng) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#183028';
  ctx.fillRect(0, 0, size, size);

  // Layered painterly moss, teal fern shadow & soft soil patches
  for (let i = 0; i < 420; i += 1) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 10 + rng() * 38;
    const pick = rng();
    const color =
      pick < 0.36
        ? 'rgba(42, 74, 58, 0.28)'
        : pick < 0.66
          ? 'rgba(66, 98, 68, 0.2)'
          : pick < 0.85
            ? 'rgba(18, 38, 38, 0.34)'
            : 'rgba(84, 66, 48, 0.16)';
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tiny earthy clearing ring & winding footpath approaching from bottom center
  const cx = size * 0.5;
  const cy = size * 0.5;
  const clearGrad = ctx.createRadialGradient(cx, cy + 16, 10, cx, cy + 16, 118);
  clearGrad.addColorStop(0, 'rgba(88, 68, 50, 0.5)');
  clearGrad.addColorStop(0.55, 'rgba(62, 54, 42, 0.28)');
  clearGrad.addColorStop(1, 'rgba(24, 48, 40, 0)');
  ctx.fillStyle = clearGrad;
  ctx.beginPath();
  ctx.arc(cx, cy + 16, 118, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlowSpriteTexture(inner = '#fff9df', mid = 'rgba(240, 200, 112, 0.55)', outer = 'rgba(232, 199, 125, 0)') {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.32, mid);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMistTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 8, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(132, 182, 186, 0.26)');
  g.addColorStop(0.5, 'rgba(84, 134, 148, 0.12)');
  g.addColorStop(1, 'rgba(40, 74, 88, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSkyDomeMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#04091b');
  g.addColorStop(0.24, '#081432');
  g.addColorStop(0.45, '#102446');
  g.addColorStop(0.6, '#14333d');
  g.addColorStop(0.75, '#0e2426');
  g.addColorStop(1.0, '#081416');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({
    map: tex,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
}

/* --------------------------------------------------------------------------
 * Organic Tapered & Bark-Displaced Sculptural Tube Geometry
 * Builds thick roots, twisting trunk strands, sweeping primary branches,
 * sub-branches, and delicate crooked twigs with real tapered 3D volume.
 * -------------------------------------------------------------------------- */
function createOrganicBranchGeometry(curve, options = {}) {
  const {
    tubularSegments = 28,
    radialSegments = 10,
    radiusStart = 0.5,
    radiusEnd = 0.08,
    radiusPower = 1.0,
    bumpAmp = 0.14,
    bumpFreq = 4.2,
    twist = 0.0,
    flareBase = 0.0,
    seedOffset = 0,
  } = options;

  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions = [];
  const uvs = [];
  const indices = [];

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i += 1) {
    const t = i / tubularSegments;
    curve.getPointAt(t, P);
    N.copy(frames.normals[i]);
    B.copy(frames.binormals[i]);

    const baseR =
      radiusEnd +
      (radiusStart - radiusEnd) * Math.pow(Math.max(0, 1 - t), radiusPower) +
      (flareBase > 0 ? flareBase * Math.pow(Math.max(0, 1 - t * 4.2), 2.2) : 0);

    for (let j = 0; j <= radialSegments; j += 1) {
      const u = j / radialSegments;
      const theta = u * Math.PI * 2 + t * twist;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Subtle bark flutes & knots for genuine sculptural relief
      const ridge =
        Math.sin(theta * 5 + t * 6.5 + seedOffset) * 0.55 +
        hashNoise(cosT * bumpFreq + seedOffset, t * bumpFreq * 1.4, sinT * bumpFreq) * 0.45;
      const r = Math.max(0.018, baseR * (1 + ridge * bumpAmp));

      v.copy(P)
        .addScaledVector(N, cosT * r)
        .addScaledVector(B, sinT * r);

      positions.push(v.x, v.y, v.z);
      uvs.push(u, t * 2.4);
    }
  }

  const rowStride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i += 1) {
    for (let j = 0; j < radialSegments; j += 1) {
      const a = i * rowStride + j;
      const b = (i + 1) * rowStride + j;
      const c = (i + 1) * rowStride + (j + 1);
      const d = i * rowStride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/* --------------------------------------------------------------------------
 * Sculpted Deformed Volumetric Leaf Cluster Geometry (not a smooth sphere!)
 * -------------------------------------------------------------------------- */
function createOrganicBlobGeometry(radius = 1, detail = 1, lumpiness = 0.24, seed = 0) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position;
  const tmp = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 1) {
    tmp.fromBufferAttribute(pos, i);
    const n = hashNoise(tmp.x * 1.8 + seed, tmp.y * 1.8 - seed, tmp.z * 1.8);
    tmp.multiplyScalar(1 + n * lumpiness);
    // Slightly flatten bottoms like naturalstorybook foliage clouds
    if (tmp.y < 0) tmp.y *= 0.78;
    pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
  }
  geo.computeVertexNormals();
  return geo;
}

/* --------------------------------------------------------------------------
 * Terrain height helper so roots, rocks, mushrooms, flowers & trees rest
 * cleanly on the rolling forest clearing floor.
 * -------------------------------------------------------------------------- */
export function getGroundHeight(x, z) {
  const dist = Math.hypot(x, z);
  const mound = Math.exp(-(dist * dist) / 22) * 0.42;
  const ripple = Math.sin(x * 0.22) * Math.cos(z * 0.2) * 0.18;
  const outerLift = Math.max(0, (dist - 9) * 0.065);
  return mound + ripple + outerLift;
}

/* --------------------------------------------------------------------------
 * Main 3D Scene Builder
 * -------------------------------------------------------------------------- */
export function buildWishingTreeScene() {
  const rng = createRng(202704);
  const disposables = [];
  const track = (obj) => {
    disposables.push(obj);
    return obj;
  };

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#0c212c', 0.023);

  // Perspective camera framed so the towering ancient tree dominates majestically
  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.2, 120);
  camera.position.set(0, 4.9, 17.6);
  camera.lookAt(0, 4.85, 0);

  // Shared textures & PBR materials
  const barkTex = createBarkTextures(rng);
  const groundTex = createGroundTexture(rng);
  const warmGlowTex = createGlowSpriteTexture(
    'rgba(255, 250, 224, 1)',
    'rgba(244, 200, 108, 0.58)',
    'rgba(232, 199, 125, 0)',
  );
  const moonGlowTex = createGlowSpriteTexture(
    'rgba(255, 254, 244, 0.95)',
    'rgba(186, 208, 246, 0.42)',
    'rgba(140, 170, 228, 0)',
  );
  const fireflyTex = createGlowSpriteTexture(
    'rgba(255, 253, 224, 1)',
    'rgba(248, 212, 120, 0.65)',
    'rgba(232, 199, 125, 0)',
  );
  const mistTex = createMistTexture();
  track(barkTex.map);
  track(barkTex.bumpMap);
  track(groundTex);
  track(warmGlowTex);
  track(moonGlowTex);
  track(fireflyTex);
  track(mistTex);

  const barkMat = track(
    new THREE.MeshStandardMaterial({
      map: barkTex.map,
      bumpMap: barkTex.bumpMap,
      bumpScale: 0.22,
      color: '#9b836b',
      roughness: 0.9,
      metalness: 0.04,
      emissive: '#1e160d',
      emissiveIntensity: 0.25,
    }),
  );

  const heartwoodMat = track(
    new THREE.MeshStandardMaterial({
      color: '#d4a656',
      emissive: '#f5c768',
      emissiveIntensity: 0.55,
      roughness: 0.55,
      metalness: 0.1,
    }),
  );

  const mossMat = track(
    new THREE.MeshStandardMaterial({
      color: '#3f6845',
      roughness: 0.94,
      metalness: 0.02,
      emissive: '#142a1b',
      emissiveIntensity: 0.25,
    }),
  );

  const rockMat = track(
    new THREE.MeshStandardMaterial({
      color: '#384c4a',
      roughness: 0.92,
      metalness: 0.05,
    }),
  );

  const distantBarkMat = track(
    new THREE.MeshStandardMaterial({
      color: '#182b2e',
      roughness: 0.96,
      metalness: 0.02,
    }),
  );

  // ---------------- Sky Dome, Stars & Luminous Moon ----------------
  const skyGeo = track(new THREE.SphereGeometry(72, 24, 18));
  const skyMat = track(createSkyDomeMaterial());
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  // Twinkling 3D starfield
  const starCount = 320;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const cWarm = new THREE.Color('#fff4d6');
  const cCool = new THREE.Color('#dce8ff');
  const cLav = new THREE.Color('#e8dcf8');
  for (let i = 0; i < starCount; i += 1) {
    const theta = rng() * Math.PI * 2;
    const phi = rng() * Math.PI * 0.44 + 0.06;
    const radius = 56 + rng() * 8;
    starPositions[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
    starPositions[i * 3 + 1] = Math.cos(phi) * radius + 2;
    starPositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius - 6;
    const pick = rng();
    const col = pick < 0.5 ? cWarm : pick < 0.8 ? cCool : cLav;
    starColors[i * 3] = col.r;
    starColors[i * 3 + 1] = col.g;
    starColors[i * 3 + 2] = col.b;
  }
  const starGeo = track(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const starMat = track(
    new THREE.PointsMaterial({
      size: 0.55,
      map: fireflyTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Luminous upper-right moon + atmospheric glow halo
  const moonPos = new THREE.Vector3(16.5, 16.2, -32);
  const moonGeo = track(new THREE.SphereGeometry(2.15, 24, 20));
  const moonMat = track(
    new THREE.MeshBasicMaterial({ color: '#fff8e2', fog: false }),
  );
  const moonMesh = new THREE.Mesh(moonGeo, moonMat);
  moonMesh.position.copy(moonPos);
  scene.add(moonMesh);

  const moonHaloMat = track(
    new THREE.SpriteMaterial({
      map: moonGlowTex,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  const moonHalo = new THREE.Sprite(moonHaloMat);
  moonHalo.position.copy(moonPos);
  moonHalo.scale.set(16, 16, 1);
  scene.add(moonHalo);

  // ---------------- Nighttime Three-Point + Practical Lighting ----------------
  const hemiLight = new THREE.HemisphereLight('#789fd6', '#18362c', 0.82);
  scene.add(hemiLight);

  // Cool silvery moonlight casting real soft shadows across the clearing
  const moonLight = new THREE.DirectionalLight('#b7cff7', 1.45);
  moonLight.position.set(12, 18, 8);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.near = 2;
  moonLight.shadow.camera.far = 48;
  moonLight.shadow.camera.left = -15;
  moonLight.shadow.camera.right = 15;
  moonLight.shadow.camera.top = 15;
  moonLight.shadow.camera.bottom = -8;
  moonLight.shadow.bias = -0.0008;
  scene.add(moonLight);

  // Gentle cool teal rim from back-left to pop the sculptural twisted silhouette
  const rimLight = new THREE.DirectionalLight('#64b5b8', 0.85);
  rimLight.position.set(-14, 11, -12);
  scene.add(rimLight);

  // Warm golden heartlight glowing gently inside the twisted trunk fork & roots
  const coreLight = new THREE.PointLight('#ffd27a', 22, 19, 1.6);
  coreLight.position.set(0, 3.6, 1.9);
  scene.add(coreLight);

  // Secondary warm golden uplift bathing the mossy clearing & front roots
  const rootLight = new THREE.PointLight('#f2bc64', 10, 14, 1.6);
  rootLight.position.set(0, 0.9, 3.8);
  scene.add(rootLight);

  // Warm crown accent shining down through upper branches
  const crownLight = new THREE.PointLight('#ffdda0', 18, 22, 1.5);
  crownLight.position.set(0.4, 8.8, 2.8);
  scene.add(crownLight);

  // ---------------- Rolling Mossy Woodland Floor ----------------
  const groundGeo = track(new THREE.PlaneGeometry(76, 76, 48, 48));
  groundGeo.rotateX(-Math.PI / 2);
  const gPos = groundGeo.attributes.position;
  for (let i = 0; i < gPos.count; i += 1) {
    const x = gPos.getX(i);
    const z = gPos.getZ(i);
    gPos.setY(i, getGroundHeight(x, z));
  }
  groundGeo.computeVertexNormals();

  const groundMat = track(
    new THREE.MeshStandardMaterial({
      map: groundTex,
      roughness: 0.96,
      metalness: 0.02,
    }),
  );
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // ---------------- The Enormous Ancient 3D Wishing Tree ----------------
  const treeGroup = new THREE.Group();
  scene.add(treeGroup);

  // 1. Central heartwood column glowing softly between the intertwined bark strands
  const coreCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.3, 0),
    new THREE.Vector3(-0.18, 1.8, 0.08),
    new THREE.Vector3(0.14, 3.8, -0.05),
    new THREE.Vector3(0, 5.5, 0),
  ]);
  const coreGeo = track(
    createOrganicBranchGeometry(coreCurve, {
      tubularSegments: 18,
      radialSegments: 10,
      radiusStart: 1.05,
      radiusEnd: 0.72,
      bumpAmp: 0.12,
      flareBase: 0.45,
      seedOffset: 2.1,
    }),
  );
  const coreMesh = new THREE.Mesh(coreGeo, heartwoodMat);
  coreMesh.castShadow = true;
  coreMesh.receiveShadow = true;
  treeGroup.add(coreMesh);

  // 2. Five thick intertwined twisting sculptural trunk strands wrapping upward!
  const strandCount = 5;
  for (let s = 0; s < strandCount; s += 1) {
    const baseAngle = (s / strandCount) * Math.PI * 2 + 0.25;
    const pts = [];
    for (let k = 0; k <= 7; k += 1) {
      const t = k / 7;
      const y = -0.35 + t * 5.95;
      const twistAngle = baseAngle + t * 2.15 + Math.sin(t * 3 + s) * 0.2;
      const radialSpread =
        t < 0.25
          ? 1.55 - t * 2.6
          : t < 0.7
            ? 0.9 - (t - 0.25) * 0.2
            : 0.8 + (t - 0.7) * 1.4;
      pts.push(
        new THREE.Vector3(
          Math.cos(twistAngle) * radialSpread,
          y,
          Math.sin(twistAngle) * radialSpread * 0.92,
        ),
      );
    }
    const strandCurve = new THREE.CatmullRomCurve3(pts);
    const strandGeo = track(
      createOrganicBranchGeometry(strandCurve, {
        tubularSegments: 32,
        radialSegments: 12,
        radiusStart: 0.78 + (s % 2) * 0.16,
        radiusEnd: 0.46 + (s % 3) * 0.08,
        radiusPower: 0.85,
        bumpAmp: 0.16,
        twist: 2.2,
        flareBase: 0.52,
        seedOffset: s * 3.7,
      }),
    );
    const strandMesh = new THREE.Mesh(strandGeo, barkMat);
    strandMesh.castShadow = true;
    strandMesh.receiveShadow = true;
    treeGroup.add(strandMesh);
  }

  // 3. Ten massive exposed spreading buttress roots + secondary tendrils
  for (let r = 0; r < 10; r += 1) {
    const angle = (r / 10) * Math.PI * 2 + (rng() - 0.5) * 0.28;
    const len = 3.6 + rng() * 3.2;
    const archH = 0.65 + rng() * 0.68;
    const p0 = new THREE.Vector3(Math.cos(angle) * 1.15, 1.35 + rng() * 0.6, Math.sin(angle) * 1.05);
    const p1 = new THREE.Vector3(
      Math.cos(angle + (rng() - 0.5) * 0.18) * len * 0.42,
      archH + getGroundHeight(Math.cos(angle) * len * 0.42, Math.sin(angle) * len * 0.42),
      Math.sin(angle + (rng() - 0.5) * 0.18) * len * 0.42,
    );
    const p2 = new THREE.Vector3(
      Math.cos(angle + (rng() - 0.5) * 0.3) * len * 0.76,
      0.24 + getGroundHeight(Math.cos(angle) * len * 0.76, Math.sin(angle) * len * 0.76),
      Math.sin(angle + (rng() - 0.5) * 0.3) * len * 0.76,
    );
    const p3 = new THREE.Vector3(
      Math.cos(angle + (rng() - 0.5) * 0.34) * len,
      getGroundHeight(Math.cos(angle) * len, Math.sin(angle) * len) - 0.18,
      Math.sin(angle + (rng() - 0.5) * 0.34) * len,
    );

    const rootCurve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    const rootGeo = track(
      createOrganicBranchGeometry(rootCurve, {
        tubularSegments: 22,
        radialSegments: 9,
        radiusStart: 0.52 + rng() * 0.16,
        radiusEnd: 0.08,
        radiusPower: 1.15,
        bumpAmp: 0.15,
        seedOffset: r * 5.3,
      }),
    );
    const rootMesh = new THREE.Mesh(rootGeo, barkMat);
    rootMesh.castShadow = true;
    rootMesh.receiveShadow = true;
    treeGroup.add(rootMesh);

    // Secondary curling root tendril
    const forkPt = rootCurve.getPoint(0.45 + rng() * 0.15);
    const fAngle = angle + (rng() < 0.5 ? 0.48 : -0.48);
    const fLen = len * 0.46;
    const fx = forkPt.x + Math.cos(fAngle) * fLen;
    const fz = forkPt.z + Math.sin(fAngle) * fLen;
    const tendrilCurve = new THREE.CatmullRomCurve3([
      forkPt,
      new THREE.Vector3((forkPt.x + fx) * 0.5, forkPt.y * 0.65 + 0.18, (forkPt.z + fz) * 0.5),
      new THREE.Vector3(fx, getGroundHeight(fx, fz) - 0.12, fz),
    ]);
    const tendrilGeo = track(
      createOrganicBranchGeometry(tendrilCurve, {
        tubularSegments: 12,
        radialSegments: 7,
        radiusStart: 0.22,
        radiusEnd: 0.04,
        bumpAmp: 0.12,
        seedOffset: r * 8.1,
      }),
    );
    const tendrilMesh = new THREE.Mesh(tendrilGeo, barkMat);
    tendrilMesh.castShadow = true;
    tendrilMesh.receiveShadow = true;
    treeGroup.add(tendrilMesh);
  }

  // 4. Sculpted primary branches sweeping widely across 3D space
  const primaryBranchSpecs = [
    // Far sweeping left lower-mid branch
    [
      new THREE.Vector3(-0.7, 4.9, 0.4),
      new THREE.Vector3(-3.3, 5.2, 1.3),
      new THREE.Vector3(-6.2, 5.85, 2.0),
      new THREE.Vector3(-8.9, 5.15, 2.1),
    ],
    // Dramatic mid-upper left arching branch
    [
      new THREE.Vector3(-0.85, 5.25, 0.1),
      new THREE.Vector3(-3.1, 6.9, 0.8),
      new THREE.Vector3(-5.8, 8.2, 1.0),
      new THREE.Vector3(-8.1, 8.5, 0.6),
    ],
    // High crown left-center branch
    [
      new THREE.Vector3(-0.4, 5.5, -0.2),
      new THREE.Vector3(-1.8, 7.6, 0.3),
      new THREE.Vector3(-3.1, 9.5, 0.8),
      new THREE.Vector3(-4.2, 10.6, 0.5),
    ],
    // Central majestic spire crown branch
    [
      new THREE.Vector3(0.05, 5.5, 0.05),
      new THREE.Vector3(0.25, 7.9, 0.7),
      new THREE.Vector3(-0.2, 9.8, 0.9),
      new THREE.Vector3(0.5, 11.1, 0.2),
    ],
    // High crown right-center branch
    [
      new THREE.Vector3(0.55, 5.45, -0.1),
      new THREE.Vector3(2.1, 7.7, 0.5),
      new THREE.Vector3(3.6, 9.4, 1.0),
      new THREE.Vector3(4.8, 10.5, 0.4),
    ],
    // Dramatic mid-upper right arching branch
    [
      new THREE.Vector3(0.85, 5.25, 0.2),
      new THREE.Vector3(3.3, 6.85, 1.0),
      new THREE.Vector3(6.1, 8.1, 1.25),
      new THREE.Vector3(8.6, 8.3, 0.65),
    ],
    // Far sweeping right lower-mid branch
    [
      new THREE.Vector3(0.75, 4.85, 0.5),
      new THREE.Vector3(3.5, 5.05, 1.45),
      new THREE.Vector3(6.4, 5.75, 2.15),
      new THREE.Vector3(9.0, 5.1, 1.9),
    ],
    // Deep back-left volume branch for genuine 3D canopy depth
    [
      new THREE.Vector3(-0.6, 5.15, -0.7),
      new THREE.Vector3(-2.9, 6.7, -2.5),
      new THREE.Vector3(-5.2, 7.9, -3.9),
      new THREE.Vector3(-6.9, 8.4, -4.6),
    ],
    // Deep back-right volume branch for genuine 3D canopy depth
    [
      new THREE.Vector3(0.65, 5.1, -0.75),
      new THREE.Vector3(3.0, 6.5, -2.6),
      new THREE.Vector3(5.6, 7.8, -4.0),
      new THREE.Vector3(7.3, 8.3, -4.5),
    ],
    // Lower forward-reaching storytelling bough (left-center depth)
    [
      new THREE.Vector3(-0.35, 5.0, 0.8),
      new THREE.Vector3(-1.85, 5.55, 2.25),
      new THREE.Vector3(-3.35, 6.0, 3.1),
      new THREE.Vector3(-4.5, 5.65, 3.4),
    ],
    // Lower forward-reaching storytelling bough (right-center depth)
    [
      new THREE.Vector3(0.4, 5.0, 0.8),
      new THREE.Vector3(1.9, 5.6, 2.3),
      new THREE.Vector3(3.5, 6.1, 3.15),
      new THREE.Vector3(4.65, 5.6, 3.45),
    ],
  ];

  const primaryCurves = [];
  const leafClusterAnchors = [];
  const mossAnchors = [];

  primaryBranchSpecs.forEach((pts, idx) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    primaryCurves.push(curve);

    const isBack = idx === 7 || idx === 8;
    const geo = track(
      createOrganicBranchGeometry(curve, {
        tubularSegments: 26,
        radialSegments: 10,
        radiusStart: isBack ? 0.56 : 0.62,
        radiusEnd: 0.09,
        radiusPower: 1.05,
        bumpAmp: 0.14,
        twist: idx % 2 === 0 ? 1.4 : -1.4,
        seedOffset: idx * 4.3,
      }),
    );
    const mesh = new THREE.Mesh(geo, barkMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    treeGroup.add(mesh);

    // Moss pillow anchors along the tops of thick curving limbs
    mossAnchors.push(curve.getPoint(0.24).add(new THREE.Vector3(0, 0.34, 0)));
    mossAnchors.push(curve.getPoint(0.52).add(new THREE.Vector3(0, 0.24, 0)));

    // Crown foliage tip clusters
    leafClusterAnchors.push({ pos: curve.getPoint(1.0), scale: 1.3 + rng() * 0.45 });
    leafClusterAnchors.push({ pos: curve.getPoint(0.84), scale: 1.08 + rng() * 0.35 });

    // Sprout 2–3 organic secondary sub-branches & twigs from each primary limb
    const subCount = idx < 7 ? 3 : 2;
    for (let j = 0; j < subCount; j += 1) {
      const t = 0.34 + j * 0.23 + (rng() - 0.5) * 0.06;
      const start = curve.getPoint(Math.min(0.88, t));
      const tangent = curve.getTangent(Math.min(0.88, t));
      const side = j % 2 === 0 ? 1 : -1;
      const dir = new THREE.Vector3(
        tangent.x * 0.72 + side * (0.45 + rng() * 0.45),
        0.5 + rng() * 0.65,
        tangent.z * 0.6 + (rng() - 0.5) * 1.1,
      ).normalize();

      const len = 1.65 + rng() * 1.6;
      const mid = start.clone().addScaledVector(dir, len * 0.52).add(new THREE.Vector3(0, 0.22, 0));
      const end = start.clone().addScaledVector(dir, len);
      const subCurve = new THREE.CatmullRomCurve3([start, mid, end]);
      const subGeo = track(
        createOrganicBranchGeometry(subCurve, {
          tubularSegments: 14,
          radialSegments: 7,
          radiusStart: 0.21,
          radiusEnd: 0.04,
          bumpAmp: 0.1,
          seedOffset: idx * 10 + j * 3.1,
        }),
      );
      const subMesh = new THREE.Mesh(subGeo, barkMat);
      subMesh.castShadow = true;
      treeGroup.add(subMesh);

      leafClusterAnchors.push({ pos: end, scale: 0.92 + rng() * 0.52 });
      leafClusterAnchors.push({ pos: mid.clone().add(new THREE.Vector3(0, 0.25, 0)), scale: 0.72 + rng() * 0.36 });
    }
  });

  // 5. Lush moss cushions nestled along trunk forks, roots & thick upper limbs
  const mossBlobGeo = track(createOrganicBlobGeometry(0.45, 1, 0.28, 3.3));
  [
    new THREE.Vector3(-1.15, 0.85, 0.95),
    new THREE.Vector3(1.18, 1.05, 0.88),
    new THREE.Vector3(-0.35, 3.25, 1.05),
    new THREE.Vector3(0.55, 2.35, 1.1),
    new THREE.Vector3(0.05, 4.45, 0.95),
    ...mossAnchors,
  ].forEach((pos, i) => {
    const m = new THREE.Mesh(mossBlobGeo, mossMat);
    m.position.copy(pos);
    m.scale.set(0.9 + (i % 3) * 0.32, 0.36 + (i % 2) * 0.14, 0.75 + (i % 3) * 0.25);
    m.rotation.set(rng() * 0.3, rng() * Math.PI, (rng() - 0.5) * 0.4);
    treeGroup.add(m);
  });

  // 6. Volumetric Multi-Tone Stylized Canopy (Individual Layered Leaf Clusters!)
  const foliageGroup = new THREE.Group();
  treeGroup.add(foliageGroup);

  const canopyPalette = [
    '#1c4539', // deep enchanted emerald
    '#28584a', // lush forest teal
    '#4f7858', // sage green
    '#c89646', // warm storybook autumn gold
    '#ba747c', // dusty rose blossom
    '#7c6ba6', // twilight lavender
    '#38694e', // rich moss green
  ];
  const canopyMats = canopyPalette.map((hex) =>
    track(
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.82,
        metalness: 0.02,
        emissive: hex,
        emissiveIntensity: hex === '#c89646' ? 0.16 : 0.07,
      }),
    ),
  );
  const leafBlobGeos = [
    track(createOrganicBlobGeometry(1.0, 1, 0.28, 1.2)),
    track(createOrganicBlobGeometry(1.0, 1, 0.34, 4.7)),
    track(createOrganicBlobGeometry(1.0, 1, 0.24, 9.1)),
  ];

  // Add volumetric canopy puff clusters around branch tips (leaving sculpted limbs clearly visible!)
  leafClusterAnchors.forEach((anchor, i) => {
    const puffs = 2 + (i % 2);
    for (let p = 0; p < puffs; p += 1) {
      const geo = leafBlobGeos[(i + p) % leafBlobGeos.length];
      const mat = canopyMats[(i * 3 + p * 2) % canopyMats.length];
      const puff = new THREE.Mesh(geo, mat);
      const offset = new THREE.Vector3(
        (rng() - 0.5) * 1.6,
        0.2 + rng() * 0.9,
        (rng() - 0.5) * 1.4,
      );
      puff.position.copy(anchor.pos).add(offset);
      const s = anchor.scale * (0.72 + rng() * 0.52);
      puff.scale.set(s * (1.05 + rng() * 0.3), s * (0.64 + rng() * 0.25), s * (0.95 + rng() * 0.25));
      puff.rotation.set(rng() * 0.5, rng() * Math.PI * 2, rng() * 0.4);
      puff.castShadow = true;
      puff.receiveShadow = true;
      foliageGroup.add(puff);
    }
  });

  // Extra grand crown ridge clusters so the canopy looks soaring and richly layered
  for (let i = 0; i < 34; i += 1) {
    const ang = rng() * Math.PI * 2;
    const rad = 2.0 + rng() * 7.6;
    const y = 8.4 + Math.max(0, 1 - rad / 9.2) * 3.1 + (rng() - 0.5) * 1.2;
    const geo = leafBlobGeos[i % leafBlobGeos.length];
    const mat = canopyMats[Math.floor(rng() * canopyMats.length)];
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad * 0.62 - 0.5);
    const s = 1.05 + rng() * 0.9;
    mesh.scale.set(s * 1.18, s * 0.68, s * 0.98);
    mesh.rotation.set(rng() * 0.4, rng() * Math.PI, rng() * 0.3);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    foliageGroup.add(mesh);
  }

  // ---------------- Exact 3D Wish Card Branch Anchor Points ----------------
  // Every single wish card hangs directly off a real visible 3D limb!
  const wishAnchorRefs = [
    { curve: primaryCurves[0], t: 0.88 }, // Wish 1 — far left sweeping limb
    { curve: primaryCurves[1], t: 0.70 }, // Wish 2 — upper-left arching branch
    { curve: primaryCurves[0], t: 0.56 }, // Wish 3 — mid-left lower limb
    { curve: primaryCurves[2], t: 0.74 }, // Wish 4 — high left-center crown
    { curve: primaryCurves[9], t: 0.48 }, // Wish 5 — forward left-center bough (generous spacing)
    { curve: primaryCurves[10], t: 0.48 }, // Wish 6 — forward right-center bough (generous spacing)
    { curve: primaryCurves[4], t: 0.72 }, // Wish 7 — high right-center crown
    { curve: primaryCurves[6], t: 0.56 }, // Wish 8 — mid-right lower limb
    { curve: primaryCurves[5], t: 0.70 }, // Wish 9 — upper-right arching branch
    { curve: primaryCurves[6], t: 0.88 }, // Wish 10 — far right sweeping limb
  ];
  const wishAnchors = wishAnchorRefs.map(({ curve, t }) => {
    const pt = curve.getPoint(t);
    return {
      worldPos: pt.clone(),
      basePos: pt.clone(),
    };
  });

  // ---------------- 3D Swinging Amber Glass Lanterns & Charms ----------------
  const lanterns = [];
  const lanternLights = [];
  const lanternCapMat = track(
    new THREE.MeshStandardMaterial({ color: '#3b2b1a', roughness: 0.55, metalness: 0.6 }),
  );
  const lanternGlassMat = track(
    new THREE.MeshStandardMaterial({
      color: '#ffe8a8',
      emissive: '#ffbe4d',
      emissiveIntensity: 2.0,
      roughness: 0.25,
      metalness: 0.05,
      transparent: true,
      opacity: 0.94,
    }),
  );
  const cordMat = track(
    new THREE.MeshBasicMaterial({ color: '#e6d3a5', transparent: true, opacity: 0.72 }),
  );
  const lanternBodyGeo = track(new THREE.CylinderGeometry(0.14, 0.11, 0.34, 8));
  const lanternCapGeo = track(new THREE.ConeGeometry(0.19, 0.14, 8));
  const lanternHaloMat = track(
    new THREE.SpriteMaterial({
      map: warmGlowTex,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );

  const lanternMounts = [
    { curve: primaryCurves[0], t: 0.74, cord: 0.72, light: true },
    { curve: primaryCurves[0], t: 0.42, cord: 0.65, light: false },
    { curve: primaryCurves[1], t: 0.56, cord: 0.85, light: true },
    { curve: primaryCurves[1], t: 0.92, cord: 0.62, light: false },
    { curve: primaryCurves[2], t: 0.52, cord: 0.78, light: false },
    { curve: primaryCurves[3], t: 0.64, cord: 0.92, light: true },
    { curve: primaryCurves[4], t: 0.54, cord: 0.75, light: false },
    { curve: primaryCurves[5], t: 0.55, cord: 0.82, light: true },
    { curve: primaryCurves[5], t: 0.92, cord: 0.64, light: false },
    { curve: primaryCurves[6], t: 0.74, cord: 0.76, light: true },
    { curve: primaryCurves[6], t: 0.42, cord: 0.68, light: false },
    { curve: primaryCurves[9], t: 0.55, cord: 0.62, light: false },
    { curve: primaryCurves[10], t: 0.55, cord: 0.6, light: false },
  ];

  lanternMounts.forEach((mount, i) => {
    const anchor = mount.curve.getPoint(mount.t);
    const pivot = new THREE.Group();
    pivot.position.copy(anchor);
    treeGroup.add(pivot);

    const cordGeo = track(new THREE.CylinderGeometry(0.012, 0.012, mount.cord, 4));
    const cord = new THREE.Mesh(cordGeo, cordMat);
    cord.position.y = -mount.cord * 0.5;
    pivot.add(cord);

    const body = new THREE.Mesh(lanternBodyGeo, lanternGlassMat);
    body.position.y = -mount.cord - 0.16;
    pivot.add(body);

    const cap = new THREE.Mesh(lanternCapGeo, lanternCapMat);
    cap.position.y = -mount.cord + 0.03;
    pivot.add(cap);

    const halo = new THREE.Sprite(lanternHaloMat);
    halo.position.y = -mount.cord - 0.16;
    halo.scale.set(1.85, 1.85, 1);
    pivot.add(halo);

    if (mount.light) {
      const pLight = new THREE.PointLight('#ffc866', 4.8, 9.5, 1.7);
      pLight.position.y = -mount.cord - 0.16;
      pivot.add(pLight);
      lanternLights.push(pLight);
    }

    lanterns.push({
      pivot,
      phase: i * 0.9,
      amp: 0.045 + (i % 3) * 0.015,
      speed: 0.8 + (i % 4) * 0.16,
    });
  });

  // Delicate tiny golden glowing baubles tucked among twigs
  const baubleGeo = track(new THREE.SphereGeometry(0.09, 10, 8));
  const baubleColors = ['#ffe596', '#f2b8bc', '#ccb8f2', '#9ee2d4'];
  const baubleMats = baubleColors.map((hex) =>
    track(
      new THREE.MeshBasicMaterial({
        color: hex,
      }),
    ),
  );
  for (let i = 0; i < 20; i += 1) {
    const curve = primaryCurves[i % primaryCurves.length];
    const p = curve.getPoint(0.32 + rng() * 0.62);
    const bauble = new THREE.Mesh(baubleGeo, baubleMats[i % baubleMats.length]);
    bauble.position.set(p.x + (rng() - 0.5) * 0.8, p.y - 0.25 - rng() * 0.4, p.z + (rng() - 0.5) * 0.6);
    treeGroup.add(bauble);
  }

  // ---------------- Foreground Storytelling: Boulders, Glowing Mushrooms, Flowers & Grass ----------------
  const rockGeo = track(createOrganicBlobGeometry(0.65, 1, 0.28, 7.2));
  for (let i = 0; i < 14; i += 1) {
    const ang = (i / 14) * Math.PI * 2 + rng() * 0.35;
    const rad = 4.6 + rng() * 6.8;
    const x = Math.cos(ang) * rad;
    const z = Math.sin(ang) * rad * 0.72 + 1.0;
    const rock = new THREE.Mesh(rockGeo, rockMat);
    const s = 0.55 + rng() * 0.85;
    rock.scale.set(s * 1.25, s * 0.58, s * 1.0);
    rock.position.set(x, getGroundHeight(x, z) + s * 0.14, z);
    rock.rotation.y = rng() * Math.PI * 2;
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);

    // Moss cap on rock top
    const cap = new THREE.Mesh(mossBlobGeo, mossMat);
    cap.scale.set(s * 0.9, s * 0.26, s * 0.72);
    cap.position.set(x, rock.position.y + s * 0.28, z);
    scene.add(cap);
  }

  // Glowing fantasy mushroom clusters
  const shroomStemGeo = track(new THREE.CylinderGeometry(0.05, 0.08, 0.34, 7));
  const shroomCapGeo = track(new THREE.SphereGeometry(0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56));
  const shroomStemMat = track(new THREE.MeshStandardMaterial({ color: '#e6dcc8', roughness: 0.88 }));
  const shroomCapMats = ['#b9a6d3', '#e8c77d', '#d99c9a', '#87d8cc'].map((hex) =>
    track(
      new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.72,
        roughness: 0.52,
      }),
    ),
  );

  for (let c = 0; c < 11; c += 1) {
    const ang = (c / 11) * Math.PI * 2 + 0.15;
    const rad = 3.2 + rng() * 5.8;
    const cx = Math.cos(ang) * rad;
    const cz = Math.sin(ang) * rad * 0.65 + 1.6;
    const clusterMat = shroomCapMats[c % shroomCapMats.length];

    for (let m = 0; m < 3; m += 1) {
      const mx = cx + (rng() - 0.5) * 0.85;
      const mz = cz + (rng() - 0.5) * 0.65;
      const sc = 0.55 + rng() * 0.85;
      const g = new THREE.Group();
      g.position.set(mx, getGroundHeight(mx, mz), mz);
      g.scale.setScalar(sc);
      g.rotation.z = (rng() - 0.5) * 0.2;

      const stem = new THREE.Mesh(shroomStemGeo, shroomStemMat);
      stem.position.y = 0.16;
      const cap = new THREE.Mesh(shroomCapGeo, clusterMat);
      cap.position.y = 0.29;
      g.add(stem, cap);
      scene.add(g);
    }
  }

  // Colorful foreground & clearing wildflower patches
  const flowerColors = ['#e09694', '#c5ade0', '#f6e7bd', '#f4be84', '#d8ecf2', '#c292dc'];
  const flowerMats = flowerColors.map((hex) =>
    track(
      new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.35,
        roughness: 0.6,
      }),
    ),
  );
  const flowerGeo = track(new THREE.DodecahedronGeometry(0.14, 0));
  const stemGeo = track(new THREE.CylinderGeometry(0.015, 0.02, 0.32, 4));
  const stemMat = track(new THREE.MeshStandardMaterial({ color: '#3b6646', roughness: 0.9 }));

  for (let f = 0; f < 68; f += 1) {
    const ang = rng() * Math.PI * 2;
    const rad = 2.8 + rng() * 8.6;
    const fx = Math.cos(ang) * rad;
    const fz = Math.sin(ang) * rad * 0.68 + 2.2;
    if (Math.abs(fx) < 1.3 && fz > 4.2) continue; // keep winding pathway entrance open

    const fg = new THREE.Group();
    const gy = getGroundHeight(fx, fz);
    fg.position.set(fx, gy, fz);
    const sc = 0.72 + rng() * 0.9;
    fg.scale.setScalar(sc);

    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.y = 0.14;
    const bloom = new THREE.Mesh(flowerGeo, flowerMats[f % flowerMats.length]);
    bloom.position.y = 0.3;
    fg.add(stem, bloom);
    scene.add(fg);
  }

  // Instanced stylized grass tufts around clearing & foreground roots
  const tuftGeo = track(new THREE.ConeGeometry(0.07, 0.55, 4));
  tuftGeo.translate(0, 0.275, 0);
  const tuftMat = track(new THREE.MeshStandardMaterial({ color: '#2b5542', roughness: 0.92 }));
  const tuftCount = 190;
  const grassMesh = new THREE.InstancedMesh(tuftGeo, tuftMat, tuftCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < tuftCount; i += 1) {
    const ang = rng() * Math.PI * 2;
    const rad = 2.4 + rng() * 11.5;
    const gx = Math.cos(ang) * rad;
    const gz = Math.sin(ang) * rad * 0.75 + 1.4;
    dummy.position.set(gx, getGroundHeight(gx, gz) - 0.04, gz);
    dummy.rotation.set((rng() - 0.5) * 0.35, rng() * Math.PI * 2, (rng() - 0.5) * 0.35);
    dummy.scale.set(0.7 + rng() * 0.9, 0.65 + rng() * 1.1, 0.7 + rng() * 0.9);
    dummy.updateMatrix();
    grassMesh.setMatrixAt(i, dummy.matrix);
  }
  grassMesh.instanceMatrix.needsUpdate = true;
  scene.add(grassMesh);

  // ---------------- Deep Surrounding Background Forest Ring ----------------
  const bgCanopyGeo = track(createOrganicBlobGeometry(2.6, 1, 0.32, 5.5));
  const bgCanopyMat = track(
    new THREE.MeshStandardMaterial({
      color: '#112a2c',
      roughness: 0.96,
      metalness: 0.02,
    }),
  );

  for (let t = 0; t < 20; t += 1) {
    const ang = Math.PI * 0.1 + (t / 19) * Math.PI * 0.8 + (rng() - 0.5) * 0.08;
    const isOuter = t % 2 === 0;
    const rad = isOuter ? 18 + rng() * 7 : 12.5 + rng() * 4;
    const tx = Math.cos(ang) * rad * (t < 10 ? 1.05 : -1.05) * (t % 2 === 0 ? 1 : -1);
    const tz = -Math.sin(ang) * rad - (isOuter ? 6 : 2);
    const xPos = (rng() < 0.5 ? -1 : 1) * (8.5 + rng() * 14);
    const zPos = -5 - rng() * 16;

    // Frame left/right sides organically so the glowing Wishing Tree stays the centerpiece
    const finalX = Math.abs(tx) < 7.5 ? xPos : tx;
    const finalZ = tz;
    const gy = getGroundHeight(finalX, finalZ);

    const bgTree = new THREE.Group();
    const h = 11 + rng() * 9;
    const rBot = 0.52 + rng() * 0.45;
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.5, 0),
      new THREE.Vector3((rng() - 0.5) * 0.9, h * 0.45, (rng() - 0.5) * 0.6),
      new THREE.Vector3((rng() - 0.5) * 1.4, h, (rng() - 0.5) * 0.8),
    ]);
    const tGeo = track(
      createOrganicBranchGeometry(trunkCurve, {
        tubularSegments: 10,
        radialSegments: 6,
        radiusStart: rBot,
        radiusEnd: rBot * 0.25,
        bumpAmp: 0.1,
        seedOffset: t * 2.2,
      }),
    );
    const tMesh = new THREE.Mesh(tGeo, distantBarkMat);
    bgTree.add(tMesh);

    // Multi-lobe distant silhouette crown
    for (let c = 0; c < 3; c += 1) {
      const lobe = new THREE.Mesh(bgCanopyGeo, bgCanopyMat);
      lobe.position.set((c - 1) * 1.9, h * (0.78 + c * 0.08), (rng() - 0.5) * 1.4);
      const sc = 0.9 + rng() * 0.7;
      lobe.scale.set(sc * 1.1, sc * 0.78, sc);
      bgTree.add(lobe);
    }

    bgTree.position.set(finalX, gy, Math.min(-3.5, finalZ));
    scene.add(bgTree);
  }

  // ---------------- Volumetric Moonlight Shafts Filtering Through Branches ----------------
  const rays = [];
  const rayMatBase = track(
    new THREE.MeshBasicMaterial({
      color: '#cfe3f8',
      transparent: true,
      opacity: 0.052,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
  );
  const rayGeo = track(new THREE.ConeGeometry(3.2, 22, 16, 1, true));
  [
    { x: -1.8, y: 7.4, z: -1.5, rz: 0.42, rx: 0.12, scale: 1.05 },
    { x: 1.8, y: 7.8, z: -1.0, rz: 0.36, rx: 0.14, scale: 1.2 },
    { x: 4.5, y: 8.2, z: -2.2, rz: 0.46, rx: 0.1, scale: 0.9 },
    { x: -4.2, y: 7.8, z: -2.5, rz: 0.32, rx: 0.16, scale: 0.95 },
  ].forEach((r, i) => {
    const ray = new THREE.Mesh(rayGeo, rayMatBase);
    ray.position.set(r.x, r.y, r.z);
    ray.rotation.set(r.rx, 0, r.rz);
    ray.scale.set(r.scale, 1, r.scale * 0.6);
    scene.add(ray);
    rays.push({ mesh: ray, phase: i * 1.3 });
  });

  // ---------------- Soft Volumetric Ground Mist Layers ----------------
  const mistLayers = [];
  const mistMatBase = track(
    new THREE.SpriteMaterial({
      map: mistTex,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
  );
  for (let i = 0; i < 12; i += 1) {
    const sp = new THREE.Sprite(mistMatBase);
    const x = (i - 5.5) * 3.1 + (rng() - 0.5) * 1.4;
    const z = -6 + rng() * 14;
    sp.position.set(x, 0.9 + rng() * 0.85, z);
    const sx = 9 + rng() * 6;
    sp.scale.set(sx, 3.2 + rng() * 1.6, 1);
    scene.add(sp);
    mistLayers.push({ sprite: sp, baseX: x, speed: 0.18 + rng() * 0.22, phase: i * 1.1 });
  }

  // ---------------- Floating Fireflies & Rising Golden Particles ----------------
  const fireflyCount = 170;
  const ffPositions = new Float32Array(fireflyCount * 3);
  const ffColors = new Float32Array(fireflyCount * 3);
  const ffMeta = [];
  const ffGold = new THREE.Color('#ffe088');
  const ffLav = new THREE.Color('#ceb8f5');
  const ffMint = new THREE.Color('#9ae8d4');

  for (let i = 0; i < fireflyCount; i += 1) {
    const ang = rng() * Math.PI * 2;
    const rad = 1.6 + rng() * 12.2;
    const x = Math.cos(ang) * rad;
    const y = 0.7 + rng() * 10.6;
    const z = Math.sin(ang) * rad * 0.62 + 0.8;
    ffPositions[i * 3] = x;
    ffPositions[i * 3 + 1] = y;
    ffPositions[i * 3 + 2] = z;

    const col = i % 5 === 0 ? ffLav : i % 7 === 0 ? ffMint : ffGold;
    ffColors[i * 3] = col.r;
    ffColors[i * 3 + 1] = col.g;
    ffColors[i * 3 + 2] = col.b;

    ffMeta.push({
      bx: x,
      by: y,
      bz: z,
      phase: rng() * Math.PI * 2,
      speed: 0.55 + rng() * 0.85,
      amp: 0.25 + rng() * 0.55,
    });
  }
  const ffGeo = track(new THREE.BufferGeometry());
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPositions, 3));
  ffGeo.setAttribute('color', new THREE.BufferAttribute(ffColors, 3));
  const ffMat = track(
    new THREE.PointsMaterial({
      size: 0.42,
      map: fireflyTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  const fireflies = new THREE.Points(ffGeo, ffMat);
  scene.add(fireflies);

  // ---------------- Drifting Colorful 3D Falling Leaves ----------------
  const leafCount = 26;
  const leafGeo = track(new THREE.PlaneGeometry(0.24, 0.14));
  const leafColors = ['#e09c9a', '#e8c77d', '#b9a6d3', '#96be94'];
  const fallingLeaves = [];
  for (let i = 0; i < leafCount; i += 1) {
    const lMat = track(
      new THREE.MeshBasicMaterial({
        color: leafColors[i % leafColors.length],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.86,
      }),
    );
    const leaf = new THREE.Mesh(leafGeo, lMat);
    const lx = (rng() - 0.5) * 18;
    const ly = 1.5 + rng() * 10;
    const lz = -3 + rng() * 9;
    leaf.position.set(lx, ly, lz);
    scene.add(leaf);
    fallingLeaves.push({
      mesh: leaf,
      baseX: lx,
      speedY: 0.45 + rng() * 0.5,
      phase: rng() * Math.PI * 2,
    });
  }

  return {
    scene,
    camera,
    treeGroup,
    foliageGroup,
    wishAnchors,
    lanterns,
    lanternLights,
    heartwoodMat,
    barkMat,
    coreLight,
    rootLight,
    crownLight,
    moonHalo,
    stars,
    rays,
    rayMatBase,
    mistLayers,
    fireflies,
    ffPositions,
    ffMeta,
    ffMat,
    fallingLeaves,
    dispose() {
      disposables.forEach((item) => {
        if (item && typeof item.dispose === 'function') item.dispose();
      });
    },
  };
}
