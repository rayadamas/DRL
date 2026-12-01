"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion, useScrollNight } from "@/lib/hooks";
import { sceneSignal } from "@/lib/scene-signal";

const SPHERE_RADIUS = 2.5;
const CAMERA_Z = 5;

type NightRef = React.MutableRefObject<number>;

const palette = {
  duskBg: new THREE.Color("#1A0F0A"),
  nightBg: new THREE.Color("#07060B"),
  // Back (far, palest) to front (near, deepest) dune.
  dusk: ["#F2C894", "#E0A15E", "#C8693A", "#8E3B22"].map(
    (hex) => new THREE.Color(hex),
  ),
  night: ["#5A2E1A", "#4A2618", "#3A1E14", "#2A150E"].map(
    (hex) => new THREE.Color(hex),
  ),
};

const STAR_TINTS = [
  { weight: 0.75, color: new THREE.Color(1.0, 0.96, 0.9) },
  { weight: 0.15, color: new THREE.Color(0.8, 0.88, 1.0) },
  { weight: 0.1, color: new THREE.Color(1.0, 0.82, 0.6) },
];

const duneVertexShader = `
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const duneFragmentShader = `
  uniform float uTime;
  uniform float uNight;
  uniform float uDunes;
  uniform vec2 uResolution;
  uniform vec3 uDuskBg;
  uniform vec3 uNightBg;
  uniform vec3 uDusk[4];
  uniform vec3 uNightCol[4];

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 s = gl_FragCoord.xy / uResolution;
    float t = uTime;

    vec3 bg = mix(uDuskBg, uNightBg, uNight);

    float glow = exp(-pow((s.y - 0.4) * 3.0, 2.0));
    vec3 glowCol = mix(uDusk[0] * 0.55, uNightCol[0] * 0.5, uNight);
    vec3 color = bg + glowCol * glow * mix(0.32, 0.1, uNight) * uDunes;

    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float x = s.x * (1.4 + fi * 0.45);
      float crest = 0.44 - fi * 0.11
        + 0.05 * sin(x * 2.3 + fi * 1.9 + t * 0.05 * (1.0 + fi * 0.3))
        + 0.022 * sin(x * 5.1 - t * 0.08 + fi * 2.7)
        + (noise(vec2(x * 3.0 + t * 0.03, fi * 4.0)) - 0.5) * 0.03;

      float below = smoothstep(crest + 0.004, crest - 0.004, s.y);
      float lit = 1.0 - clamp((crest - s.y) / 0.2, 0.0, 1.0);

      vec3 duneCol = mix(uDusk[i], uNightCol[i], uNight);
      vec3 body = mix(bg, duneCol, 0.2 + 0.6 * lit * lit);

      float wind = sin(s.x * 9.0 + s.y * 22.0 - t * 0.35 + fi * 3.0
        + noise(s * 6.0 + t * 0.08) * 2.0);
      body += duneCol * pow(0.5 + 0.5 * wind, 6.0) * 0.12 * lit;

      color = mix(color, body, below * 0.32 * uDunes);
    }

    // Keep the centered content column readable over the warmest areas.
    float column = exp(-pow((s.x - 0.5) * 2.4, 2.0));
    color *= 1.0 - 0.3 * column;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const starVertexShader = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aRate;
  attribute vec3 aTint;

  uniform float uTime;
  uniform float uNight;
  uniform float uPixelRatio;
  uniform float uBaseSize;
  uniform float uTwinkle;

  varying float vAlpha;
  varying vec3 vTint;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float depth = -mvPosition.z;

    float t = uTime * aRate + aPhase;
    float twinkle = 0.6 + 0.25 * sin(t) + 0.15 * sin(t * 2.7 + aPhase * 3.0);
    float glint = pow(max(0.0, sin(uTime * 0.35 * aRate + aPhase * 7.0)), 60.0);
    float flicker = mix(1.0, twinkle, uTwinkle) + glint * uTwinkle * 1.2;

    float farSide = clamp((depth - 2.5) / 5.0, 0.0, 1.0);
    vAlpha = flicker * mix(0.5, 1.0, uNight) * mix(1.0, 0.45, farSide);
    vTint = aTint;

    // Depth is floored so stars the camera flies past do not balloon.
    gl_PointSize = uBaseSize * aSize * uPixelRatio
      * (1.0 + 0.3 * (flicker - 1.0)) * (5.0 / max(depth, 1.2));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const starFragmentShader = `
  varying float vAlpha;
  varying vec3 vTint;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float core = smoothstep(0.35, 0.0, d);
    float halo = exp(-d * d * 6.0) * 0.6;
    float alpha = (core + halo) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vTint * (core * 1.2 + halo), alpha);
  }
`;

