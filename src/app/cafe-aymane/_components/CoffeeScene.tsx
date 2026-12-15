"use client";

/* eslint-disable react-hooks/immutability --
   Three.js : les buffers (positions, matrices, uniforms) sont modifiés à chaque image
   dans useFrame, hors du rendu React. C'est le fonctionnement normal de React Three Fiber. */

/**
 * Scène 3D du hero : des grains de café arrivent des deux côtés, se rassemblent
 * autour de la tasse, puis — selon la progression du scroll (0 → 1) — se brisent
 * en mouture, deviennent un filet de café qui remplit la tasse, et la vapeur monte.
 * Tout est piloté par `progress.current` : remonter la page rejoue l'animation à l'envers.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type ProgressRef = { current: number };

/* ------------------------------------------------------------------ */
/* Constantes et petites fonctions                                     */
/* ------------------------------------------------------------------ */

const STREAM_TOP = 2.55; // point où la mouture se rassemble et d'où coule le café
const CUP_LIP = 1.0;
const BEAN_SIZE = 0.115;
const INTRO_SECONDS = 2.4;

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x: number, a: number, b: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// Rayon intérieur de la tasse selon la hauteur (pour le niveau du café).
const INNER: [number, number][] = [
  [0.08, 0.47],
  [0.3, 0.57],
  [0.7, 0.7],
  [1.0, 0.8],
];
function innerRadius(h: number) {
  if (h <= INNER[0][0]) return INNER[0][1];
  for (let i = 1; i < INNER.length; i++) {
    const [h1, r1] = INNER[i];
    const [h0, r0] = INNER[i - 1];
    if (h <= h1) return r0 + ((h - h0) / (h1 - h0)) * (r1 - r0);
  }
  return INNER[INNER.length - 1][1];
}
const levelFor = (p: number) => 0.1 + 0.76 * smooth(p, 0.5, 0.88);

// Générateur pseudo-aléatoire déterministe (même scène à chaque chargement).
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Géométries et textures                                              */
/* ------------------------------------------------------------------ */

function makeBeanGeometry() {
  const g = new THREE.SphereGeometry(1, 32, 20);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let x = v.x * 0.64;
    const y = v.y;
    let z = v.z * 0.5;
    if (z > 0) {
      // Face plate et sillon central en léger S, comme un vrai grain.
      z *= 0.72;
      const cx = 0.07 * Math.sin(y * 2.6);
      const d = x - cx;
      z -= 0.2 * Math.exp(-(d * d) / 0.006) * Math.sqrt(Math.max(0, 1 - y * y));
    }
    x *= 1 + 0.04 * y; // légère asymétrie
    pos.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
}

