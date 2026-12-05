import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const gradientVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const gradientFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uReducedMotion;
  uniform float uIsLight;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.82, 0.57, -0.57, 0.82);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.95;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t = uReducedMotion > 0.5 ? 0.0 : uTime * 0.09;

    // Gentle parallax + scroll drift
    vec2 p = uv * 1.85 + uMouse * 0.08 + vec2(0.0, -uScroll * 0.35);

    float n1 = fbm(p + vec2(t * 0.7, -t * 0.45));
    float n2 = fbm(p * 1.25 + n1 * 1.35 + vec2(-t * 0.4, t * 0.55));
    float mist = smoothstep(0.18, 0.88, n2);

    // Focus glow in the upper-right / center-right region like editorial studio lighting
    float focal = 1.0 - smoothstep(0.08, 0.92, distance(uv, vec2(0.62, 0.42)));

    if (uIsLight > 0.5) {
      vec3 baseLight = vec3(0.973, 0.980, 0.988);   // #f8fafc crisp alabaster
      vec3 cobaltMist = vec3(0.76, 0.81, 0.99);     // rich soft indigo
      vec3 skyMist = vec3(0.62, 0.87, 0.98);        // crisp ocean sky
      vec3 coralMist = vec3(0.97, 0.78, 0.89);      // warm rose highlight
      vec3 tint = mix(cobaltMist, skyMist, smoothstep(0.2, 0.8, n1));
      tint = mix(tint, coralMist, smoothstep(0.55, 0.95, n2) * 0.45);
      float heroFadeLight = 1.0 - smoothstep(0.08, 0.48, uScroll);
      vec3 col = mix(baseLight, tint, clamp(mist * (0.45 + focal * 0.85), 0.0, 0.9) * heroFadeLight);
      gl_FragColor = vec4(col, 1.0);
      return;
    }

    // Distinct Indigo / Electric Violet / Deep Cyan palette (non-green)
    vec3 abyss = vec3(0.019, 0.024, 0.059);       // #05060f
    vec3 deepIndigo = vec3(0.095, 0.075, 0.245);  // rich midnight indigo
    vec3 electricViolet = vec3(0.365, 0.165, 0.695);
    vec3 neonCyan = vec3(0.08, 0.52, 0.66);

    vec3 waveColor = mix(deepIndigo, electricViolet, smoothstep(0.25, 0.78, n1));
    waveColor = mix(waveColor, neonCyan, smoothstep(0.45, 0.92, n2) * 0.68);

    float intensity = clamp(mist * (0.45 + focal * 0.85), 0.0, 1.0);
    // Smoothly fade out as user scrolls past hero into solid #05060f
    float heroMask = 1.0 - smoothstep(0.05, 0.42, uScroll);
    vec3 finalColor = mix(abyss, waveColor, intensity * heroMask);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function MistyGradientMesh({ pointerRef, scrollProgressRef, reducedMotion, isLight }) {
  const materialRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
      uIsLight: { value: isLight ? 1.0 : 0.0 },
    }),
    [reducedMotion, isLight]
  );

  useFrame((state) => {
    if (!materialRef.current) return;
    const u = materialRef.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;
    u.uIsLight.value = isLight ? 1.0 : 0.0;
    u.uScroll.value = THREE.MathUtils.lerp(u.uScroll.value, scrollProgressRef.current || 0, 0.08);
    u.uMouse.value.lerp(new THREE.Vector2(pointerRef.current.x, pointerRef.current.y), 0.04);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={gradientVertexShader}
        fragmentShader={gradientFragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export default function GalaxyBackground({
  scrollProgressRef,
  isMobile,
  reducedMotion,
}) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        id="gradientCanvas"
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        orthographic
        camera={{ position: [0, 0, 1], left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 10 }}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      >
        <MistyGradientMesh
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
          isLight={false}
        />
      </Canvas>

      <div className="absolute inset-0 bg-[#05060f]/30" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, rgba(5, 6, 15, 0.78) 100%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[38vh] bg-gradient-to-b from-transparent to-[#05060f]" />
    </div>
  );
}
