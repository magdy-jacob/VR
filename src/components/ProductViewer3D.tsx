'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Minus, Plus, RotateCcw } from 'lucide-react';
import { VIEWER_HOTSPOTS, type ViewerHotspot } from '@/data/viewerData';

const MODEL_URL = '/models/vr-headset.glb';

type ViewerApi = {
  reset: () => void;
  zoom: (factor: number) => void;
  focusHotspot: (h: ViewerHotspot) => void;
  dispose: () => void;
};

export function ProductViewer3D() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const hotspotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const apiRef = useRef<ViewerApi | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<ViewerHotspot | null>(null);

  // Lazy-start: only load three.js + the model once the viewer is near the viewport.
  useEffect(() => {
    const host = hostRef.current;
    const wrap = canvasWrapRef.current;
    if (!host || !wrap) return;
    let cancelled = false;
    let started = false;

    const start = async () => {
      if (started) return;
      started = true;
      setStatus('loading');
      try {
        const THREE = await import('three');
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
        if (cancelled) return;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        wrap.appendChild(renderer.domElement);
        renderer.domElement.className = 'absolute inset-0 h-full w-full outline-none';
        renderer.domElement.setAttribute('aria-hidden', 'true');

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environmentIntensity = 0.5;

        const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 50);

        // Warm amber key + cool rim for a studio look, and a soft shadow catcher.
        const key = new THREE.SpotLight(0xfff1e0, 16, 0, 0.6, 0.8, 1.6);
        key.position.set(0.9, 1.4, 1.1);
        key.castShadow = true;
        key.shadow.mapSize.set(1024, 1024);
        key.shadow.bias = -0.0004;
        key.shadow.radius = 6;
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xff7a26, 2.2);
        rim.position.set(-1.2, 0.8, -1.0);
        scene.add(rim);
        scene.add(new THREE.HemisphereLight(0xfff1e0, 0x1a0a04, 0.35));

        const ground = new THREE.Mesh(new THREE.CircleGeometry(1.6, 64), new THREE.ShadowMaterial({ opacity: 0.55 }));
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        scene.add(ground);

        const gltf = await new GLTFLoader().loadAsync(MODEL_URL, (e) => {
          if (e.total) setProgress(Math.round((e.loaded / e.total) * 100));
        });
        if (cancelled) {
          renderer.dispose();
          return;
        }
        const model = gltf.scene;
        // Re-skin the stock CC0 model to the MetaLeaf obsidian + amber identity.
        model.traverse((o) => {
          const mesh = o as import('three').Mesh;
          if (!mesh.isMesh) return;
          mesh.castShadow = true;
          const mat = mesh.material as import('three').MeshStandardMaterial;
          if (mat.name.includes('body')) {
            mat.color.setRGB(0.02, 0.018, 0.018);
            mat.roughness = 0.3;
            mat.metalness = 0.5;
            mat.map = null;
          } else if (mat.name.includes('led')) {
            mat.color.set(0xff7a26);
            mat.emissive.set(0xff7a26);
            mat.emissiveIntensity = 3;
          } else if (mat.name.includes('cam_bezel')) {
            mat.color.set(0xffb36b);
          } else if (mat.name.includes('glass')) {
            mat.roughness = 0.05;
            mat.metalness = 0.2;
          }
          mat.needsUpdate = true;
        });
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        model.position.sub(center);
        const pivot = new THREE.Group();
        pivot.add(model);
        scene.add(pivot);
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 0.5 / maxDim;
        pivot.scale.setScalar(scale);
        const halfY = (size.y * scale) / 2;
        pivot.position.y = halfY;
        ground.position.y = 0.001;
        const target0 = new THREE.Vector3(0, halfY, 0);
        const narrow = wrap.clientWidth < wrap.clientHeight * 0.95;
        const cam0 = new THREE.Vector3(0.55, halfY + 0.18, 0.8);
        if (narrow) cam0.sub(target0).multiplyScalar(1.45).add(target0);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;
        controls.enablePan = false;
        controls.minDistance = 0.32;
        controls.maxDistance = narrow ? 2.4 : 1.5;
        controls.maxPolarAngle = Math.PI * 0.52;
        controls.autoRotate = !reduced;
        controls.autoRotateSpeed = 1.1;
        controls.target.copy(target0);
        camera.position.copy(cam0);
        // Let the page scroll vertically over the viewer on touch devices.
        renderer.domElement.style.touchAction = 'pan-y';
        renderer.domElement.tabIndex = 0;

        let resumeTimer: number | undefined;
        controls.addEventListener('start', () => {
          controls.autoRotate = false;
          window.clearTimeout(resumeTimer);
          tween = null;
        });
        controls.addEventListener('end', () => {
          if (reduced) return;
          resumeTimer = window.setTimeout(() => (controls.autoRotate = true), 4000);
        });

        // Camera tween for reset + hotspot focus.
        let tween: { fromP: import('three').Vector3; toP: import('three').Vector3; fromT: import('three').Vector3; toT: import('three').Vector3; t: number } | null = null;
        const flyTo = (p: import('three').Vector3, t: import('three').Vector3) => {
          controls.autoRotate = false;
          tween = { fromP: camera.position.clone(), toP: p.clone(), fromT: controls.target.clone(), toT: t.clone(), t: 0 };
        };

        const resize = () => {
          const w = wrap.clientWidth;
          const h = wrap.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.fov = w < h ? 44 : 32;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(wrap);

        // Hotspots: model-space anchors projected to the screen each frame.
        const anchors = VIEWER_HOTSPOTS.map((h) => ({
          h,
          local: new THREE.Vector3(...h.anchor),
          normal: new THREE.Vector3(...h.normal).normalize(),
        }));
        const tmp = new THREE.Vector3();
        const worldN = new THREE.Vector3();
        const toCam = new THREE.Vector3();
        const updateHotspots = () => {
          const w = wrap.clientWidth;
          const hgt = wrap.clientHeight;
          for (const a of anchors) {
            const el = hotspotRefs.current[a.h.id];
            if (!el) continue;
            tmp.copy(a.local);
            model.localToWorld(tmp);
            worldN.copy(a.normal).transformDirection(model.matrixWorld);
            toCam.copy(camera.position).sub(tmp).normalize();
            const facing = worldN.dot(toCam);
            tmp.project(camera);
            const x = (tmp.x * 0.5 + 0.5) * w;
            const y = (-tmp.y * 0.5 + 0.5) * hgt;
            el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
            const visible = facing > 0.15;
            el.style.opacity = visible ? '1' : '0';
            el.style.pointerEvents = visible ? 'auto' : 'none';
          }
        };

        let raf = 0;
        let inView = true;
        const clock = new THREE.Clock();
        const tick = () => {
          raf = requestAnimationFrame(tick);
          if (!inView) return;
          const dt = Math.min(clock.getDelta(), 0.05);
          if (tween) {
            tween.t = Math.min(1, tween.t + dt / 0.9);
            const e = 1 - Math.pow(1 - tween.t, 3);
            camera.position.lerpVectors(tween.fromP, tween.toP, e);
            controls.target.lerpVectors(tween.fromT, tween.toT, e);
            if (tween.t >= 1) tween = null;
          }
          controls.update();
          updateHotspots();
          renderer.render(scene, camera);
        };
        tick();
        const vis = new IntersectionObserver(([en]) => (inView = en.isIntersecting), { threshold: 0 });
        vis.observe(wrap);

        apiRef.current = {
          reset: () => flyTo(cam0, target0),
          zoom: (factor) => {
            const dir = camera.position.clone().sub(controls.target);
            const dist = THREE.MathUtils.clamp(dir.length() * factor, controls.minDistance, controls.maxDistance);
            flyTo(controls.target.clone().add(dir.setLength(dist)), controls.target);
          },
          focusHotspot: (h) => {
            const worldPoint = new THREE.Vector3(...h.anchor);
            model.localToWorld(worldPoint);
            const n = new THREE.Vector3(...h.normal).normalize().transformDirection(model.matrixWorld);
            const p = worldPoint.clone().add(n.multiplyScalar(0.42));
            p.y = Math.max(p.y, 0.08);
            flyTo(p, worldPoint);
          },
          dispose: () => {
            cancelAnimationFrame(raf);
            window.clearTimeout(resumeTimer);
            ro.disconnect();
            vis.disconnect();
            controls.dispose();
            scene.traverse((o) => {
              const m = o as import('three').Mesh;
              if (m.isMesh) {
                m.geometry.dispose();
                const mats = Array.isArray(m.material) ? m.material : [m.material];
                mats.forEach((mm) => mm.dispose());
              }
            });
            pmrem.dispose();
            renderer.dispose();
            renderer.domElement.remove();
          },
        };
        setStatus('ready');
      } catch (err) {
        console.error('3D viewer failed to load', err);
        setStatus('error');
      }
    };

    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) {
          start();
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(host);

    return () => {
      cancelled = true;
      io.disconnect();
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, []);

  const onHotspot = useCallback((h: ViewerHotspot) => {
    setActive((prev) => (prev?.id === h.id ? null : h));
    apiRef.current?.focusHotspot(h);
  }, []);

  const onReset = useCallback(() => {
    setActive(null);
    apiRef.current?.reset();
  }, []);

  return (
    <div ref={hostRef} className="relative">
      <div className="relative overflow-hidden rounded-3xl border border-[#ff7a26]/25 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(214,84,16,0.22)_0%,rgba(18,9,6,0.92)_70%)] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        <div
          ref={canvasWrapRef}
          role="group"
          aria-label="Interactive 3D MetaLeaf Prism headset. Drag to rotate, use the plus and minus buttons to zoom."
          className="relative h-[460px] sm:h-[560px] lg:h-[640px] w-full"
        >
          {/* Hotspots */}
          {status === 'ready' &&
            VIEWER_HOTSPOTS.map((h) => (
              <button
                key={h.id}
                type="button"
                ref={(el) => {
                  hotspotRefs.current[h.id] = el;
                }}
                onClick={() => onHotspot(h)}
                aria-label={`${h.label}: ${h.metric}`}
                aria-pressed={active?.id === h.id}
                className="viewer-hotspot absolute left-0 top-0 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#ffb36b]/70 bg-[#120805]/70 text-[#ffb36b] backdrop-blur-sm transition-[opacity,background-color] duration-200 hover:bg-[#ff7a26] hover:text-[#070302] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb36b] cursor-pointer"
                style={{ opacity: 0 }}
              >
                <span className="absolute inset-0 rounded-full border border-[#ff7a26]/60 ember-pulse" aria-hidden="true" />
                <span className="font-mono-tech text-[11px] font-semibold">{h.index}</span>
              </button>
            ))}

          {status !== 'ready' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#c8afa2]" role="status">
              {status === 'error' ? (
                <p className="max-w-xs text-center text-sm">The 3D viewer could not start on this device. The rest of the page still works.</p>
              ) : (
                <>
                  <span className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full origin-left bg-gradient-to-r from-[#ff7a26] to-[#fff1e0] transition-transform duration-200" style={{ transform: `scaleX(${Math.max(0.05, progress / 100)})` }} />
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em]">Loading 3D model {progress ? `${progress}%` : ''}</span>
                </>
              )}
            </div>
          )}

          {/* Controls */}
          <div className="absolute right-3 top-3 z-20 flex flex-col gap-2 sm:right-4 sm:top-4">
            {[
              { label: 'Zoom in', icon: <Plus className="h-4 w-4" />, fn: () => apiRef.current?.zoom(0.75) },
              { label: 'Zoom out', icon: <Minus className="h-4 w-4" />, fn: () => apiRef.current?.zoom(1.33) },
              { label: 'Reset view', icon: <RotateCcw className="h-4 w-4" />, fn: onReset },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={b.fn}
                aria-label={b.label}
                title={b.label}
                className="touch-target-btn flex h-10 w-10 items-center justify-center rounded-full border border-[#ff7a26]/30 bg-[#120805]/80 text-[#faf4ee] backdrop-blur-md transition-colors duration-150 hover:bg-[#ff7a26] hover:text-[#070302] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb36b] cursor-pointer"
              >
                {b.icon}
              </button>
            ))}
          </div>

          <div className="pointer-events-none absolute bottom-3 left-4 z-20 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#d5bcb0] sm:bottom-4">
            <Maximize2 className="h-3.5 w-3.5 text-[#ff7a26]" aria-hidden="true" />
            <span>Drag to rotate · pinch or +/− to zoom</span>
          </div>

          {/* Hotspot detail card */}
          <div
            aria-live="polite"
            className={`absolute bottom-12 left-3 right-3 z-20 max-w-sm rounded-2xl border border-[#ff7a26]/30 bg-[#120805]/90 p-4 backdrop-blur-xl transition-all duration-300 sm:bottom-14 sm:left-4 sm:right-auto ${
              active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
            }`}
          >
            {active && (
              <>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#ff7a26]">{active.label}</p>
                <p className="font-display mt-1 text-lg font-semibold text-[#faf4ee]">{active.metric}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#c8afa2]">{active.detail}</p>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-[#93786a]">
        3D model: &ldquo;VR Headset&rdquo; by Grab3D, CC0 1.0, re-skinned in the MetaLeaf palette. Concept project, not a real product.
      </p>
    </div>
  );
}
