
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getProducts } from "../api/products.api";
import { addCartItem } from "../api/cart.api";
import "./ProductsPage.css";

import {
  getMyWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../api/wishlist.api";

const normalizeProduct = (p) => ({
  id: p._id ?? p.id,
  name: p.name ?? p.title ?? "Unnamed product",
  category: p.category?.name ?? p.category ?? "other",
  price: Number(p.price ?? 0),
  oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
  rating: Number(p.rating ?? 0),
  reviews: Number(p.reviewsCount ?? p.numReviews ?? 0),
  stock: Number(p.stock ?? p.quantity ?? 0),
  image:
    p.image?.url ??
    p.imageUrl ??
    p.images?.[0]?.url ??
    p.images?.[0] ??
    p.thumbnail ??
    "",
});

const formatPrice = (n) =>
  "EGP " + n.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });

const Icon = ({ d, size = 18, fill = "none" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const HEART =
  "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z";

const SEARCH =
  "M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z";

const CART =
  "M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20a1 1 0 1 0 0 .01M18 20a1 1 0 1 0 0 .01";

const STAR =
  "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z";

function Stars({ value, count }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={
            i <= Math.round(value)
              ? "star on text-amber-400"
              : "star text-slate-300 dark:text-slate-600"
          }
        >
          <Icon d={STAR} size={15} fill="currentColor" />
        </span>
      ))}
      <span className="stars-count text-slate-500 dark:text-slate-400">
        ({count})
      </span>
    </div>
  );
}

const PRODUCT_IMAGES = [
  "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=85",
];

const getProductImage = (product) => {
  if (typeof product.image === "string" && product.image.trim()) {
    return product.image;
  }

  const text = `${product.name} ${product.category}`.toLowerCase();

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

  const seed = [...String(product.id ?? product.name)].reduce(
    (sum, char) => sum + char.charCodeAt(0),
    0
  );

  return PRODUCT_IMAGES[seed % PRODUCT_IMAGES.length];
};

