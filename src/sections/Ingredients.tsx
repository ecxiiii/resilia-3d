import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import IngredientsScene from "@/three/IngredientsScene";

gsap.registerPlugin(ScrollTrigger);

const INGREDIENTS = [
  {
    name: "Oregano Oil",
    italic: "Origanum minutiflorum",
    body: "A 20:1 extract delivering the equivalent of 6,000 mg of fresh oregano per serving.",
  },
  {
    name: "Black Seed Oil",
    italic: "Nigella sativa",
    body: "200 mg per serving to support wellness and antioxidant defense against daily stressors.",
  },
  {
    name: "Thymoquinone (TQ)",
    italic: "Key compound of Nigella sativa",
    body: "Supports antioxidant activity and helps protect against everyday oxidative stress.",
  },
  {
    name: "Carvacrol",
    italic: "165 mg per serving",
    body: "Naturally occurring in oregano oil, supporting the body's natural defenses.",
  },
];

export default function Ingredients() {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 70%",
      end: "bottom 40%",
      scrub: true,
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => st.kill();
  }, []);

  return (
    <section
      id="ingredients"
      ref={root}
      className="relative py-[var(--space-section)]"
      style={{ background: "var(--color-canvas)" }}
    >
      <div className="container-x text-center mb-10">
        <span className="eyebrow">Clinically studied</span>
        <h2 className="font-display mt-3" style={{ fontSize: "var(--fs-4xl)" }}>
          4 Compounds for <em style={{ fontStyle: "italic" }}>Visible Results</em>
        </h2>
        <p
          className="max-w-xl mx-auto mt-4 text-[15px] leading-relaxed"
          style={{ color: "var(--color-ink-muted)" }}
        >
          When clean, plant-based ingredients meet clinical potency, the results speak for themselves.
        </p>
      </div>

      {/* 3D canvas — static aspect ratio stage, scroll-progress fans the cards */}
      <div className="relative h-[52vh] min-h-[380px] max-h-[560px]">
        <Canvas
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true }}
          camera={{ position: [0, 0, 4.8], fov: 40 }}
        >
          <Suspense fallback={null}>
            <IngredientsScene progress={progress} activeIndex={active} />
          </Suspense>
        </Canvas>
      </div>

      {/* DOM labels under the scene — each hover emphasizes the matching 3D card */}
      <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-10">
        {INGREDIENTS.map((ing, i) => (
          <motion.div
            key={ing.name}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(-1)}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="p-5 rounded-card"
            style={{
              background: "#fff",
              boxShadow: "0 12px 32px -20px rgb(8 89 70 / 0.25)",
            }}
          >
            <h3 className="font-display text-xl mb-1">{ing.name}</h3>
            <div className="text-xs italic mb-3" style={{ color: "var(--color-brand)" }}>
              {ing.italic}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
              {ing.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
