'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import styles from './page.module.css';

// ─── Constants ────────────────────────────────────────────────
const GAME_DURATION  = 60;
const TARGET_RADIUS  = 0.35; // uniform size for every sphere

// ─── Room builder (inspired by GridShot FPS reference) ────────
function buildArena(scene) {
  // Background / fog
  scene.background = new THREE.Color(0x05090e);
  scene.fog = new THREE.FogExp2(0x05090e, 0.022);

  // Floor
  const floorG = new THREE.PlaneGeometry(60, 60, 40, 40);
  const floorM = new THREE.MeshStandardMaterial({
    color: 0x080d12,
    roughness: 1,
    metalness: 0,
    emissive: 0x000810,
    emissiveIntensity: 0.4,
  });
  const floor = new THREE.Mesh(floorG, floorM);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Grid overlay
  const grid = new THREE.GridHelper(60, 30, 0x0a1e33, 0x081525);
  grid.position.y = 0.01;
  scene.add(grid);

  // Walls
  const wallM = new THREE.MeshStandardMaterial({ color: 0x0a0f16, roughness: 0.95, metalness: 0.05 });
  [
    { s: [60, 14], p: [0, 7, -30], r: [0, 0, 0] },
    { s: [60, 14], p: [0, 7, 30],  r: [0, Math.PI, 0] },
    { s: [60, 14], p: [-30, 7, 0], r: [0, Math.PI / 2, 0] },
    { s: [60, 14], p: [30, 7, 0],  r: [0, -Math.PI / 2, 0] },
    { s: [60, 60], p: [0, 14, 0],  r: [Math.PI / 2, 0, 0] }, // ceiling
  ].forEach(({ s, p, r }) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(...s), wallM);
    m.position.set(...p);
    m.rotation.set(...r);
    m.receiveShadow = true;
    scene.add(m);
  });

  // Ceiling light strips (emissive blue bars)
  [[-18, 0], [0, 0], [18, 0], [-18, 18], [0, 18], [18, 18]].forEach(([x, z]) => {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(4, 0.06, 0.4),
      new THREE.MeshStandardMaterial({ emissive: 0x2255aa, emissiveIntensity: 3, color: 0x000000 })
    );
    strip.position.set(x, 9.85, z - 9);
    scene.add(strip);
  });

  // Floor accent lines
  const lineMat = new THREE.LineBasicMaterial({ color: 0x0a2040, transparent: true, opacity: 0.5 });
  for (let i = -30; i <= 30; i += 6) {
    const g1 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(i, 0.02, -30), new THREE.Vector3(i, 0.02, 30)]);
    const g2 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-30, 0.02, i), new THREE.Vector3(30, 0.02, i)]);
    scene.add(new THREE.Line(g1, lineMat));
    scene.add(new THREE.Line(g2, lineMat));
  }
}

// ─── Lighting ─────────────────────────────────────────────────
function buildLights(scene) {
  scene.add(new THREE.AmbientLight(0x0a1520, 3));
  const sun = new THREE.DirectionalLight(0x8ab4d4, 0.4);
  sun.position.set(5, 15, 5);
  scene.add(sun);

  // Ceiling point lights
  [[-18, 0], [-18, 18], [0, 0], [0, 18], [18, 0], [18, 18]].forEach(([x, z]) => {
    const l = new THREE.PointLight(0x2255aa, 1.2, 28);
    l.position.set(x, 9.5, z - 9);
    scene.add(l);
  });
}

// ─── Gun ─────────────────────────────────────────────────────
function buildGun() {
  const g = new THREE.Group();
  const M = new THREE.MeshStandardMaterial({ color: 0x1c2129, metalness: 0.9, roughness: 0.2 });
  const D = new THREE.MeshStandardMaterial({ color: 0x101418, metalness: 0.95, roughness: 0.15 });
  const A = new THREE.MeshStandardMaterial({ color: 0x2a3340, metalness: 0.7, roughness: 0.4 });

  const bx = (w, h, d, mat, px, py, pz, rx = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(px, py, pz);
    m.rotation.x = rx;
    g.add(m);
  };

  bx(0.055, 0.055, 0.30, M, 0, 0, 0);
  bx(0.038, 0.018, 0.27, A, 0, 0.037, -0.01);
  bx(0.016, 0.016, 0.28, D, 0, 0.018, -0.28);
  bx(0.048, 0.040, 0.20, M, 0, -0.005, -0.18);
  bx(0.038, 0.10, 0.046, D, 0, -0.082, 0.07, 0.18);
  bx(0.036, 0.09, 0.054, A, 0, -0.083, -0.02, -0.1);
  bx(0.046, 0.046, 0.14, M, 0, -0.004, 0.19);
  bx(0.007, 0.024, 0.007, D, 0, 0.054, -0.30);
  bx(0.024, 0.016, 0.007, D, 0, 0.054, 0.022);

  g.position.set(0.23, -0.22, -0.52);
  g.rotation.y = -0.04;
  return g;
}

