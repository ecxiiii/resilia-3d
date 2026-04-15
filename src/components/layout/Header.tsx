import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-40 backdrop-blur-md"
      style={{ background: "color-mix(in oklab, var(--color-canvas) 88%, transparent)" }}
    >
      <div className="container-x flex items-center justify-between py-4">
        <button aria-label="Open menu" className="p-2 -ml-2">
          <span className="block w-5 h-px bg-ink" style={{ background: "var(--color-ink)" }} />
          <span className="block w-5 h-px bg-ink mt-1.5" style={{ background: "var(--color-ink)" }} />
          <span className="block w-5 h-px bg-ink mt-1.5" style={{ background: "var(--color-ink)" }} />
        </button>

        <a
          href="/"
          className="font-display font-extrabold tracking-tight text-[1.5rem]"
          style={{ color: "var(--color-brand-deep)", letterSpacing: "0.04em" }}
        >
          RESILIA
        </a>

        <button
          aria-label="Open cart"
          className="relative px-3 py-2 rounded-pill text-sm font-semibold"
          style={{ color: "var(--color-brand-deep)" }}
        >
          Cart
          <span
            className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold"
            style={{ background: "var(--color-brand-deep)", color: "#fff" }}
          >
            0
          </span>
        </button>
      </div>
    </motion.header>
  );
}
