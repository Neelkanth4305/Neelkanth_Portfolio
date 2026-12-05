import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

function OrbitingPlanet({
  project,
  index,
  total,
  onSelect,
  hoveredId,
  setHoveredId,
  reducedMotion,
}) {
  const groupRef = useRef(null);
  const meshRef = useRef(null);
  const initialAngle = (index / total) * Math.PI * 2;
  const isHovered = hoveredId === project.id;

  useFrame((state, delta) => {
    const t = reducedMotion
      ? initialAngle
      : initialAngle + state.clock.elapsedTime * project.orbitSpeed;

    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(t) * project.orbitRadius;
      groupRef.current.position.z = Math.sin(t) * project.orbitRadius;
      groupRef.current.position.y = Math.sin(t * 2 + index) * 0.28;
    }

    if (meshRef.current) {
      if (!reducedMotion) {
        meshRef.current.rotation.y += Math.min(delta, 0.05) * 0.6;
      }
      const targetScale = isHovered ? 1.38 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.14
      );
    }
  });

  return (
    <>
      {/* Orbit path ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[project.orbitRadius - 0.014, project.orbitRadius + 0.014, 96]} />
        <meshBasicMaterial
          color={isHovered ? project.planetColor : '#94a3b8'}
          transparent
          opacity={isHovered ? 0.55 : 0.16}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Planet assembly */}
      <group ref={groupRef}>
        <Float
          speed={reducedMotion ? 0 : 1.6}
          rotationIntensity={0.2}
          floatIntensity={0.25}
        >
          <mesh
            ref={meshRef}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(project.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              setHoveredId((curr) => (curr === project.id ? null : curr));
              document.body.style.cursor = 'auto';
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
          >
            <sphereGeometry args={[project.planetSize, 32, 32]} />
            <meshStandardMaterial
              color={project.planetColor}
              emissive={project.planetColor}
              emissiveIntensity={isHovered ? 1.25 : 0.45}
              roughness={0.28}
              metalness={0.55}
            />

            {/* Atmospheric glow shell */}
            <mesh scale={1.28}>
              <sphereGeometry args={[project.planetSize, 24, 24]} />
              <meshBasicMaterial
                color={project.planetAccent}
                transparent
                opacity={isHovered ? 0.34 : 0.14}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>

            {/* Optional planetary ring */}
            {project.hasRing && (
              <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
                <torusGeometry args={[project.planetSize * 1.55, 0.025, 12, 64]} />
                <meshBasicMaterial
                  color={project.planetAccent}
                  transparent
                  opacity={isHovered ? 0.85 : 0.45}
                />
              </mesh>
            )}
          </mesh>
        </Float>

        {/* Floating Tooltip Card on Hover */}
        {isHovered && (
          <Html distanceFactor={11} position={[0, project.planetSize + 0.65, 0]} center>
            <div className="pointer-events-none w-56 rounded-xl border border-cyan-400/40 bg-[#080b1c]/90 p-3 text-left text-white shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                  {project.planetName}
                </span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                  {project.year}
                </span>
              </div>
              <p className="mt-1 font-display text-sm font-bold leading-snug text-white">
                {project.title}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">{project.subtitle}</p>
              <p className="mt-2 font-mono text-[10px] text-pink-300">
                Click planet to inspect →
              </p>
            </div>
          </Html>
        )}
      </group>
    </>
  );
}

function CentralStar({ reducedMotion }) {
  const starRef = useRef(null);
  useFrame((_, delta) => {
    if (!reducedMotion && starRef.current) {
      starRef.current.rotation.y += Math.min(delta, 0.05) * 0.25;
    }
  });

  return (
    <group>
      <mesh ref={starRef}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#7c3aed"
          emissiveIntensity={1.4}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
      <mesh scale={1.45}>
        <sphereGeometry args={[0.9, 24, 24]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function ProjectPlanetScene({ projects, onSelectProject, reducedMotion }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div
      className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-[#070917]/90 shadow-2xl dark:border-white/10 sm:h-[540px]"
      data-cursor
      data-cursor-label="Drag"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 8.2, 13.5], fov: 46 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.85} />
        <pointLight position={[0, 2, 0]} intensity={3.5} color="#22d3ee" />
        <pointLight position={[10, 8, 8]} intensity={2.0} color="#f472b6" />
        <Stars radius={45} depth={30} count={1600} factor={3.2} saturation={0.4} fade speed={0.5} />

        <CentralStar reducedMotion={reducedMotion} />

        {projects.map((project, index) => (
          <OrbitingPlanet
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
            onSelect={onSelectProject}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            reducedMotion={reducedMotion}
          />
        ))}

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 6}
          autoRotate={!reducedMotion && !hoveredId}
          autoRotateSpeed={0.35}
        />
      </Canvas>

      {/* HUD Legend overlay */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3">
        <div className="rounded-xl border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[11px] text-slate-300 backdrop-blur-md">
          Drag to orbit • Hover a planet for intel • Click to launch modal
        </div>
        <div className="pointer-events-auto flex flex-wrap gap-1.5">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onMouseEnter={() => setHoveredId(p.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectProject(p)}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md transition hover:border-cyan-400/60 hover:text-white"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: p.planetColor }}
              />
              <span>{p.planetName}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