// ─── Audio ────────────────────────────────────────────────────
function beep(ctx, f1, f2, dur, vol, type = 'sine') {
  if (!ctx) return;
  try {
    const o = ctx.createOscillator();
    const gn = ctx.createGain();
    o.type = type;
    o.connect(gn);
    gn.connect(ctx.destination);
    o.frequency.setValueAtTime(f1, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(f2, ctx.currentTime + dur);
    gn.gain.setValueAtTime(vol, ctx.currentTime);
    gn.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.start();
    o.stop(ctx.currentTime + dur);
  } catch (_) {}
}

// ─── Target factory — random scatter, uniform blue spheres ─────
const TARGET_MAT = new THREE.MeshStandardMaterial({
  color: 0x1a6fff,
  emissive: 0x0044cc,
  emissiveIntensity: 0.6,
  roughness: 0.4,
  metalness: 0.1,
});

function spawnTarget(S) {
  let pos, tries = 0;
  do {
    pos = new THREE.Vector3(
      (Math.random() - 0.5) * 16,       // spread across ~16 units wide
      0.8 + Math.random() * 3.2,         // between ~knee and head height
      -5 - Math.random() * 8             // 5 to 13 units ahead
    );
    tries++;
  } while (tries < 30 && S.targets.some(tt => tt.mesh.position.distanceTo(pos) < TARGET_RADIUS * 3));

  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(TARGET_RADIUS, 32, 32),
    TARGET_MAT
  );
  mesh.position.copy(pos);
  S.scene.add(mesh);
  S.targets.push({ mesh, spawnT: performance.now() });
}

function removeTarget(S, target) {
  const i = S.targets.indexOf(target);
  if (i === -1) return;
  S.targets.splice(i, 1);
  S.scene.remove(target.mesh);
  target.mesh.geometry.dispose();
}

function refillTargets(S) {
  while (S.targets.length < S.cfg.tgt) spawnTarget(S);
}

// Spheres don't need per-frame animation
function animateTargets() {}

