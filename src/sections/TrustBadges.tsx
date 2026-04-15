import { motion } from "framer-motion";

const BADGES = [
  { label: "Clinically Backed Formulas", icon: "◎" },
  { label: "Third-Party Tested", icon: "▲" },
  { label: "Clean Formulas", icon: "✦" },
  { label: "Globally Trusted Facilities", icon: "◉" },
];

const PILLS = [
  "Vegan-Friendly",
  "No Artificial Additives",
  "Allergen-Free",
  "No Added Sugar",
  "No Artificial Flavors",
  "Gluten-Free",
];

export default function TrustBadges() {
  return (
    <section className="py-[var(--space-section)]" style={{ background: "var(--color-canvas)" }}>
      <div className="container-x">
        <div className="text-center mb-12">
          <span className="eyebrow">Why Trust Resilia</span>
          <h2 className="font-display mt-3" style={{ fontSize: "var(--fs-3xl)" }}>
            Your Wellness Partner
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {BADGES.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div
                className="w-16 h-16 rounded-full grid place-items-center text-2xl"
                style={{ background: "var(--color-brand-deep)", color: "#fff" }}
              >
                {b.icon}
              </div>
              <span
                className="eyebrow text-[11px] max-w-[140px]"
                style={{ color: "var(--color-ink)" }}
              >
                {b.label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mt-12">
          {PILLS.map((p) => (
            <span
              key={p}
              className="px-4 py-1.5 text-xs rounded-pill border"
              style={{
                borderColor: "color-mix(in oklab, var(--color-brand-deep) 20%, transparent)",
                color: "var(--color-brand-deep)",
                background: "#fff",
              }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
