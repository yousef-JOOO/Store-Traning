
import { Trash2 } from "lucide-react";

const PRODUCT_IMAGES = [
  "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=85",
];

const formatPrice = (n) =>
  "EGP " + Number(n || 0).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });

const getProductImage = (product) => {
  const image =
    product.image?.url ??
    product.imageUrl ??
    product.images?.[0]?.url ??
    product.images?.[0] ??
    product.thumbnail;

  if (typeof image === "string" && image.trim()) {
    return image;
  }

  const text = `${product.name} ${product.category?.name ?? product.category ?? ""}`.toLowerCase();

  if (/laptop|macbook|dell|computer|notebook|pc/.test(text)) {
    return PRODUCT_IMAGES[1];
  }

  if (/phone|iphone|mobile|samsung|smartphone/.test(text)) {
    return PRODUCT_IMAGES[0];
  }

  if (/watch|clock/.test(text)) {
    return PRODUCT_IMAGES[3];
  }

  if (/headphone|audio|earbud/.test(text)) {
    return PRODUCT_IMAGES[4];
  }

  const seed = [...String(product._id ?? product.id ?? product.name)].reduce(
    (sum, char) => sum + char.charCodeAt(0),
    0
  );

  return PRODUCT_IMAGES[seed % PRODUCT_IMAGES.length];
};

function Stars({ value = 0, count = 0 }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={
            i <= Math.round(Number(value))
              ? "star on text-amber-400"
              : "star text-slate-300 dark:text-slate-600"
          }
        >
          ★
        </span>
      ))}

      <span className="stars-count text-slate-500 dark:text-slate-400">
        ({count})
      </span>
    </div>
  );
}

export default function ProductsCard({ product, onRmove, addToCart }) {
  const name = product.name ?? product.title ?? "Unnamed product";
  const category =
    product.category?.name ?? product.category ?? "other";

  const price = Number(product.price ?? 0);
  const oldPrice = Number(
    product.oldPrice ?? product.priceBeforeDiscount ?? 0
  );

  const rating = Number(product.rating ?? 0);
  const reviews = Number(
    product.reviewsCount ?? product.numReviews ?? product.reviews ?? 0
  );

  const stock = Number(product.stock ?? product.quantity ?? 0);
  const outOfStock = stock <= 0;

  const discount =
    oldPrice > price
      ? Math.round(((oldPrice - price) / oldPrice) * 100)
      : 0;

  const image = getProductImage(product);
  const productId = product._id ?? product.id;

  return (
    <article
      className={`card bg-white dark:bg-[#202a3c] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-400 hover:shadow-xl dark:hover:shadow-black/30 ${
        outOfStock ? "is-out" : ""
      }`}
    >
      {/* Image */}
      <div className="card-media bg-gray-100 dark:bg-[#161f30]">
        <img
          className="product-image"
          src={image}
          alt={name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = PRODUCT_IMAGES[0];
          }}
        />

        <div className="card-top">
          <span className="chip text-teal-800 dark:text-teal-200 bg-teal-100/90 dark:bg-teal-900/60">
            {category}
          </span>

          <div className="card-top-right">
            {discount > 0 && (
              <span className="discount text-rose-600 dark:text-rose-300 bg-rose-100/90 dark:bg-rose-900/40">
                -{discount}%
              </span>
            )}

            {onRmove && (
              <button
                type="button"
                className="like bg-white/90 dark:bg-slate-900/80 text-slate-500 dark:text-slate-300 hover:text-rose-500"
                onClick={() => onRmove(productId)}
                aria-label="Remove from wishlist"
                title="Remove from wishlist"
              >
                
              </button>
            )}
          </div>
        </div>

        {outOfStock && (
          <span className="stock-ribbon text-rose-600 dark:text-rose-300 bg-rose-100/90 dark:bg-rose-900/50">
            Out of Stock
          </span>
        )}
      </div>

      {/* Content */}
      <div className="card-body">
        <h3 className="card-title text-slate-800 dark:text-white" title={name}>
          {name}
        </h3>

        <Stars value={rating} count={reviews} />

        <div className="price-row">
          <span className="price text-teal-700 dark:text-teal-400">
            {formatPrice(price)}
          </span>

          {discount > 0 && (
            <span className="old-price text-slate-500 dark:text-slate-400">
              {formatPrice(oldPrice)}
            </span>
          )}
        </div>

        {addToCart && (
          <button
            type="button"
            className="btn-cart bg-teal-700 hover:bg-teal-600 dark:bg-teal-700 dark:hover:bg-teal-600 disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:text-slate-500 dark:disabled:text-slate-400"
            disabled={outOfStock}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        )}
      </div>
    </article>
  );
}
