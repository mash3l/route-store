import { Link } from "react-router-dom";

// ---------------------------------------------------------------------------
// Premium hero — text-only
//
// No product photo, no showcase — just a confident editorial statement.
// Distinctiveness comes from typography, spacing and micro-details, not
// from imagery.
// ---------------------------------------------------------------------------
export default function Hero() {
  return (
    <section className="relative bg-[#F5F4EB] pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Faint texture / vignette so the cream field doesn't feel flat */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, rgba(234,88,12,0.08), transparent 42%), radial-gradient(circle at 80% 15%, rgba(20,19,16,0.05), transparent 45%)",
        }}
      />

      {/* Oversized ghost numeral — a quiet signature detail, not a photo */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none select-none absolute -top-6 md:-top-10 right-0 md:right-10 text-[9rem] sm:text-[13rem] md:text-[16rem] leading-none font-semibold text-[#141310]/[0.04]"
      >
        01
      </span>

      <div className="container relative mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center animate-hero-rise">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="h-px w-8 bg-orange-600/60" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-700">
              New arrivals every week
            </span>
            <span className="h-px w-8 bg-orange-600/60" />
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-[#141310] leading-[1.05] tracking-tight">
            Everything you need,
            <br />
            <span className="italic text-orange-700">at a fair price.</span>
          </h1>

          <p className="mt-6 text-gray-600 text-base md:text-lg max-w-lg mx-auto">
            Shop top products across fashion, electronics and more —
            delivered fast, right to your door.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/products"
              className="group relative inline-flex items-center justify-center gap-2 bg-[#141310] text-white px-9 py-3.5 rounded-full font-semibold overflow-hidden transition-colors duration-300 hover:bg-orange-600"
            >
              <span>Shop Now</span>
              <i className="fa-solid fa-arrow-right text-sm transition-transform duration-300 group-hover:translate-x-1"></i>
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center justify-center gap-2 border border-gray-900/15 text-gray-800 px-9 py-3.5 rounded-full font-semibold hover:border-orange-500 hover:text-orange-600 transition-colors text-center"
            >
              Browse Collections
            </Link>
          </div>

          {/* Trust bar */}
          <div className="mt-12 flex items-center justify-center gap-6 sm:gap-10 flex-wrap">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-money-bill-wave text-orange-600"></i>
              <span className="text-xs font-medium text-gray-700">Cash on Delivery</span>
            </div>
            <span className="h-8 w-px bg-gray-900/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-truck-fast text-orange-600"></i>
              <span className="text-xs font-medium text-gray-700">Fast Delivery</span>
            </div>
            <span className="h-8 w-px bg-gray-900/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-rotate-left text-orange-600"></i>
              <span className="text-xs font-medium text-gray-700">Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}