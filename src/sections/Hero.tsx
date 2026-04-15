import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import HeroPouch from "@/three/HeroPouch";
import PricingTiers from "@/components/commerce/PricingTiers";
import BenefitTabs from "@/components/hero/BenefitTabs";

const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  show: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { delay: 0.08 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative"
      style={{ background: "var(--color-canvas-ivory)" }}
    >
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-10 py-10 lg:py-16">
        {/* Pouch canvas — only the product is 3D */}
        <div className="lg:col-span-5 relative aspect-[4/5] lg:aspect-auto lg:min-h-[600px]">
          <Canvas
            dpr={[1, 1.75]}
            gl={{ antialias: true, alpha: true }}
            camera={{ position: [0, 0, 4.4], fov: 38 }}
            className="absolute inset-0"
          >
            <Suspense fallback={null}>
              <HeroPouch />
            </Suspense>
          </Canvas>
        </div>

        {/* Benefit tabs — DOM cards beside the canvas */}
        <div className="lg:col-span-3">
          <BenefitTabs />
        </div>

        {/* Commerce — DOM, screen-reader & SEO friendly */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <motion.span
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="eyebrow"
          >
            93% of customers report
          </motion.span>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="font-display font-extrabold"
            style={{ fontSize: "clamp(1.75rem, 2.2vw + 1rem, 2.6rem)", lineHeight: 1.1 }}
          >
            Better sleep &amp; recovery within two weeks
          </motion.h1>

          <motion.div
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm"
            style={{ color: "var(--color-ink-muted)" }}
          >
            {[
              "Immune Support",
              "Anti-Inflammatory",
              "Respiratory Relief",
              "Gut Health",
              "Energy Boost",
              "Antiviral Defense",
            ].map((b) => (
              <span key={b} className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="w-1.5 h-1.5 rounded-full flex-none"
                  style={{ background: "var(--color-brand)" }}
                />
                {b}
              </span>
            ))}
          </motion.div>

          <motion.div custom={3} initial="hidden" animate="show" variants={fadeUp}>
            <PricingTiers />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
