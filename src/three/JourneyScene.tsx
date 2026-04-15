import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { ShaderMaterial, Color, InstancedMesh, Object3D } from "three";

/**
 * Scroll-driven vertical "pulse" — a gradient tube filling from bottom to top
 * as the user scrolls, with floating orbs whose density scales with progress.
 *
 * Rendered behind the DOM timeline; `progress` is fed from ScrollTrigger in the
 * parent section so the shader stays perfectly locked to scroll position.
 */

type Props = { progress: number };

const PARTICLES = 90;

export default function JourneyScene({ progress }: Props) {
  const matRef = useRef<ShaderMaterial>(null);
  const meshRef = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uColorLow: { value: new Color("#085946") },
      uColorHigh: { value: new Color("#CFE7D8") },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uProgress.value = progress;
    uniforms.uTime.value = state.clock.elapsedTime;
    if (matRef.current) matRef.current.needsUpdate = true;

    if (meshRef.current) {
      for (let i = 0; i < PARTICLES; i++) {
        const seed = i * 0.618;
        const y = ((seed + state.clock.elapsedTime * 0.04) % 1) * 6 - 3;
        const x = Math.sin(seed * 12 + state.clock.elapsedTime * 0.3) * 1.6;
        const z = Math.cos(seed * 8) * 0.8 - 0.4;
        const scale = 0.04 + (Math.sin(seed * 20) * 0.5 + 0.5) * 0.06;
        const lit = y / 3 < (progress * 2 - 1);
        dummy.position.set(x, y, z);
        dummy.scale.setScalar(lit ? scale * 1.4 : scale * 0.6);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[2, 4, 3]} intensity={0.8} />

      {/* Gradient tube — vertical plane with shader that fills from bottom as progress grows */}
      <mesh position={[0, 0, -0.5]}>
        <planeGeometry args={[1.4, 6.5, 1, 32]} />
        <shaderMaterial
          ref={matRef}
          uniforms={uniforms}
          transparent
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </mesh>

      {/* Floating orbs — instanced for perf, lit segment grows with scroll */}
      <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLES]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial color="#0B6B53" emissive="#1E8A61" emissiveIntensity={0.6} roughness={0.4} />
      </instancedMesh>
    </>
  );
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform vec3 uColorLow;
  uniform vec3 uColorHigh;
  varying vec2 vUv;

  void main() {
    // distance from vertical center -> soft edge
    float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);

    // fill from bottom to top: vUv.y 0..1, progress 0..1
    float fillThreshold = uProgress;
    float fillSoft = smoothstep(fillThreshold - 0.04, fillThreshold + 0.04, vUv.y);
    float filled = 1.0 - fillSoft;  // below threshold = filled

    // gentle moving gradient inside the filled zone
    float shimmer = sin(vUv.y * 20.0 + uTime * 1.2) * 0.04;
    vec3 base = mix(uColorLow, uColorHigh, vUv.y + shimmer);

    float alpha = edge * (0.18 + 0.55 * filled);
    gl_FragColor = vec4(base, alpha);
  }
`;
