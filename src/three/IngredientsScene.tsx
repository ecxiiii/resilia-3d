import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Float, useTexture } from "@react-three/drei";
import { RepeatWrapping, Group } from "three";
import { asset } from "@/lib/asset";

type IngredientKey = "oregano" | "blackSeed" | "thymoquinone" | "carvacrol";

type Props = {
  /** 0–1 scroll progress driven by GSAP ScrollTrigger; fans cards outward. */
  progress: number;
  /** which card is emphasized (0–3) based on pointer / active DOM label */
  activeIndex?: number;
};

const LAYOUT: Array<{ key: IngredientKey; resting: [number, number, number]; target: [number, number, number]; tint: string }> = [
  { key: "oregano",      resting: [0, 0, 0], target: [-2.2,  0.6, 0],  tint: "#1E8A61" },
  { key: "blackSeed",    resting: [0, 0, 0], target: [-0.75, -0.4, 0], tint: "#3A3A3A" },
  { key: "thymoquinone", resting: [0, 0, 0], target: [ 0.75,  0.4, 0], tint: "#9FB56B" },
  { key: "carvacrol",    resting: [0, 0, 0], target: [ 2.2,  -0.6, 0], tint: "#C4A66A" },
];

export default function IngredientsScene({ progress, activeIndex = -1 }: Props) {
  const group = useRef<Group>(null);

  const textures = useTexture({
    oregano: asset("assets/ingredient-oregano.png"),
    blackSeed: asset("assets/ingredient-black-seed.png"),
    thymoquinone: asset("assets/ingredient-thymoquinone.png"),
    carvacrol: asset("assets/ingredient-carvacrol.png"),
  });

  // anisotropy for crisper texture on angled cards
  useMemo(() => {
    Object.values(textures).forEach((t) => {
      t.anisotropy = 8;
      t.wrapS = t.wrapT = RepeatWrapping;
    });
  }, [textures]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.2) * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 4, 5]} intensity={1.1} />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#CFE7D8" />

      <group ref={group}>
        {LAYOUT.map((item, i) => {
          const tex = textures[item.key];
          const [rx, ry, rz] = item.resting;
          const [tx, ty, tz] = item.target;
          // interpolate resting -> target by progress
          const px = rx + (tx - rx) * progress;
          const py = ry + (ty - ry) * progress;
          const pz = rz + (tz - rz) * progress;
          const focused = i === activeIndex;

          return (
            <Float
              key={item.key}
              speed={1.1 + i * 0.15}
              rotationIntensity={0.18}
              floatIntensity={0.35}
            >
              <group position={[px, py, pz]} scale={focused ? 1.12 : 1}>
                {/* Subtle colored halo behind each card */}
                <mesh position={[0, 0, -0.12]}>
                  <circleGeometry args={[1.0, 48]} />
                  <meshBasicMaterial color={item.tint} transparent opacity={focused ? 0.25 : 0.14} />
                </mesh>

                {/* Ingredient card — transparent PNG, double-sided */}
                <mesh>
                  <planeGeometry args={[1.5, 1.5]} />
                  <meshStandardMaterial
                    map={tex}
                    transparent
                    roughness={0.6}
                    metalness={0}
                    alphaTest={0.02}
                  />
                </mesh>
              </group>
            </Float>
          );
        })}
      </group>

      <Environment preset="apartment" environmentIntensity={0.45} />
    </>
  );
}
