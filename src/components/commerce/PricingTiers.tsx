import { useState } from "react";
import { motion, LayoutGroup } from "framer-motion";
import clsx from "clsx";

type Tier = {
  id: string;
  label: string;
  units: number;
  price: number;
  compareAt: number;
  ribbon?: "popular" | "shipping";
  savingsLabel: string;
};

const TIERS: Tier[] = [
  { id: "single", label: "Buy One", units: 1, price: 29.99, compareAt: 59.99, savingsLabel: "Save 50%" },
  { id: "bogo", label: "Buy 2, Get 1 FREE", units: 3, price: 59.99, compareAt: 179.97, ribbon: "popular", savingsLabel: "Save 67%" },
  { id: "triple", label: "Buy 3, Get 2 FREE", units: 5, price: 89.99, compareAt: 299.95, ribbon: "shipping", savingsLabel: "Save 70%" },
];

export default function PricingTiers() {
  const [selected, setSelected] = useState<string>("bogo");

  return (
    <LayoutGroup>
      <div className="flex flex-col gap-3">
        {TIERS.map((tier) => {
          const active = tier.id === selected;
          return (
            <button
              key={tier.id}
              onClick={() => setSelected(tier.id)}
              aria-pressed={active}
              className={clsx(
                "relative text-left rounded-card px-5 py-4 transition-all",
                "border-2 flex items-center gap-4"
              )}
              style={{
                borderColor: active ? "var(--color-brand-deep)" : "transparent",
                background: active ? "var(--color-mint-soft)" : "#fff",
                boxShadow: active ? "var(--tw-shadow, 0 8px 24px -12px rgb(8 89 70 / 0.25))" : "none",
              }}
            >
              <motion.span
                layout
                className="flex-none w-5 h-5 rounded-full border-2 grid place-items-center"
                style={{ borderColor: active ? "var(--color-brand-deep)" : "var(--color-ink-faint)" }}
              >
                {active && (
                  <motion.span
                    layoutId="tier-dot"
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: "var(--color-brand-deep)" }}
                  />
                )}
              </motion.span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[15px]">{tier.label}</span>
                  {tier.ribbon === "popular" && (
                    <span
                      className="eyebrow px-2 py-0.5 rounded-pill text-[10px]"
                      style={{ background: "var(--color-brand-deep)", color: "#fff" }}
                    >
                      Most Popular
                    </span>
                  )}
                  {tier.ribbon === "shipping" && (
                    <span
                      className="eyebrow px-2 py-0.5 rounded-pill text-[10px]"
                      style={{ background: "var(--color-badge)", color: "var(--color-brand-ink)" }}
                    >
                      Free Shipping
                    </span>
                  )}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--color-ink-muted)" }}>
                  You {tier.savingsLabel.toLowerCase()}
                </div>
              </div>

              <div className="text-right">
                <div className="font-semibold">${tier.price.toFixed(2)}</div>
                <div className="text-xs line-through" style={{ color: "var(--color-ink-faint)" }}>
                  ${tier.compareAt.toFixed(2)}
                </div>
              </div>
            </button>
          );
        })}

        <motion.button
          whileTap={{ scale: 0.98 }}
          className="btn-primary mt-2 w-full justify-center text-base"
        >
          Add to Cart · ${TIERS.find((t) => t.id === selected)!.price.toFixed(2)}
        </motion.button>

        <p className="text-center text-xs" style={{ color: "var(--color-ink-muted)" }}>
          30-Day Money-Back Guarantee · Free shipping on orders over $60
        </p>
      </div>
    </LayoutGroup>
  );
}