// ─── Component ───────────────────────────────────────────────
export default function GridshotGame({ sensitivity, mode, targetCount, targetSize, duration, paused, onEnd, onPause }) {
  const wrapRef       = useRef(null);
  const scoreRef      = useRef(null);
  const streakRef     = useRef(null);
  const hitsRef       = useRef(null);
  const timerRef      = useRef(null);
  const accRef        = useRef(null);
  const timeFillRef   = useRef(null);
  const hitFlashRef   = useRef(null);
  const pausedRef     = useRef(paused);
  // Keep a live ref to sensitivity so the render loop always reads the latest value
  const sensitivityRef = useRef(sensitivity);
  const [locked, setLocked] = useState(false);

  const cfg = {
    mode:  mode  || 'classic',
    tgt:   targetCount || 3,
    tsz:   targetSize  || 0.55,
    dur:   duration    || GAME_DURATION,
  };

  useEffect(() => { pausedRef.current = paused; }, [paused]);
  // Sync sensitivity into the ref whenever the prop changes (no remount needed)
  useEffect(() => { sensitivityRef.current = sensitivity; }, [sensitivity]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let audioCtx = null;
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) {}

    // ── Scene ──
    const scene = new THREE.Scene();
    buildArena(scene);
    buildLights(scene);

    const W = wrap.offsetWidth || window.innerWidth;
    const H = wrap.offsetHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(90, W / H, 0.01, 300);
    camera.rotation.order = 'YXZ';
    camera.position.set(0, 1.72, 0);

    const gun = buildGun();
    camera.add(gun);
    scene.add(camera);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const cv = renderer.domElement;
    cv.style.position = 'absolute';
    cv.style.inset = '0';
    cv.style.width = '100%';
    cv.style.height = '100%';
    cv.style.display = 'block';
    wrap.insertBefore(cv, wrap.firstChild);

    const raycaster = new THREE.Raycaster();

    // Game state
    const S = {
      scene,
      cfg,
      targets: [],
      score: 0,
      shots: 0,
      hits: 0,
      misses: 0,
      streak: 0,
      bestStreak: 0,
      timeLeft: cfg.dur,
      startTime: 0,
      hasStarted: false,
      running: true,
      yaw: 0,
      pitch: 0,
    };

    // Accumulated raw mouse deltas (applied once per frame — prevents jerk)
    let rawDX = 0, rawDY = 0;

    refillTargets(S);

    // ── HUD helpers ──
    function updateHUD() {
      if (scoreRef.current)   scoreRef.current.textContent  = S.score.toLocaleString();
      if (streakRef.current)  streakRef.current.textContent = S.streak;
      if (hitsRef.current)    hitsRef.current.textContent   = S.hits;
      if (timerRef.current) {
        timerRef.current.textContent = S.timeLeft.toFixed(1);
        timerRef.current.style.color = S.timeLeft <= 10 ? '#ff4444' : '#0cf';
      }
      const acc = S.shots > 0 ? Math.round(S.hits / S.shots * 100) : 0;
      if (accRef.current) {
        accRef.current.textContent = acc + '%';
        accRef.current.style.color = acc >= 70 ? '#0f9' : acc < 35 ? '#f44' : '#0cf';
      }
      if (timeFillRef.current) {
        timeFillRef.current.style.width = (S.timeLeft / cfg.dur * 100) + '%';
        if (S.timeLeft <= 10) timeFillRef.current.style.background = 'linear-gradient(to right,#f44,#f80)';
      }
    }

    // ── Screen flash ──
    function doFlash(color, alpha) {
      const el = hitFlashRef.current;
      if (!el) return;
      el.style.background = color;
      el.style.opacity = alpha;
      clearTimeout(el._t);
      el._t = setTimeout(() => { if (el) el.style.opacity = 0; }, 90);
    }


    // ── Render loop ──
    let raf;
    let lastT = 0;

    function animate(now) {
      raf = requestAnimationFrame(animate);
      const dt = Math.min((now - lastT) / 1000, 0.1);
      lastT = now;

      if (pausedRef.current) {
        renderer.render(scene, camera);
        return;
      }

      // Apply accumulated mouse deltas ONCE per frame (no jerk)
      // Read sensitivity from the live ref so slider changes take effect instantly
      if (rawDX !== 0 || rawDY !== 0) {
        const s = sensitivityRef.current * 0.00065;
        S.yaw   -= rawDX * s;
        S.pitch -= rawDY * s;
        // Only clamp pitch so you can't flip upside-down
        const pitchLimit = Math.PI * 0.47;
        S.pitch = Math.max(-pitchLimit, Math.min(pitchLimit, S.pitch));
        camera.rotation.y = S.yaw;
        camera.rotation.x = S.pitch;
        rawDX = 0;
        rawDY = 0;
      }

      if (S.hasStarted && S.running) {
        S.timeLeft = Math.max(0, cfg.dur - (now - S.startTime) / 1000);
        updateHUD();
        if (S.timeLeft <= 0) {
          S.running = false;
          finish();
          return;
        }
      }

      animateTargets(S, camera);

      // Gun bob
      const elapsed = now / 1000;
      gun.position.x = 0.23 + Math.sin(elapsed * 1.8) * 0.003;
      gun.position.y = -0.22 + Math.sin(elapsed * 2.5) * 0.002;

      renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);

    // ── Game end ──
    function finish() {
      cancelAnimationFrame(raf);
      if (document.pointerLockElement) document.exitPointerLock();
      const acc = S.shots > 0 ? Math.round(S.hits / S.shots * 100) : 0;
      const pb = parseInt(localStorage.getItem('gs_pb') || '0', 10);
      const isPB = S.score > pb;
      if (isPB) localStorage.setItem('gs_pb', S.score);
      onEnd({
        score:      S.score,
        hits:       S.hits,
        misses:     S.misses,
        accuracy:   acc,
        tps:        (S.hits / cfg.dur).toFixed(2),
        bestStreak: S.bestStreak,
        pb:         isPB,
        prevBest:   pb,
      });
    }

    // ── Pointer lock ──
    function requestLock() { cv.requestPointerLock(); }

    // ── Click / shoot ──
    function onClick() {
      if (!document.pointerLockElement) { requestLock(); return; }
      if (!S.running || pausedRef.current) return;

      if (!S.hasStarted) {
        S.hasStarted = true;
        S.startTime = performance.now();
        if (timeFillRef.current) timeFillRef.current.style.background = 'linear-gradient(to right,#0cf,#0f9)';
      }

      S.shots++;
      camera.updateMatrixWorld();
      raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
      const meshes = S.targets.map(t => t.mesh);
      const hits = raycaster.intersectObjects(meshes, false);

      if (hits.length > 0) {
        const target = S.targets.find(t => t.mesh === hits[0].object);
        if (target) {
          S.hits++;
          S.streak++;
          S.bestStreak = Math.max(S.bestStreak, S.streak);
          S.score++;
          beep(audioCtx, 900, 500, 0.06, 0.35);
          removeTarget(S, target);
          // Refill immediately — synchronous so the next target is always visible
          refillTargets(S);
          updateHUD();
        }
      } else {
        S.misses++;
        S.streak = 0;
        // Only red flash on miss
        doFlash('#f44', 0.06);
        beep(audioCtx, 110, 55, 0.08, 0.10, 'sawtooth');
        updateHUD();
      }
    }

    // ── Mouse move (accumulate, not apply) ──
    function onMove(e) {
      if (!document.pointerLockElement || !S.running || pausedRef.current) return;
      // Clamp per-event delta to prevent OS acceleration spikes
      rawDX += Math.max(-50, Math.min(50, e.movementX));
      rawDY += Math.max(-50, Math.min(50, e.movementY));
    }

    // ── Pointer lock change ──
    function onLockChange() {
      const isLocked = !!document.pointerLockElement;
      setLocked(isLocked);
      if (!isLocked && S.running && onPause) onPause();
    }

    // ── ESC key ──
    function onKeyDown(e) {
      if (e.key === 'Escape' && S.running && onPause) onPause();
    }

    // ── Resize ──
    function onResize() {
      const w = wrap.offsetWidth;
      const h = wrap.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    wrap.addEventListener('click', onClick);
    document.addEventListener('mousemove', onMove);
    document.addEventListener('pointerlockchange', onLockChange);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('click', onClick);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('pointerlockchange', onLockChange);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      if (document.pointerLockElement) document.exitPointerLock();
      renderer.dispose();
      if (wrap.contains(cv)) wrap.removeChild(cv);
      try { audioCtx?.close(); } catch (_) {}
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={wrapRef} className={styles.gameWrapper}>
      {/* Canvas inserted by useEffect */}

      {/* Time bar */}
      <div className={styles.timebar}>
        <div ref={timeFillRef} className={styles.timefill} style={{ width: '100%' }} />
      </div>

      {/* HUD */}
      <div className={styles.hud}>
        <div className={styles.stat}>
          <div className={styles.statLabel2}>Score</div>
          <div ref={scoreRef} className={styles.statValue2}>0</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel2}>Streak</div>
          <div ref={streakRef} className={`${styles.statValue2} ${styles.statGreen}`}>0</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel2}>Time</div>
          <div ref={timerRef} className={styles.statValue2} style={{ color: '#0cf' }}>60.0</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel2}>Hits</div>
          <div ref={hitsRef} className={`${styles.statValue2} ${styles.statGreen}`}>0</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel2}>Accuracy</div>
          <div ref={accRef} className={styles.statValue2} style={{ color: '#0cf' }}>--%</div>
        </div>
      </div>

      {/* Crosshair — cyan like reference */}
      <svg
        className={styles.crosshair}
        width="30" height="30" viewBox="0 0 30 30"
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 10 }}
      >
        <line x1="15" y1="2"  x2="15" y2="11" stroke="#0cf" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="15" y1="19" x2="15" y2="28" stroke="#0cf" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2"  y1="15" x2="11" y2="15" stroke="#0cf" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="19" y1="15" x2="28" y2="15" stroke="#0cf" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="15" cy="15" r="1.6" fill="#0cf"/>
      </svg>

      {/* Hit flash overlay */}
      <div ref={hitFlashRef} className={styles.hitFlash} style={{ opacity: 0, transition: 'opacity 0.05s' }} />

      {/* Gear button */}
      <button className={styles.gearBtn} onClick={onPause}>⚙</button>

      {/* Hint */}
      <div className={styles.hintBar}>ESC — Pause</div>

      {/* Click-to-lock prompt */}
      {!locked && (
        <div className={styles.lockPrompt}>
          <span className={styles.lockIcon}>⊕</span>
          <div className={styles.lockPromptTitle}>CLICK TO PLAY</div>
          <div className={styles.lockPromptSub}>Click anywhere to capture mouse &amp; play</div>
        </div>
      )}
    </div>
  );
}
