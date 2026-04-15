import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import JourneyScene from "@/three/JourneyScene";

gsap.registerPlugin(ScrollTrigger);

const WEEKS = [
  {
    label: "Week 1",
    title: "Relief Begins",
    bullets: [
      "Digestion starts to feel lighter",
      "Bloating begins to calm",
      "Breathing feels clearer, especially in the mornings",
    ],
  },
  {
    label: "Week 2",
    title: "Energy Returns",
    bullets: [
      "More stable daily energy",
      "Less brain fog and fatigue",
      "Immune system feels stronger and more responsive",
    ],
  },
  {
    label: "Week 3",
    title: "Gut + Immune Sync",
    bullets: [
      "Improved regularity and gut comfort",
      "Fewer signs of inflammation (skin, joints, sinuses)",
      "You feel more 'in control' of your health",
    ],
  },
  {
    label: "Week 4+",
    title: "Long-Term Balance",
    bullets: [
      "Resilience through seasonal changes",
      "Clearer mind, steady energy, fewer sick days",
      "Lighter, calmer, stronger from the inside out",
    ],
  },
];

export default function Journey() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = pinRef.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.4,
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => st.kill();
  }, []);

  return (
    <section
      id="journey"
      ref={pinRef}
      className="relative"
      style={{ background: "var(--color-canvas-warm)" }}
    >
      {/* Sticky canvas that stays fixed while weeks scroll past */}
      <div className="sticky top-0 h-screen w-full pointer-events-none">
        <Canvas
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true }}
          camera={{ position: [0, 0, 4], fov: 45 }}
          className="absolute inset-0"
        >
          <Suspense fallback={null}>
            <JourneyScene progress={progress} />
          </Suspense>
        </Canvas>

        {/* Section heading overlay — fades in near top */}
        <div className="absolute inset-x-0 top-16 container-x text-center">
          <span className="eyebrow">Your wellness journey</span>
          <h2
            className="font-display mt-3 mx-auto max-w-2xl"
            style={{ fontSize: "var(--fs-4xl)" }}
          >
            Real, lasting results — not quick fixes.
          </h2>
        </div>

        {/* Fixed progress rail on the right */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3 pointer-events-none">
          {WEEKS.map((w, i) => {
            const lit = progress > (i + 0.5) / WEEKS.length;
            return (
              <div key={w.label} className="flex items-center gap-3 transition-opacity">
                <motion.span
                  animate={{
                    scale: lit ? 1.25 : 1,
                    backgroundColor: lit ? "var(--color-brand-deep)" : "var(--color-ink-faint)",
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="block w-2 h-2 rounded-full"
                />
                <span
                  className="eyebrow text-[10px]"
                  style={{
                    color: lit ? "var(--color-brand-deep)" : "var(--color-ink-faint)",
                  }}
                >
                  {w.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll content — each week takes roughly one viewport of scroll distance */}
      <div className="relative -mt-[100vh]">
        {WEEKS.map((w, i) => (
          <div
            key={w.label}
            className="min-h-screen flex items-center"
            aria-label={`${w.label}: ${w.title}`}
          >
            <div className="container-x grid lg:grid-cols-2 gap-8 w-full">
              <div className={i % 2 === 0 ? "lg:col-start-1" : "lg:col-start-2"}>
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="p-8 rounded-card"
                  style={{
                    background: "color-mix(in oklab, var(--color-canvas-ivory) 85%, transparent)",
                    backdropFilter: "blur(6px)",
                    boxShadow: "0 20px 60px -30px rgb(8 89 70 / 0.35)",
                  }}
                >
                  <span className="eyebrow">{w.label}</span>
                  <h3
                    className="font-display mt-2"
                    style={{ fontSize: "var(--fs-3xl)" }}
                  >
                    {w.title}
                  </h3>
                  <ul className="mt-5 space-y-2 text-[15px]">
                    {w.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-[7px] block w-1.5 h-1.5 rounded-full flex-none"
                          style={{ background: "var(--color-brand-deep)" }}
                        />
                        <span style={{ color: "var(--color-ink)" }}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
