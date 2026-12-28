import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../../components/animations/gsapConfig';
import { buildWishingTreeScene } from './buildWishingTree3D';

/**
 * Single WebGL Three.js canvas rendering the full 3D Ancient Enchanted Wishing Tree,
 * twisting sculptural trunk, sweeping branches, exposed roots, volumetric foliage,
 * hanging glass lanterns, mossy forest floor, glowing mushrooms, distant forest
 * silhouettes, volumetric moonlight shafts, ground mist, fireflies & falling leaves.
 *
 * Also projects the 10 real 3D branch anchor coordinates to screen space each frame
 * via a callback (`onProjectAnchors`) so the interactive handmade HTML/SVG wish cards
 * hang physically from the actual 3D branches with zero React re-renders per frame.
 */
export default function WishingTree3D({
  pointerOffset = { x: 0, y: 0 },
  awakened = false,
  leaving = false,
  onProjectAnchors,
  onFallback,
}) {
  const containerRef = useRef(null);
  const pointerRef = useRef(pointerOffset);
  const awakenedRef = useRef(awakened);
  const leavingRef = useRef(leaving);
  const projectCbRef = useRef(onProjectAnchors);
  const [webglError, setWebglError] = useState(false);

  pointerRef.current = pointerOffset;
  awakenedRef.current = awakened;
  leavingRef.current = leaving;
  projectCbRef.current = onProjectAnchors;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      onFallback?.();
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = 'wt-webgl-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const world = buildWishingTreeScene();
    const {
      scene,
      camera,
      foliageGroup,
      wishAnchors,
      lanterns,
      lanternLights,
      heartwoodMat,
      coreLight,
      rootLight,
      crownLight,
      rays,
      rayMatBase,
      mistLayers,
      fireflies,
      ffPositions,
      ffMeta,
      ffMat,
      fallingLeaves,
      stars,
    } = world;

    let viewW = container.clientWidth || window.innerWidth;
    let viewH = container.clientHeight || window.innerHeight;
    let baseZ = 17.6;

    const updateSize = () => {
      viewW = container.clientWidth || window.innerWidth;
      viewH = container.clientHeight || window.innerHeight;
      const aspect = viewW / Math.max(1, viewH);
      camera.aspect = aspect;
      // Fit the full 3D canopy & all 10 hanging wish cards across desktop, tablet & portrait mobile
      const fovDeg = aspect < 0.85 ? 54 : aspect < 1.2 ? 49 : 46;
      const halfVFov = THREE.MathUtils.degToRad(fovDeg * 0.5);
      const minHalfWidth = 10.2;
      const fitZ = minHalfWidth / Math.max(0.18, Math.tan(halfVFov) * aspect);
      camera.fov = fovDeg;
      baseZ = THREE.MathUtils.clamp(fitZ, 17.6, 44.0);
      // Keep the tree crisp and vivid when zoomed out on tall narrow mobile screens
      if (scene.fog) {
        scene.fog.density = baseZ > 24 ? 0.013 : 0.023;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(viewW, viewH, false);
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    const reduced = prefersReducedMotion();
    const projVec = new THREE.Vector3();
    const projectedList = wishAnchors.map(() => ({ x: 0, y: 0, scale: 1 }));
    const lookTarget = new THREE.Vector3(0, 4.85, 0);

    let smoothPx = 0;
    let smoothPy = 0;
    let awakenMix = 0;
    let leaveMix = 0;
    let arrivalElapsed = 0;
    let rafId = null;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      arrivalElapsed += dt;

      // Smooth arrival dolly in from Scene 3
      const arrivalEase = reduced ? 1 : 1 - Math.pow(1 - Math.min(1, arrivalElapsed / 2.2), 3);
      const arrivalOffsetZ = (1 - arrivalEase) * 3.4;

      // Subtle living pointer parallax orbiting smoothly around the sculptural 3D trunk
      const targetPx = reduced ? 0 : pointerRef.current.x;
      const targetPy = reduced ? 0 : pointerRef.current.y;
      smoothPx += (targetPx - smoothPx) * Math.min(1, dt * 3.2);
      smoothPy += (targetPy - smoothPy) * Math.min(1, dt * 3.2);

      const targetAwaken = awakenedRef.current ? 1 : 0;
      awakenMix += (targetAwaken - awakenMix) * Math.min(1, dt * 1.4);

      const targetLeave = leavingRef.current ? 1 : 0;
      leaveMix += (targetLeave - leaveMix) * Math.min(1, dt * 1.6);

      const driftX = reduced ? 0 : Math.sin(t * 0.24) * 0.35;
      const driftY = reduced ? 0 : Math.cos(t * 0.19) * 0.16;

      camera.position.set(
        smoothPx * 1.65 + driftX,
        4.9 - smoothPy * 0.52 + driftY + leaveMix * 0.4,
        baseZ + arrivalOffsetZ - leaveMix * 2.2,
      );
      lookTarget.set(smoothPx * 0.3, 4.85 - smoothPy * 0.18 + leaveMix * 0.3, 0);
      camera.lookAt(lookTarget);

      // Gentle canopy wind sway
      if (!reduced) {
        foliageGroup.rotation.z = Math.sin(t * 0.52) * 0.012;
        foliageGroup.rotation.x = Math.cos(t * 0.4) * 0.008;
        stars.rotation.y = t * 0.008;
      }

      // Dynamic awakening radiance flowing up from roots → heartwood → lanterns → canopy
      heartwoodMat.emissiveIntensity = 0.55 + awakenMix * 1.65 + Math.sin(t * 1.5) * 0.08;
      coreLight.intensity = 22 + awakenMix * 26 + Math.sin(t * 1.8) * 1.8;
      rootLight.intensity = 10 + awakenMix * 18 + Math.sin(t * 1.4 + 1) * 1.1;
      crownLight.intensity = 18 + awakenMix * 20;
      rayMatBase.opacity = 0.052 + awakenMix * 0.045;
      ffMat.opacity = 0.9 + awakenMix * 0.1;

      // Swinging 3D lanterns & warm glowing light pulse
      lanterns.forEach((ln) => {
        if (!reduced) {
          ln.pivot.rotation.z = Math.sin(t * ln.speed + ln.phase) * ln.amp;
          ln.pivot.rotation.x = Math.cos(t * ln.speed * 0.72 + ln.phase) * ln.amp * 0.65;
        }
      });
      lanternLights.forEach((pl, i) => {
        pl.intensity = 4.8 + awakenMix * 5.2 + Math.sin(t * 2.1 + i * 1.3) * 0.55;
      });

      // Volumetric moonlight shaft shimmer
      rays.forEach((r) => {
        if (!reduced) {
          r.mesh.rotation.z += Math.sin(t * 0.25 + r.phase) * 0.00018;
        }
      });

      // Slowly drifting ground mist billows
      mistLayers.forEach((m) => {
        if (!reduced) {
          m.sprite.position.x = m.baseX + Math.sin(t * m.speed + m.phase) * 1.4;
        }
      });

      // Floating fireflies & rising golden awakened particles
      if (!reduced) {
        const posAttr = fireflies.geometry.attributes.position;
        for (let i = 0; i < ffMeta.length; i += 1) {
          const fm = ffMeta[i];
          const rise = awakenMix * ((t * 0.8 + fm.phase) % 2.4 - 1.2) * 0.45;
          ffPositions[i * 3] = fm.bx + Math.sin(t * fm.speed + fm.phase) * fm.amp;
          ffPositions[i * 3 + 1] = fm.by + Math.cos(t * fm.speed * 0.85 + fm.phase) * fm.amp * 0.7 + rise;
          ffPositions[i * 3 + 2] = fm.bz + Math.sin(t * fm.speed * 0.7 + fm.phase * 1.3) * fm.amp * 0.5;
        }
        posAttr.needsUpdate = true;

        // Fluttering 3D colorful falling leaves
        fallingLeaves.forEach((lf) => {
          lf.mesh.position.y -= lf.speedY * dt;
          lf.mesh.position.x = lf.baseX + Math.sin(t * 0.9 + lf.phase) * 1.25;
          lf.mesh.rotation.x += dt * 0.9;
          lf.mesh.rotation.y += dt * 0.7;
          lf.mesh.rotation.z += dt * 0.45;
          if (lf.mesh.position.y < 0.1) {
            lf.mesh.position.y = 11.4;
          }
        });
      }

      renderer.render(scene, camera);

      // Project all 10 real 3D branch anchor coordinates → exact screen pixel coordinates!
      if (projectCbRef.current) {
        for (let i = 0; i < wishAnchors.length; i += 1) {
          projVec.copy(wishAnchors[i].worldPos);
          projVec.project(camera);
          const sx = (projVec.x * 0.5 + 0.5) * viewW;
          const sy = (-projVec.y * 0.5 + 0.5) * viewH;
          const depthScale = THREE.MathUtils.clamp(
            baseZ / Math.max(8, camera.position.distanceTo(wishAnchors[i].worldPos)),
            0.78,
            1.16,
          );
          projectedList[i].x = sx;
          projectedList[i].y = sy;
          projectedList[i].scale = depthScale;
        }
        projectCbRef.current(projectedList);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateSize);
      world.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFallback]);

  if (webglError) {
    return null;
  }

  return <div ref={containerRef} className="wt-webgl-mount" aria-hidden="true" />;
}
