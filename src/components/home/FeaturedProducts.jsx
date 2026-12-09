import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";

export default function FeaturedProducts({
  products,
  loading,
  error,
  onRetry,
  onViewAll,
  onProductClick,
  onAddToCart,
  onWishlistClick,
  wishlistIds = [],
  cartLoadingId = null,
  wishlistLoadingId = null,
}) {
  return (
    <section className="px-4 py-16 sm:py-20">
      <div className="mb-10 flex items-center justify-between gap-4">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-[#1e293b] md:text-4xl dark:text-[#e2e8f0]">
            Featured Products
          </h2>

          <p className="text-base text-[#64748b] md:text-xl dark:text-[#94a3b8]">
            Handpicked just for you
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="flex shrink-0 cursor-pointer items-center gap-2 text-sm font-medium text-[#4f46e5] transition-colors hover:text-indigo-700 sm:text-base dark:text-indigo-400"
        >
          View All
          <ArrowRight size={18} />
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#222c3b]"
            >
              <div className="aspect-[4/5] animate-pulse bg-slate-200 dark:bg-slate-800" />

              <div className="space-y-4 p-5">
                <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />

                <div className="h-5 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />

                <div className="h-6 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />

                <div className="h-11 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/30">
          <p className="mb-4 text-red-600 dark:text-red-400">
            {error}
          </p>

          <button
            type="button"
            onClick={onRetry}
            className="cursor-pointer rounded-lg bg-[#4f46e5] px-6 py-3 font-medium text-white hover:bg-indigo-700"
          >
            Try Again
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
          No products available at the moment.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              isWishlisted={wishlistIds.includes(product._id)}
              onWishlistClick={onWishlistClick}
              onAddToCart={onAddToCart}
              onProductClick={onProductClick}
              cartLoading={cartLoadingId === product._id}
              wishlistLoading={wishlistLoadingId === product._id}
            />
          ))}
        </div>
      )}
    </section>
  );
}