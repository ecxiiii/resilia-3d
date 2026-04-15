import { motion } from "framer-motion";
import { asset } from "@/lib/asset";

export default function Guarantee() {
  return (
    <section
      className="py-[var(--space-section)] relative overflow-hidden"
      style={{ background: "var(--color-brand-deep)", color: "#fff" }}
    >
      <div className="container-x grid lg:grid-cols-[auto_1fr] items-center gap-10">
        <motion.img
          src={asset("assets/guarantee-seal.png")}
          alt="30-day money-back guarantee"
          initial={{ rotate: -8, scale: 0.9, opacity: 0 }}
          whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-48 lg:w-64 mx-auto"
        />
        <div>
          <span className="eyebrow" style={{ color: "var(--color-mint)" }}>
            30 days · Feel the difference
          </span>
          <h2
            className="font-display mt-3 max-w-xl"
            style={{ fontSize: "var(--fs-4xl)" }}
          >
            30-Day Risk-Free Trial
          </h2>
          <p className="mt-4 max-w-xl text-[16px] opacity-85">
            If you don't experience noticeable improvements within 30 days, return your order for a full refund — no questions asked.
          </p>

          <a
            href="#hero"
            className="btn-primary mt-8 inline-flex"
            style={{ background: "#fff", color: "var(--color-brand-deep)" }}
          >
            Try Risk-Free Today
          </a>
        </div>
      </div>
    </section>
  );
}
