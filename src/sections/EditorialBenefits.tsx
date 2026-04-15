import { motion } from "framer-motion";
import { asset } from "@/lib/asset";

const ROWS = [
  {
    tag: "Immunity",
    title: "Strengthen your body",
    body:
      "Oregano oil is packed with carvacrol, a powerful compound shown to fight off bacteria and viruses — supporting your immune system every single day.",
    image: asset("assets/benefit-immune.webp"),
  },
  {
    tag: "Inflammation",
    title: "Soothe it at the source",
    body:
      "Black seed oil helps calm inflammation, restore gut balance, and reduce bloating — so you feel lighter, more regular, and at ease.",
    image: asset("assets/benefit-inflammation.webp"),
  },
  {
    tag: "Digestion",
    title: "Gut health without bloat",
    body:
      "Oregano and black seed oils contain antioxidants that help reduce chronic inflammation, promoting long-term joint, gut, and immune health.",
    image: asset("assets/benefit-digestion.webp"),
  },
  {
    tag: "Clarity",
    title: "Feel focused, not foggy",
    body:
      "By supporting gut and immune balance, Resilia helps you feel sharper and more energized — without relying on caffeine or stimulants.",
    image: asset("assets/benefit-clarity.webp"),
  },
];

export default function EditorialBenefits() {
  return (
    <section className="py-[var(--space-section)]" style={{ background: "var(--color-canvas-ivory)" }}>
      <div className="container-x">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="eyebrow">Proven benefits</span>
          <h2 className="font-display mt-3" style={{ fontSize: "var(--fs-4xl)" }}>
            Real, measurable results — backed by science.
          </h2>
          <p className="mt-4 text-[15px]" style={{ color: "var(--color-ink-muted)" }}>
            Your body deserves more than empty claims. Resilia delivers using ingredients with decades of clinical research.
          </p>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {ROWS.map((row, i) => {
            const flip = i % 2 === 1;
            return (
              <motion.div
                key={row.tag}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`grid items-center gap-10 lg:gap-16 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <div className="relative aspect-[4/5] rounded-card overflow-hidden">
                  <img
                    src={row.image}
                    alt={row.tag}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="max-w-lg">
                  <span className="eyebrow">{row.tag}</span>
                  <h3
                    className="font-display mt-3"
                    style={{ fontSize: "var(--fs-3xl)" }}
                  >
                    {row.title}
                  </h3>
                  <p className="mt-5 text-[16px] leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                    {row.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
