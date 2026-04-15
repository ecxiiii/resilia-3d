import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = { saleEndsAt: number };

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const hours = Math.floor(diff / 3.6e6);
  const minutes = Math.floor((diff % 3.6e6) / 6e4);
  const seconds = Math.floor((diff % 6e4) / 1000);
  return { hours, minutes, seconds, done: diff === 0 };
}

export default function AnnouncementBar({ saleEndsAt }: Props) {
  const { hours, minutes, seconds } = useCountdown(saleEndsAt);

  return (
    <div
      role="region"
      aria-label="Site promotion"
      className="bg-brand-ink text-white"
      style={{ background: "var(--color-brand-ink)" }}
    >
      <div className="container-x flex items-center justify-center gap-6 py-2 text-[13px] tracking-wide">
        <span className="eyebrow text-mint" style={{ color: "var(--color-mint)" }}>
          Spring Sale
        </span>
        <span className="hidden sm:inline opacity-90">
          Shop now and get up to 70% off
        </span>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${hours}-${minutes}-${seconds}`}
            initial={{ y: 4, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -4, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono tabular-nums font-semibold"
            aria-live="polite"
          >
            {pad(hours)}:{pad(minutes)}:{pad(seconds)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
