export default function Footer() {
  return (
    <footer
      className="py-16 mt-[var(--space-section)]"
      style={{
        background: "var(--color-canvas)",
        borderTop: "1px solid color-mix(in oklab, var(--color-brand-deep) 12%, transparent)",
      }}
    >
      <div className="container-x grid md:grid-cols-[2fr_1fr_1fr] gap-10">
        <div>
          <div
            className="font-display font-extrabold tracking-wide text-2xl mb-4"
            style={{ color: "var(--color-brand-deep)" }}
          >
            RESILIA
          </div>
          <p className="text-sm max-w-sm" style={{ color: "var(--color-ink-muted)" }}>
            Stay in the know — newsletter, offers, exclusive discounts.
          </p>
          <form className="mt-4 flex gap-2 max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2.5 rounded-pill text-sm"
              style={{
                background: "#fff",
                border: "1px solid color-mix(in oklab, var(--color-brand-deep) 18%, transparent)",
              }}
            />
            <button type="submit" className="btn-primary text-sm py-2.5 px-5">
              Subscribe
            </button>
          </form>
        </div>

        <div>
          <h4 className="eyebrow mb-4" style={{ color: "var(--color-ink)" }}>Support</h4>
          <ul className="space-y-2 text-sm" style={{ color: "var(--color-ink-muted)" }}>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Track Your Order</a></li>
            <li><a href="#">Manage Subscription</a></li>
            <li><a href="#">Shipping & Delivery</a></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4" style={{ color: "var(--color-ink)" }}>Policies</h4>
          <ul className="space-y-2 text-sm" style={{ color: "var(--color-ink-muted)" }}>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Accessibility</a></li>
          </ul>
        </div>
      </div>

      <div
        className="container-x mt-12 pt-6 text-[11px] leading-relaxed"
        style={{ color: "var(--color-ink-faint)", borderTop: "1px solid color-mix(in oklab, var(--color-brand-deep) 8%, transparent)" }}
      >
        <p>
          † These statements have not been evaluated by the Food and Drug Administration. This product is
          not intended to diagnose, treat, cure, or prevent any disease.
        </p>
        <p className="mt-2">© {new Date().getFullYear()} Resilia — All rights reserved.</p>
      </div>
    </footer>
  );
}