function pickTint() {
  let roll = Math.random();
  for (const tint of STAR_TINTS) {
    if (roll < tint.weight) return tint.color;
    roll -= tint.weight;
  }
  return STAR_TINTS[0].color;
}

function StarGlobe({
  mouse,
  night,
  starCount,
  drift,
  reducedMotion,
}: {
  mouse: React.RefObject<{ x: number; y: number }>;
  night: NightRef;
  starCount: number;
  drift: boolean;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const attributes = useMemo(() => {
    const position = new Float32Array(starCount * 3);
    const size = new Float32Array(starCount);
    const phase = new Float32Array(starCount);
    const rate = new Float32Array(starCount);
    const tint = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = SPHERE_RADIUS * (0.95 + Math.random() * 0.1);

      position[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      position[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      position[i * 3 + 2] = r * Math.cos(phi);

      // Mostly fine points with a small tail of clearly bright stars.
      size[i] = 0.8 + Math.pow(Math.random(), 6) * 3.5;
      phase[i] = Math.random() * Math.PI * 2;
      rate[i] = 0.6 + Math.random() * 1.8;

      const color = pickTint();
      tint[i * 3] = color.r;
      tint[i * 3 + 1] = color.g;
      tint[i * 3 + 2] = color.b;
    }

    return { position, size, phase, rate, tint };
  }, [starCount]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uNight: { value: 0 },
      uPixelRatio: { value: 1 },
      uBaseSize: { value: 2.8 },
      uTwinkle: { value: 1 },
    }),
    [],
  );

  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;

    const material = points.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uNight.value = night.current;
    material.uniforms.uPixelRatio.value = state.viewport.dpr;
    material.uniforms.uTwinkle.value = reducedMotion ? 0 : 1;
    material.uniforms.uBaseSize.value = 2.8 * (1 + sceneSignal.warp * 0.4);

    const targetScale = sceneSignal.globeScale;
    points.scale.setScalar(
      points.scale.x + (targetScale - points.scale.x) * 0.04,
    );

    if (drift) {
      const t = state.clock.elapsedTime * 0.15;
      targetRotation.current.x = Math.sin(t) * 0.12;
      targetRotation.current.y = Math.cos(t * 0.8) * 0.18;
    } else if (mouse.current) {
      targetRotation.current.x = mouse.current.y * 0.3;
      targetRotation.current.y = mouse.current.x * 0.3;
    }

    points.rotation.x +=
      (targetRotation.current.x - points.rotation.x) * 0.02;
    points.rotation.y +=
      (targetRotation.current.y - points.rotation.y) * 0.02;
    points.rotation.y += reducedMotion ? 0.0003 : 0.001;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[attributes.position, 3]}
        />
        <bufferAttribute attach="attributes-aSize" args={[attributes.size, 1]} />
        <bufferAttribute
          attach="attributes-aPhase"
          args={[attributes.phase, 1]}
        />
        <bufferAttribute attach="attributes-aRate" args={[attributes.rate, 1]} />
        <bufferAttribute attach="attributes-aTint" args={[attributes.tint, 3]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={starVertexShader}
        fragmentShader={starFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function DuneSky({
  night,
  reducedMotion,
}: {
  night: NightRef;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uNight: { value: 0 },
      uDunes: { value: 1 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uDuskBg: { value: palette.duskBg.clone() },
      uNightBg: { value: palette.nightBg.clone() },
      uDusk: { value: palette.dusk.map((c) => c.clone()) },
      uNightCol: { value: palette.night.map((c) => c.clone()) },
    }),
    [],
  );

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const material = mesh.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = reducedMotion
      ? 0
      : state.clock.elapsedTime;
    material.uniforms.uNight.value = night.current;
    material.uniforms.uDunes.value +=
      (sceneSignal.dunes - material.uniforms.uDunes.value) * 0.03;
    material.uniforms.uResolution.value.set(
      state.size.width * state.viewport.dpr,
      state.size.height * state.viewport.dpr,
    );
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[24, 12, 1, 1]} />
      <shaderMaterial
        vertexShader={duneVertexShader}
        fragmentShader={duneFragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

const SPICE_TINTS = ["#F2C894", "#E0A15E", "#C8693A"].map(
  (hex) => new THREE.Color(hex),
);
const SPICE_BOX = { x: 7, y: 4.5, zNear: 3.5, zFar: -3 };

const spiceVertexShader = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aBright;
  attribute vec3 aTint;

  uniform float uTime;
  uniform float uWarp;
  uniform float uPixelRatio;
  uniform float uOpacity;

  varying float vAlpha;
  varying vec3 vTint;

  void main() {
    vec3 p = position;
    float t = uTime;

    // Wind carries the dust sideways and slowly upward, wrapping at the box edges.
    p.x = mod(p.x + t * 0.12 * aSpeed + ${SPICE_BOX.x.toFixed(1)}, ${(SPICE_BOX.x * 2).toFixed(1)}) - ${SPICE_BOX.x.toFixed(1)};
    p.y = mod(p.y + t * 0.035 * aSpeed + ${SPICE_BOX.y.toFixed(1)}, ${(SPICE_BOX.y * 2).toFixed(1)}) - ${SPICE_BOX.y.toFixed(1)};
    p.x += sin(p.y * 0.8 + t * 0.3 + aPhase) * 0.25;
    p.y += sin(t * 0.2 + aPhase) * 0.15;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    float depth = max(-mvPosition.z, 0.8);

    float shimmer = 0.75 + 0.25 * sin(t * 1.3 * aSpeed + aPhase * 5.0);
    vAlpha = (0.18 + 0.32 * aBright) * shimmer * uOpacity;
    vTint = aTint;

    gl_PointSize = 9.0 * aSize * uPixelRatio * (4.0 / depth) * (1.0 + uWarp * 0.6);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const spiceFragmentShader = `
  uniform vec2 uResolution;

  varying float vAlpha;
  varying vec3 vTint;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float soft = exp(-d * d * 4.0);

    // Thin the dust behind the centered content column.
    vec2 s = gl_FragCoord.xy / uResolution;
    float column = exp(-pow((s.x - 0.5) * 2.4, 2.0));

    float alpha = soft * vAlpha * (1.0 - 0.6 * column);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(vTint * soft, alpha);
  }
`;

function SpiceDust({
  mouse,
  count,
  reducedMotion,
}: {
  mouse: React.RefObject<{ x: number; y: number }>;
  count: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const attributes = useMemo(() => {
    const position = new Float32Array(count * 3);
    const size = new Float32Array(count);
    const phase = new Float32Array(count);
    const speed = new Float32Array(count);
    const bright = new Float32Array(count);
    const tint = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      position[i * 3] = (Math.random() * 2 - 1) * SPICE_BOX.x;
      position[i * 3 + 1] = (Math.random() * 2 - 1) * SPICE_BOX.y;
      position[i * 3 + 2] =
        SPICE_BOX.zFar + Math.random() * (SPICE_BOX.zNear - SPICE_BOX.zFar);

      size[i] = 0.6 + Math.pow(Math.random(), 3) * 2.2;
      phase[i] = Math.random() * Math.PI * 2;
      speed[i] = 0.5 + Math.random();
      bright[i] = Math.random();

      const color = SPICE_TINTS[Math.floor(Math.random() * SPICE_TINTS.length)];
      tint[i * 3] = color.r;
      tint[i * 3 + 1] = color.g;
      tint[i * 3 + 2] = color.b;
    }

    return { position, size, phase, speed, bright, tint };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uWarp: { value: 0 },
      uPixelRatio: { value: 1 },
      uOpacity: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
    }),
    [],
  );

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;
    const u = (points.material as THREE.ShaderMaterial).uniforms;

    u.uOpacity.value += (sceneSignal.dust - u.uOpacity.value) * 0.03;
    points.visible = u.uOpacity.value > 0.005;
    if (!points.visible) return;

    u.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    u.uWarp.value = sceneSignal.warp;
    u.uPixelRatio.value = state.viewport.dpr;
    u.uResolution.value.set(
      state.size.width * state.viewport.dpr,
      state.size.height * state.viewport.dpr,
    );

    // Parallax opposite to the globe tilt for depth.
    if (mouse.current) {
      points.position.x += (-mouse.current.x * 0.35 - points.position.x) * 0.03;
      points.position.y += (-mouse.current.y * 0.25 - points.position.y) * 0.03;
    }
  });

  return (
    <points ref={pointsRef} visible={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[attributes.position, 3]}
        />
        <bufferAttribute attach="attributes-aSize" args={[attributes.size, 1]} />
        <bufferAttribute
          attach="attributes-aPhase"
          args={[attributes.phase, 1]}
        />
        <bufferAttribute
          attach="attributes-aSpeed"
          args={[attributes.speed, 1]}
        />
        <bufferAttribute
          attach="attributes-aBright"
          args={[attributes.bright, 1]}
        />
        <bufferAttribute attach="attributes-aTint" args={[attributes.tint, 3]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={spiceVertexShader}
        fragmentShader={spiceFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Pushes the camera into the globe while a chapter transition is under way. */
function CameraRig() {
  useFrame((state) => {
    const targetZ = CAMERA_Z - sceneSignal.warp * 1.8;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.12;
  });
  return null;
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Prefer the cheaper scene when the device or the visitor asks for less work. */
function preferLiteScene(reducedMotion: boolean) {
  if (reducedMotion) return true;
  if (window.matchMedia("(max-width: 768px), (pointer: coarse)").matches) {
    return true;
  }
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return true;
  if (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) {
    return true;
  }
  return false;
}

export default function GradientBackground() {
  const mouse = useRef({ x: 0, y: 0 });
  const night = useScrollNight();
  const reducedMotion = usePrefersReducedMotion();
  const [isLite, setIsLite] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setWebgl(supportsWebGL());
    const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const update = () => setIsLite(preferLiteScene(reducedMotion));
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    const handleVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    if (isLite) return;
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isLite]);

  return (
    <div className="fixed inset-0 -z-20" aria-hidden>
      <div className="dune-fallback absolute inset-0" />
      {webgl ? (
        <Canvas
          key={isLite ? "lite" : "full"}
          camera={{ position: [0, 0, CAMERA_Z], fov: 50 }}
          dpr={isLite ? [1, 1] : [1, 1.5]}
          frameloop={visible ? "always" : "never"}
          gl={{
            antialias: !isLite,
            alpha: false,
            stencil: false,
            powerPreference: isLite ? "low-power" : "high-performance",
          }}
          onCreated={() => setReady(true)}
          className={`transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
          style={{ position: "absolute", inset: 0 }}
        >
          <DuneSky night={night} reducedMotion={reducedMotion || isLite} />
          <StarGlobe
            mouse={mouse}
            night={night}
            starCount={isLite ? 700 : 2800}
            drift={isLite}
            reducedMotion={reducedMotion || isLite}
          />
          <SpiceDust
            mouse={mouse}
            count={isLite ? 220 : 800}
            reducedMotion={reducedMotion || isLite}
          />
          <CameraRig />
        </Canvas>
      ) : null}
    </div>
  );
}
