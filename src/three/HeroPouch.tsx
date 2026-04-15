import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  RoundedBox,
  useTexture,
} from "@react-three/drei";
import {
  CanvasTexture,
  Group,
  Mesh,
  SRGBColorSpace,
  type Texture,
} from "three";
import { asset } from "@/lib/asset";

/**
 * True 3D stand-up pouch:
 *  - RoundedBox body (real volume; brand-green sides visible during rotation)
 *  - Label printed directly onto front/back faces (pre-processed alpha via canvas)
 *  - Darker crimp seal band at the top for authenticity
 *  - Ground contact shadow, rim+key lighting, continuous Y rotation
 */
export default function HeroPouch() {
  const group = useRef<Group>(null);
  const halo = useRef<Mesh>(null);

  const rawLabel = useTexture(asset("assets/pouch-clean.webp"));

  // Bake luminance→alpha into a canvas texture so the label drops its
  // white surround while preserving the cream tones of the pouch graphics.
  const labelTex: Texture = useMemo(() => {
    const img = rawLabel.image as HTMLImageElement | undefined;
    if (!img || !img.width) return rawLabel;

    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || img.width;
    canvas.height = img.naturalHeight || img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return rawLabel;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = data.data;

    for (let i = 0; i < d.length; i += 4) {
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      // Knock out only the near-white background; preserve cream tones.
      if (lum > 0.985) d[i + 3] = 0;
      else if (lum > 0.93) d[i + 3] = Math.round((1 - (lum - 0.93) / 0.055) * 255);
    }
    ctx.putImageData(data, 0, 0);

    const tex = new CanvasTexture(canvas);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }, [rawLabel]);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.5;
    if (halo.current) {
      const t = state.clock.elapsedTime;
      const s = 1 + Math.sin(t * 0.7) * 0.025;
      halo.current.scale.set(s, s, 1);
    }
  });

  return (
    <>
      {/* Key + fill + rim — mimics studio lighting a real pouch would get */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 4]} intensity={1.25} />
      <directionalLight position={[-4, 2, -3]} intensity={0.45} color="#CFE7D8" />
      <pointLight position={[0, -2, 4]} intensity={0.3} color="#F4EEDE" />

      {/* Soft halo backdrop */}
      <mesh ref={halo} position={[0, 0, -1.2]}>
        <circleGeometry args={[1.9, 64]} />
        <meshBasicMaterial color="#EAE0C5" transparent opacity={0.55} />
      </mesh>

      <Float speed={0.9} rotationIntensity={0.04} floatIntensity={0.18}>
        <group ref={group}>
          {/* ── Body ── real volume, brand-green sides visible on rotation */}
          <RoundedBox args={[1.5, 1.98, 0.34]} radius={0.06} smoothness={6} castShadow>
            <meshStandardMaterial
              color="#0B6B53"
              roughness={0.55}
              metalness={0.04}
            />
          </RoundedBox>

          {/* ── Front label ── printed onto the body, lit like the body */}
          <mesh position={[0, 0, 0.1705]}>
            <planeGeometry args={[1.44, 1.92]} />
            <meshStandardMaterial
              map={labelTex}
              transparent
              alphaTest={0.02}
              roughness={0.5}
              metalness={0.02}
            />
          </mesh>

          {/* ── Back label ── mirrored so the pouch reads from any angle */}
          <mesh position={[0, 0, -0.1705]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.44, 1.92]} />
            <meshStandardMaterial
              map={labelTex}
              transparent
              alphaTest={0.02}
              roughness={0.5}
              metalness={0.02}
            />
          </mesh>

          {/* ── Top crimp seal ── darker band for authenticity */}
          <RoundedBox
            args={[1.52, 0.085, 0.355]}
            radius={0.02}
            smoothness={4}
            position={[0, 1.01, 0]}
            castShadow
          >
            <meshStandardMaterial color="#083E2E" roughness={0.75} metalness={0.05} />
          </RoundedBox>
        </group>
      </Float>

      {/* Ground contact shadow — grounds the pouch in the scene */}
      <ContactShadows
        position={[0, -1.15, 0]}
        opacity={0.38}
        scale={5}
        blur={2.4}
        far={2}
      />

      <Environment preset="apartment" environmentIntensity={0.45} />
    </>
  );
}
