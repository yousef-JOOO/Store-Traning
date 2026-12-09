import { Sparkles } from "lucide-react";

export default function HeroSection({ onShopClick }) {
  const scrollToCategories = () => {
    document.getElementById("home-categories")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-linear-to-br from-[#312e81] via-[#4338ca] to-[#4f46e5] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full px-4 py-20 sm:py-24 lg:py-32">
        <div className="max-w-xl">
          <div className="mb-5 flex items-center gap-2 text-sm font-medium text-indigo-100 sm:text-base">
            <Sparkles size={22} />
            <span>Premium Shopping Experience</span>
          </div>

          <h1 className="mb-8 text-4xl leading-none font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Shop the future,
            <br className="hidden sm:block" />
            {" "}delivered today
          </h1>

          <p className="mb-8 max-w-lg text-base leading-relaxed text-indigo-100 sm:text-lg lg:text-xl">
            Discover premium products at unbeatable prices. Fast delivery,
            easy returns, and exceptional quality.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onShopClick}
              className="cursor-pointer rounded-lg bg-white px-6 py-4 text-base font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              Shop Now
            </button>

            <button
              type="button"
              onClick={scrollToCategories}
              className="cursor-pointer rounded-lg border border-white/30 px-6 py-4 text-base font-medium text-white transition-colors hover:bg-white/10"
            >
              View Categories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}