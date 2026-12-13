import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { addCartItem } from "../api/cart.api";
import {
  getMyWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../api/wishlist.api";

async function fetchWishlistIds() {
  if (!localStorage.getItem("token")) {
    return {
      ids: [],
      ready: false,
    };
  }

  const response = await getMyWishlist();

  if (!response.data.success) {
    throw new Error("Unable to load wishlist.");
  }

  const products = response.data.wishlist?.products || [];

  return {
    ids: products
      .map((product) =>
        typeof product === "string" ? product : product?._id
      )
      .filter(Boolean),
    ready: true,
  };
}

export default function useHomeActions() {
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartLoadingId, setCartLoadingId] = useState(null);
  const [wishlistLoadingId, setWishlistLoadingId] = useState(null);
  const [wishlistReady, setWishlistReady] = useState(false);
  const [wishlistVersion, setWishlistVersion] = useState(0);

  const cartPending = useRef(false);
  const wishlistPending = useRef(false);

  const loadWishlist = useCallback(() => {
    setWishlistVersion((previous) => previous + 1);
  }, []);

  useEffect(() => {
    let active = true;

    fetchWishlistIds()
      .then(({ ids, ready }) => {
        if (active) {
          setWishlistIds(ids);
          setWishlistReady(ready);
        }
      })
      .catch(() => {
        if (active) {
          setWishlistReady(false);
        }
      });

    return () => {
      active = false;
    };
  }, [wishlistVersion]);

  const handleAddToCart = async (productId) => {
    if (!localStorage.getItem("token")) {
      toast.error("Please log in first.");
      return;
    }

    if (cartPending.current) return;

    cartPending.current = true;
    setCartLoadingId(productId);

    try {
      const response = await addCartItem({
        productId,
        quantity: 1,
      });

      if (!response.data.success) {
        throw new Error("Unable to add product to cart.");
      }

      toast.success("Product added to cart!");

      window.dispatchEvent(new Event("cart-updated"));
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to add product to cart."
      );
    } finally {
      cartPending.current = false;
      setCartLoadingId(null);
    }
  };

  const handleWishlistClick = async (productId) => {
    if (!localStorage.getItem("token")) {
      toast.error("Please log in first.");
      return;
    }

    if (wishlistPending.current) return;

    if (!wishlistReady) {
      toast.error("Unable to load wishlist. Please try again.");
      loadWishlist();
      return;
    }

    wishlistPending.current = true;
    setWishlistLoadingId(productId);

    const isWishlisted = wishlistIds.includes(productId);

    try {
      const response = isWishlisted
        ? await removeFromWishlist(productId)
        : await addToWishlist(productId);

      if (!response.data.success) {
        throw new Error("Unable to update wishlist.");
      }

      setWishlistIds((previous) =>
        isWishlisted
          ? previous.filter((id) => id !== productId)
          : [...new Set([...previous, productId])]
      );

      toast.success(
        isWishlisted
          ? "Removed from wishlist."
          : "Added to wishlist!"
      );

      window.dispatchEvent(new Event("wishlist-updated"));
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update wishlist."
      );

      setWishlistReady(false);
      loadWishlist();
    } finally {
      wishlistPending.current = false;
      setWishlistLoadingId(null);
    }
  };

  return {
    wishlistIds,
    cartLoadingId,
    wishlistLoadingId,
    handleAddToCart,
    handleWishlistClick,
    loadWishlist,
  };
}