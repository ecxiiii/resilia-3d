import { motion } from "framer-motion";

const QUOTES = [
  { text: "Haven't been sick in months!", by: "Hailey A." },
  { text: "Helped my digestion more than probiotics", by: "Dana H." },
  { text: "A clean product that actually works", by: "Mike M." },
  { text: "My go-to during flu season", by: "Nelson A." },
  { text: "Subtle at first, but game-changing over time", by: "Jordan K." },
];

export default function TestimonialMarquee() {
  // Duplicate quotes so the track can loop seamlessly at -50% translation.
  const track = [...QUOTES, ...QUOTES];

  return (
    <div
      aria-label="Customer testimonials"
      className="relative py-3 overflow-hidden"
      style={{
        background: "var(--color-canvas-warm)",
        borderBottom: "1px solid color-mix(in oklab, var(--color-brand-deep) 10%, transparent)",
      }}
    >
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 38, ease: "linear", repeat: Infinity }}
      >
        {track.map((q, i) => (
          <span
            key={i}
            className="eyebrow text-[12px] flex items-center gap-3"
            style={{ color: "var(--color-brand-deep)" }}
          >
            <span className="font-display italic text-[15px] tracking-normal normal-case">
              "{q.text}"
            </span>
            <span aria-hidden>·</span>
            <span>{q.by}</span>
            <span aria-hidden className="opacity-40">|</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
