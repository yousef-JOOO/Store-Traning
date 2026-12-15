
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  getMyWishlist,
  removeFromWishlist,
  clearWishlist,
} from "../api/wishlist.api";

import { addCartItem } from "../api/cart.api";
import ProductsCard from "../Components/ProductsCard";

export default function WishList() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [clearing, setClearing] = useState(false);
  const [addingProductId, setAddingProductId] = useState(null);

  useEffect(() => {
    getMyWishlist()
      .then((res) => {

        setFavorites(res.data.wishlist?.products ?? []);
      })
      .catch((e) => {
        setError(
          e.response?.data?.message ||
          e.message ||
          "Something went wrong"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Remove from wishlist
  const handleRemove = async (id) => {
    const previous = favorites;

    setFavorites((prev) =>
      prev.filter((p) => String(p._id ?? p.id) !== String(id))
    );

    try {
      await removeFromWishlist(id);
      toast.success("Removed from wishlist");
    } catch (e) {
      setFavorites(previous);

      toast.error(
        e.response?.data?.message ||
        "Unable to remove product from wishlist"
      );
    }
  };

  // Clear wishlist
  const handleClearWishlist = async () => {
    const previous = favorites;

    setClearing(true);
    setFavorites([]);

    try {
      await clearWishlist();
      toast.success("Wishlist cleared successfully");
    } catch (e) {
      setFavorites(previous);

      toast.error(
        e.response?.data?.message ||
        "There is an error"
      );
    } finally {
      setClearing(false);
    }
  };

  // Add to cart
const handleAddToCart = async (product) => {

  const productId =
    typeof product === "object"
      ? product._id ?? product.id
      : product;


  if (!productId) {
    toast.error("Product ID is missing");
    return;
  }

  if (addingProductId) return;

  try {
    setAddingProductId(String(productId));

    const response = await addCartItem({
      productId,
      quantity: 1,
    });

    toast.success("Product added to cart");
  } catch (err) {
    toast.error(
      err.response?.data?.message || "Could not add to cart"
    );
  } finally {
    setAddingProductId(null);
  }
};

  if (loading) {
    return <p className="text-center my-6">Loading...</p>;
  }

  if (error) {
    return <p className="text-center">Error message: {error}</p>;
  }

  if (favorites.length === 0) {
    return (
      <p className="text-center my-6 text-2xl">
        Your wishlist is empty
      </p>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h3>WishList ({favorites.length})</h3>

      <button
        className="bg-gray-400 text-white py-2 px-3 rounded-md mx-2 hover:bg-gray-500 hover:cursor-pointer disabled:opacity-50"
        onClick={handleClearWishlist}
        disabled={clearing}
      >
        {clearing ? "Clearing..." : "Clear All"}
      </button>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {favorites.map((fav) => (
          <ProductsCard
            key={fav._id ?? fav.id}
            product={fav}
            onRmove={handleRemove}
            addToCart={handleAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
