import { motion } from "framer-motion";

const TABS = [
  {
    label: "Daily Immune Defense",
    icon: (
      <path d="M12 3l8 3v6c0 4.5-3.2 8.4-8 9-4.8-.6-8-4.5-8-9V6l8-3z" />
    ),
  },
  {
    label: "Gut Health & Digestion Support",
    icon: (
      <path d="M5 7c2-3 6-3 8 0 1.5 2 1 5-1 6-1.5.7-3 2-3 4h2c0-1 .8-1.7 2-2.5 2.5-1.7 3.5-5 1.5-7.7C12.2 3 6.5 3 4 7" />
    ),
  },
  {
    label: "Boosts Energy & Clarity",
    icon: <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />,
  },
];

export default function BenefitTabs() {
  return (
    <div className="flex flex-col gap-3 h-full justify-center">
      {TABS.map((t, i) => (
        <motion.div
          key={t.label}
          initial={{ x: 16, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.25 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ x: -2 }}
          className="rounded-card px-4 py-5 flex flex-col items-center text-center gap-2.5 cursor-default"
          style={{
            background: "var(--color-mint-soft)",
            border: "1px solid color-mix(in oklab, var(--color-brand-deep) 12%, transparent)",
            minHeight: 132,
          }}
        >
          <span
            className="grid place-items-center w-11 h-11 rounded-full"
            style={{ background: "#fff", color: "var(--color-brand-deep)" }}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              {t.icon}
            </svg>
          </span>
          <span
            className="font-display text-[13px] leading-tight"
            style={{ color: "var(--color-brand-ink)" }}
          >
            {t.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