function ProductCard({ product, liked, onToggleLike, onAddToCart, adding }) {
  const {
    name,
    category,
    price,
    oldPrice,
    rating,
    reviews,
    stock,
  } = product;

  const image = getProductImage(product);
  const outOfStock = stock <= 0;

  const discount =
    oldPrice && oldPrice > price
      ? Math.round(((oldPrice - price) / oldPrice) * 100)
      : 0;

  return (
    <article
      className={`card bg-white dark:bg-[#202a3c] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-400 hover:shadow-xl dark:hover:shadow-black/30 ${
        outOfStock ? "is-out" : ""
      }`}
    >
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

            <button
              type="button"
              className={`like bg-white/90 dark:bg-slate-900/80 text-slate-500 dark:text-slate-300 hover:text-rose-500 ${
                liked ? "liked" : ""
              }`}
              onClick={() => onToggleLike(product.id)}
              aria-label="Add to wishlist"
            >
              <Icon
                d={HEART}
                size={17}
                fill={liked ? "currentColor" : "none"}
              />
            </button>
          </div>
        </div>

        {outOfStock && (
          <span className="stock-ribbon text-rose-600 dark:text-rose-300 bg-rose-100/90 dark:bg-rose-900/50">
            Out of Stock
          </span>
        )}
      </div>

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

        <button
          type="button"
          className="btn-cart bg-teal-700 hover:bg-teal-600 dark:bg-teal-700 dark:hover:bg-teal-600 disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:text-slate-500 dark:disabled:text-slate-400"
          disabled={outOfStock || adding}
          onClick={() => onAddToCart(product)}
        >
          <Icon d={CART} />
          {outOfStock
            ? "Out of Stock"
            : adding
            ? "Adding..."
            : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "all";

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [liked, setLiked] = useState(new Set());
  const [addingProductId, setAddingProductId] = useState(null);

  const setCategory = (value) => {
    const params = new URLSearchParams(searchParams);

    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value.toLowerCase());
    }

    setSearchParams(params);
  };

  // Load products and wishlist
  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);

        const { data: json } = await getProducts();

        const list = Array.isArray(json)
          ? json
          : json.data ?? json.products ?? [];

        if (!cancelled) {
          setProducts(list.map(normalizeProduct));
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ??
              err.message ??
              "Something went wrong"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    async function loadWishlist() {
      try {
        const response = await getMyWishlist();

        const wishlistProducts =
          response.data?.wishlist?.products ?? [];

        const productIds = wishlistProducts
          .map((product) => {
            if (typeof product === "string") return product;

            return (
              product?._id ??
              product?.id ??
              product?.productId
            );
          })
          .filter(Boolean)
          .map(String);

        if (!cancelled) {
          setLiked(new Set(productIds));
        }
      } catch (err) {
        console.error(
          "LOAD WISHLIST ERROR:",
          err.response?.data || err
        );
        
      }
    }

    loadProducts();
    loadWishlist();

    return () => {
      cancelled = true;
    };
  }, []);

  // Add to cart
  async function handleAddToCart(product) {
    if (addingProductId) return;

    try {
      setAddingProductId(String(product.id));

      const response = await addCartItem({
        productId: product.id,
        quantity: 1,
      });

      console.log("ADD TO CART SUCCESS:", response.data);

      toast.success(`${product.name} added to cart`, {
        position: "top-right",
        autoClose: 2500,
      });
    } catch (err) {
      console.error("ADD TO CART ERROR:", {
        status: err.response?.status,
        data: err.response?.data,
        message: err.message,
      });

      toast.error(
        err.response?.data?.message || "Could not add to cart",
        {
          position: "top-right",
          autoClose: 3000,
        }
      );
    } finally {
      setAddingProductId(null);
    }
  }

  // Toggle wishlist
  const toggleLike = async (productId) => {
    const id = String(productId);
    const isLiked = liked.has(id);

    try {
      const response = isLiked
        ? await removeFromWishlist(id)
        : await addToWishlist(id);

      console.log("WISHLIST API SUCCESS:", response.data);

      setLiked((prev) => {
        const next = new Set(prev);

        if (isLiked) {
          next.delete(id);
        } else {
          next.add(id);
        }

        return next;
      });

      toast.success(
        isLiked ? "Removed from wishlist" : "Added to wishlist"
      );
    } catch (err) {
      console.error(
        "WISHLIST API ERROR:",
        err.response?.data || err
      );

      toast.error(
        err.response?.data?.message || "Could not update wishlist"
      );
    }
  };

  const categories = useMemo(
    () => ["all", ...new Set(products.map((p) => p.category))],
    [products]
  );

  const visible = useMemo(() => {
    let list = products.filter((p) => {
      if (
        search &&
        !p.name.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }

      if (
        category !== "all" &&
        p.category.trim().toLowerCase() !== category.trim().toLowerCase()
      ) {
        return false;
      }

      if (minPrice !== "" && p.price < Number(minPrice)) {
        return false;
      }

      if (maxPrice !== "" && p.price > Number(maxPrice)) {
        return false;
      }

      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [products, search, category, minPrice, maxPrice, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("default");
  };

  return (
    <div className="shop bg-slate-100 dark:bg-[#161c2c] text-slate-800 dark:text-slate-100">
      <div className="search bg-white dark:bg-[#202a3c] border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 focus-within:border-teal-500 dark:focus-within:border-teal-400">
        <Icon d={SEARCH} size={20} />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />
      </div>

      <div className="shop-layout">
        <aside className="filters bg-white dark:bg-[#202a3c] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100">
          <section>
            <h4 className="text-slate-800 dark:text-white">Category</h4>

            {categories.map((c) => (
              <label
                key={c}
                className="radio text-slate-700 dark:text-slate-300"
              >
                <input
                  type="radio"
                  name="category"
                  checked={
                    category.trim().toLowerCase() ===
                    c.trim().toLowerCase()
                  }
                  onChange={() => setCategory(c)}
                />

                <span>{c === "all" ? "All" : c}</span>
              </label>
            ))}
          </section>

          <section>
            <h4 className="text-slate-800 dark:text-white">Price Range</h4>

            <div className="price-inputs">
              <input
                type="number"
                min="0"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="bg-slate-50 dark:bg-[#161f30] border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-500 dark:focus:border-teal-400"
              />

              <input
                type="number"
                min="0"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="bg-slate-50 dark:bg-[#161f30] border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-500 dark:focus:border-teal-400"
              />
            </div>
          </section>

          <section>
            <h4 className="text-slate-800 dark:text-white">Sort By</h4>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-50 dark:bg-[#161f30] border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white focus:border-teal-500 dark:focus:border-teal-400"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </section>

          <button
            type="button"
            className="btn-clear border border-teal-600 dark:border-teal-400 text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20"
            onClick={clearFilters}
          >
            Clear All Filters
          </button>
        </aside>

        <main className="results">
          {loading && (
            <p className="state text-slate-500 dark:text-slate-400">
              Loading products...
            </p>
          )}

          {error && (
            <p className="state error text-rose-600 dark:text-rose-400">
              Failed to load products: {error}
            </p>
          )}

          {!loading && !error && visible.length === 0 && (
            <p className="state text-slate-500 dark:text-slate-400">
              No products match your filters.
            </p>
          )}

          <div className="grid">
            {visible.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                liked={liked.has(String(p.id))}
                onToggleLike={toggleLike}
                onAddToCart={handleAddToCart}
                adding={addingProductId === String(p.id)}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
