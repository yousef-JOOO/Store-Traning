import { useState } from "react";
import { Heart, ShoppingCart, Star, ImageOff } from "lucide-react";
import {
  formatPrice,
  getDiscountPercentage,
} from "../../utils/homeUtils";

export default function ProductCard({
  product,
  isWishlisted = false,
  onWishlistClick,
  onAddToCart,
  onProductClick,
  cartLoading = false,
  wishlistLoading = false,
}) {
  const [imageError, setImageError] = useState(false);

  const outOfStock = product.stock <= 0;

  const discount = getDiscountPercentage(
    product.price,
    product.discountPrice
  );

  const currentPrice =
    discount > 0 ? product.discountPrice : product.price;

  const image = product.images?.[0]?.url;
  const rating = Number(product.averageRating) || 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#dbe3ee] bg-white transition-all duration-300 hover:shadow-lg dark:border-[#334155] dark:bg-[#222c3b]">
      <div className="relative aspect-[4/5] overflow-hidden bg-linear-to-br from-[#f5f7f9] to-[#edf2f7] dark:from-[#1e293b] dark:to-[#161c2c]">
        <button
          type="button"
          onClick={() => onProductClick?.(product._id)}
          className="absolute inset-0 flex cursor-pointer items-center justify-center p-6"
          aria-label={`View ${product.name}`}
        >
          {image && !imageError ? (
            <img
              src={image}
              alt={product.name}
              loading="lazy"
              onError={() => setImageError(true)}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <ImageOff size={48} className="text-slate-400" />
          )}
        </button>

        <span className="pointer-events-none absolute top-4 left-4 max-w-[45%] truncate rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700 sm:text-sm dark:bg-indigo-500/15 dark:text-indigo-400">
          {product.category}
        </span>

        {discount > 0 && (
          <span className="pointer-events-none absolute top-4 right-15 rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-600 sm:text-sm dark:bg-red-500/15 dark:text-red-400">
            -{discount}%
          </span>
        )}

        {outOfStock && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-600 dark:bg-red-950/70 dark:text-red-400">
              Out of Stock
            </span>
          </div>
        )}

        <button
          type="button"
          disabled={wishlistLoading || !onWishlistClick}
          onClick={() => onWishlistClick?.(product._id)}
          aria-label={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-500 transition-colors hover:text-red-500 disabled:cursor-not-allowed dark:bg-[#222c3b] dark:text-slate-400"
        >
          <Heart
            size={19}
            className={
              isWishlisted
                ? "fill-red-500 text-red-500"
                : ""
            }
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <button
          type="button"
          onClick={() => onProductClick?.(product._id)}
          className="mb-2 cursor-pointer truncate text-left text-base font-medium text-[#1e293b] hover:text-indigo-600 dark:text-[#e2e8f0]"
        >
          {product.name}
        </button>

        <div
          className="mb-4 flex items-center gap-1"
          aria-label={`${rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              size={18}
              className={
                index < Math.round(rating)
                  ? "fill-amber-400 text-amber-400"
                  : "fill-slate-300 text-slate-300 dark:fill-slate-600 dark:text-slate-600"
              }
            />
          ))}

          <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">
            ({product.numReviews || 0})
          </span>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xl font-bold text-[#4f46e5] dark:text-indigo-400">
            {formatPrice(currentPrice)}
          </span>

          {discount > 0 && (
            <span className="text-sm text-slate-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={outOfStock || cartLoading || !onAddToCart}
          onClick={() => onAddToCart?.(product._id)}
          className={`mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-base font-medium transition-colors ${
            outOfStock
              ? "cursor-not-allowed bg-[#edf2f7] text-slate-400 dark:bg-[#334155]"
              : "bg-[#4f46e5] text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
          }`}
        >
          <ShoppingCart size={19} />

          {outOfStock
            ? "Out of Stock"
            : cartLoading
              ? "Adding..."
              : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}