function makeCupGeometry() {
  const pts = [
    [0, 0],
    [0.46, 0],
    [0.52, 0.02],
    [0.55, 0.06],
    [0.61, 0.3],
    [0.74, 0.7],
    [0.84, 0.98],
    [0.85, 1.0],
    [0.835, 1.012],
    [0.81, 1.0],
    [0.7, 0.7],
    [0.57, 0.3],
    [0.47, 0.09],
    [0, 0.08],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(pts, 96);
}

function makeSaucerGeometry() {
  const pts = [
    [0, 0],
    [0.9, 0],
    [1.15, 0.04],
    [1.38, 0.13],
    [1.4, 0.15],
    [1.37, 0.155],
    [1.14, 0.08],
    [0.9, 0.05],
    [0, 0.05],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(pts, 96);
}

function makeRadialTexture(stops: [number, string][], size = 128) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) g.addColorStop(o, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ */
/* Caméra : cadre la tasse et le nuage de grains quelle que soit la taille */
/* ------------------------------------------------------------------ */

function CameraRig() {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(1, size.height);
    const half = THREE.MathUtils.degToRad(cam.fov / 2);
    const distW = 2.35 / (Math.tan(half) * aspect);
    const distH = 2.55 / Math.tan(half);
    const dist = Math.max(distW, distH);
    const target = new THREE.Vector3(0, 1.15, 0);
    cam.position.set(0, target.y + dist * 0.32, dist);
    cam.lookAt(target);
    cam.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.28;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

/* ------------------------------------------------------------------ */
/* La scène                                                            */
/* ------------------------------------------------------------------ */

function Scene({ progress, beanCount, grainsPerBean }: { progress: ProgressRef; beanCount: number; grainsPerBean: number }) {
  const beans = useRef<THREE.InstancedMesh>(null);
  const powder = useRef<THREE.Points>(null);
  const stream = useRef<THREE.Mesh>(null);
  const liquid = useRef<THREE.Mesh>(null);
  const steam = useRef<THREE.Points>(null);
  const cup = useRef<THREE.Group>(null);
  const startAt = useRef<number | null>(null);

  const geo = useMemo(
    () => ({
      bean: makeBeanGeometry(),
      cup: makeCupGeometry(),
      saucer: makeSaucerGeometry(),
      handle: new THREE.TorusGeometry(0.25, 0.055, 18, 48, Math.PI * 1.25),
      stream: new THREE.CylinderGeometry(1, 0.85, 1, 20, 1, true).translate(0, -0.5, 0),
      liquid: new THREE.CircleGeometry(1, 64).rotateX(-Math.PI / 2),
    }),
    [],
  );

  const tex = useMemo(
    () => ({
      dot: makeRadialTexture([
        [0, "rgba(255,255,255,1)"],
        [0.45, "rgba(255,255,255,0.85)"],
        [1, "rgba(255,255,255,0)"],
      ]),
      crema: makeRadialTexture(
        [
          [0, "#2a1208"],
          [0.55, "#4a2512"],
          [0.85, "#8a5a32"],
          [1, "#b07a45"],
        ],
        256,
      ),
    }),
    [],
  );

  // Données fixes de chaque grain et de chaque particule de mouture.
  const data = useMemo(() => {
    const r = rng(7);
    const golden = Math.PI * (3 - Math.sqrt(5));
    const start = new Float32Array(beanCount * 3);
    const target = new Float32Array(beanCount * 3);
    const spinAxis: THREE.Vector3[] = [];
    const spinSpeed = new Float32Array(beanCount);
    const delay = new Float32Array(beanCount);
    const phase = new Float32Array(beanCount);
    for (let i = 0; i < beanCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      start[i * 3] = side * (4.2 + r() * 2.5);
      start[i * 3 + 1] = -0.6 + r() * 3.6;
      start[i * 3 + 2] = -1.2 + r() * 2.4;
      // Nuage autour de la tasse : anneau incliné, sans traverser la porcelaine.
      const a = i * golden;
      const rad = 1.35 + r() * 0.7;
      target[i * 3] = Math.cos(a) * rad;
      target[i * 3 + 1] = 0.45 + r() * 2.0;
      target[i * 3 + 2] = Math.sin(a) * rad * 0.62;
      spinAxis.push(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize());
      spinSpeed[i] = 0.6 + r() * 1.6;
      delay[i] = r() * 0.6;
      phase[i] = r() * Math.PI * 2;
    }

    const grains = beanCount * grainsPerBean;
    const owner = new Uint16Array(grains);
    const jitter = new Float32Array(grains * 3);
    const burst = new Float32Array(grains * 3);
    const gDelay = new Float32Array(grains);
    for (let i = 0; i < grains; i++) {
      owner[i] = i % beanCount;
      jitter[i * 3] = (r() - 0.5) * 0.12;
      jitter[i * 3 + 1] = (r() - 0.5) * 0.16;
      jitter[i * 3 + 2] = (r() - 0.5) * 0.1;
      const d = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(0.15 + r() * 0.3);
      burst[i * 3] = d.x;
      burst[i * 3 + 1] = d.y;
      burst[i * 3 + 2] = d.z;
      gDelay[i] = r();
    }

    const steamCount = 36;
    const sPhase = new Float32Array(steamCount);
    const sOff = new Float32Array(steamCount * 2);
    for (let i = 0; i < steamCount; i++) {
      sPhase[i] = r();
      sOff[i * 2] = (r() - 0.5) * 0.5;
      sOff[i * 2 + 1] = (r() - 0.5) * 0.35;
    }

    return { start, target, spinAxis, spinSpeed, delay, phase, grains, owner, jitter, burst, gDelay, steamCount, sPhase, sOff };
  }, [beanCount, grainsPerBean]);

  const beanPos = useMemo(() => new Float32Array(beanCount * 3), [beanCount]);
  const powderPositions = useMemo(() => new Float32Array(data.grains * 3), [data.grains]);
  const steamPositions = useMemo(() => new Float32Array(data.steamCount * 3), [data.steamCount]);
  const steamAlpha = useMemo(() => new Float32Array(data.steamCount), [data.steamCount]);
  const steamSize = useMemo(() => new Float32Array(data.steamCount), [data.steamCount]);

  // Couleurs légèrement différentes d'un grain à l'autre (réappliquées si le mesh est recréé).
  const colored = useRef<THREE.InstancedMesh | null>(null);
  const paintBeans = (mesh: THREE.InstancedMesh) => {
    const r = rng(11);
    const dark = new THREE.Color("#24120a");
    const light = new THREE.Color("#4d2b15");
    const c = new THREE.Color();
    for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, c.copy(dark).lerp(light, r()));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    colored.current = mesh;
  };

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      Object.values(tex).forEach((t) => t.dispose());
    },
    [geo, tex],
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (startAt.current === null) startAt.current = time;
    const t = time - startAt.current;
    const p = clamp01(progress.current);

    /* ---- 1. Grains : entrée (temps) puis brisure (scroll) ---- */
    const mesh = beans.current!;
    if (colored.current !== mesh) paintBeans(mesh);
    const crush = smooth(p, 0.03, 0.22);
    const scale = BEAN_SIZE * (1 - crush);
    const orbit = t * 0.12;
    for (let i = 0; i < beanCount; i++) {
      const k = easeOutCubic(clamp01((t - data.delay[i]) / (INTRO_SECONDS - 0.6)));
      const i3 = i * 3;
      // Cible qui tourne doucement autour de la tasse.
      const tx = data.target[i3];
      const tz = data.target[i3 + 2];
      const ca = Math.cos(orbit);
      const sa = Math.sin(orbit);
      const ox = tx * ca - tz * sa;
      const oz = tx * sa + tz * ca;
      const oy = data.target[i3 + 1] + Math.sin(t * 0.9 + data.phase[i]) * 0.06;
      const x = data.start[i3] + (ox - data.start[i3]) * k;
      const y = data.start[i3 + 1] + (oy - data.start[i3 + 1]) * k + Math.sin(Math.PI * k) * 0.6;
      const z = data.start[i3 + 2] + (oz - data.start[i3 + 2]) * k;
      beanPos[i3] = x;
      beanPos[i3 + 1] = y;
      beanPos[i3 + 2] = z;

      dummy.position.set(x, y, z);
      // Rotation rapide pendant le vol, qui ralentit à l'arrivée ; tremblement avant la brisure.
      const spin = data.spinSpeed[i] * (t * 0.35 + (1 - k) * 3) + data.phase[i];
      q.setFromAxisAngle(data.spinAxis[i], spin);
      dummy.quaternion.copy(q);
      if (crush > 0 && crush < 1) {
        dummy.position.x += Math.sin(time * 60 + i) * 0.01 * crush;
      }
      dummy.scale.setScalar(Math.max(scale, 0.0001));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.visible = crush < 1;

    /* ---- 2. Mouture : éclat puis spirale vers le filet ---- */
    const pts = powder.current!;
    const burstT = smooth(p, 0.04, 0.24);
    const powderFade = burstT * (1 - smooth(p, 0.62, 0.72));
    pts.visible = powderFade > 0.001;
    if (pts.visible) {
      for (let i = 0; i < data.grains; i++) {
        const i3 = i * 3;
        const b3 = data.owner[i] * 3;
        const bx = beanPos[b3] + data.jitter[i3] + data.burst[i3] * burstT;
        const by = beanPos[b3 + 1] + data.jitter[i3 + 1] + data.burst[i3 + 1] * burstT;
        const bz = beanPos[b3 + 2] + data.jitter[i3 + 2] + data.burst[i3 + 2] * burstT;
        const d = data.gDelay[i] * 0.18;
        const g = smooth(p, 0.22 + d, 0.5 + d);
        const ang = g * 2.6;
        const rx = bx;
        const ry = by - STREAM_TOP;
        const rz = bz;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const shrink = 1 - g;
        powderPositions[i3] = (rx * c - rz * s) * shrink;
        powderPositions[i3 + 1] = STREAM_TOP + ry * shrink;
        powderPositions[i3 + 2] = (rx * s + rz * c) * shrink;
      }
      const attr = pts.geometry.attributes.position as THREE.BufferAttribute;
      attr.needsUpdate = true;
      (pts.material as THREE.PointsMaterial).opacity = powderFade;
    }

    /* ---- 3. Filet de café et niveau dans la tasse ---- */
    const level = levelFor(p);
    const fillY = level + 0.04; // la tasse repose sur la soucoupe (y = 0.04)
    const startT = smooth(p, 0.42, 0.52);
    const endT = smooth(p, 0.84, 0.93);
    const top = STREAM_TOP - (STREAM_TOP - fillY) * endT;
    const bottom = STREAM_TOP - (STREAM_TOP - fillY) * startT;
    const len = top - bottom;
    const st = stream.current!;
    st.visible = len > 0.002;
    if (st.visible) {
      const r = 0.05 * (1 - 0.45 * endT) * (0.9 + 0.1 * Math.sin(time * 9));
      st.position.set(Math.sin(time * 7) * 0.004, top, 0);
      st.scale.set(r, len, r);
    }

    const lq = liquid.current!;
    lq.visible = p > 0.49;
    lq.position.y = fillY;
    lq.scale.setScalar(innerRadius(level) * 0.985);
    lq.rotation.y = time * 0.15;

    /* ---- 4. Vapeur ---- */
    const steamT = smooth(p, 0.86, 0.98);
    const sp = steam.current!;
    sp.visible = steamT > 0.001;
    if (sp.visible) {
      for (let i = 0; i < data.steamCount; i++) {
        const h = (time * 0.16 + data.sPhase[i]) % 1;
        const i3 = i * 3;
        steamPositions[i3] = data.sOff[i * 2] * (0.4 + h) + Math.sin(h * 5 + data.sPhase[i] * 9 + time * 0.6) * 0.18 * h;
        steamPositions[i3 + 1] = fillY + 0.08 + h * 1.9;
        steamPositions[i3 + 2] = data.sOff[i * 2 + 1] * (0.4 + h);
        steamAlpha[i] = steamT * Math.sin(Math.PI * h) * 0.3;
        steamSize[i] = 0.35 + h * 0.9;
      }
      const g = sp.geometry;
      (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (g.attributes.aAlpha as THREE.BufferAttribute).needsUpdate = true;
      (g.attributes.aSize as THREE.BufferAttribute).needsUpdate = true;
    }

    /* ---- La tasse tourne un peu avec le scroll ---- */
    if (cup.current) cup.current.rotation.y = -0.55 + p * 0.5 + Math.sin(t * 0.4) * 0.03;
  });

  const steamMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uColor: { value: new THREE.Color("#f3e9dc") }, uScale: { value: 1 } },
        vertexShader: /* glsl */ `
          attribute float aAlpha;
          attribute float aSize;
          varying float vAlpha;
          uniform float uScale;
          void main() {
            vAlpha = aAlpha;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * uScale / -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, d);
            gl_FragColor = vec4(uColor, a * a * vAlpha);
          }
        `,
      }),
    [],
  );

  const { size, viewport } = useThree();
  useEffect(() => {
    // Taille des volutes en pixels proportionnelle à la hauteur du canvas.
    steamMaterial.uniforms.uScale.value = size.height * viewport.dpr * 0.9;
  }, [size.height, viewport.dpr, steamMaterial]);
  useEffect(() => () => steamMaterial.dispose(), [steamMaterial]);

  return (
    <>
      <CameraRig />
      <Environment />

      <ambientLight intensity={0.18} color="#ffe2b8" />
      <directionalLight position={[3, 5, 4]} intensity={2.4} color="#ffd8a0" />
      <directionalLight position={[-4, 3, -3]} intensity={2.2} color="#c9a45c" />
      <pointLight position={[0, 0.6, 2.2]} intensity={5} distance={7} decay={2} color="#e3aa5c" />
      <pointLight position={[-2.5, 2.5, 1.5]} intensity={3} distance={8} decay={2} color="#ffcf8a" />

      {/* Grains (InstancedMesh : un seul appel de dessin pour tous) */}
      <instancedMesh ref={beans} args={[geo.bean, undefined, beanCount]} frustumCulled={false}>
        <meshPhysicalMaterial roughness={0.36} clearcoat={0.7} clearcoatRoughness={0.3} sheen={0.4} sheenColor="#c9a45c" />
      </instancedMesh>

      {/* Mouture */}
      <points ref={powder} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[powderPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          map={tex.dot}
          color="#8a5630"
          transparent
          depthWrite={false}
          sizeAttenuation
          opacity={0}
        />
      </points>

      {/* Filet de café */}
      <mesh ref={stream} geometry={geo.stream} visible={false}>
        <meshPhysicalMaterial color="#2b1408" roughness={0.12} clearcoat={1} side={THREE.DoubleSide} />
      </mesh>

      {/* Tasse et soucoupe */}
      <group ref={cup}>
        <mesh geometry={geo.saucer}>
          <meshPhysicalMaterial color="#efe5d8" roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.155, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.385, 0.008, 8, 120]} />
          <meshStandardMaterial color="#d6b06a" metalness={1} roughness={0.25} />
        </mesh>
        <group position={[0, 0.04, 0]}>
          <mesh geometry={geo.cup}>
            <meshPhysicalMaterial color="#f2e9dd" roughness={0.24} clearcoat={1} clearcoatRoughness={0.12} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, CUP_LIP + 0.012, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.8225, 0.011, 10, 120]} />
            <meshStandardMaterial color="#d6b06a" metalness={1} roughness={0.22} />
          </mesh>
          <mesh geometry={geo.handle} position={[0.78, 0.56, 0]} rotation={[0, 0, -Math.PI * 0.625]}>
            <meshPhysicalMaterial color="#f2e9dd" roughness={0.24} clearcoat={1} />
          </mesh>
        </group>
        <mesh ref={liquid} geometry={geo.liquid} visible={false}>
          <meshPhysicalMaterial map={tex.crema} roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>
      </group>

      {/* Vapeur */}
      <points ref={steam} material={steamMaterial} frustumCulled={false} visible={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[steamPositions, 3]} />
          <bufferAttribute attach="attributes-aAlpha" args={[steamAlpha, 1]} />
          <bufferAttribute attach="attributes-aSize" args={[steamSize, 1]} />
        </bufferGeometry>
      </points>
    </>
  );
}

export default function CoffeeScene({
  progress,
  compact,
  active,
}: {
  progress: ProgressRef;
  compact: boolean;
  active: boolean;
}) {
  return (
    <Canvas
      dpr={[1, compact ? 1.5 : 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 32, near: 0.1, far: 60 }}
      aria-hidden
    >
      <Scene progress={progress} beanCount={compact ? 44 : 90} grainsPerBean={compact ? 26 : 40} />
    </Canvas>
  );
}
