import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../components/home/HeroSection";
import CategoriesSection from "../components/home/CategoriesSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import HowItWorks from "../components/home/HowItWorks";
import Newsletter from "../components/home/Newsletter";
import useHomeProducts from "../hooks/useHomeProducts";
import useHomeActions from "../hooks/useHomeActions";
import { getCategories } from "../utils/homeUtils";

export default function Home({
  onShopClick,
  onCategoryClick,
  onProductClick,
  onSubscribe,
}) {
  const navigate = useNavigate();
  const { products, loading, error, refetch } = useHomeProducts();

  const {
    wishlistIds,
    cartLoadingId,
    wishlistLoadingId,
    handleAddToCart,
    handleWishlistClick,
  } = useHomeActions();

  const categories = useMemo(
    () => getCategories(products),
    [products]
  );

  const handleShopClick = () => {
    if (onShopClick) {
      onShopClick();
      return;
    }

    navigate("/shop");
  };

  const handleCategoryClick = (category) => {
    if (onCategoryClick) {
      onCategoryClick(category);
      return;
    }

    const name =
      typeof category === "string" ? category : category?.name;

    if (name) {
      navigate(`/shop?category=${encodeURIComponent(name)}`);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f7f9] dark:bg-[#161c2c]">
      <HeroSection onShopClick={handleShopClick} />

      <CategoriesSection
        categories={categories}
        loading={loading}
        error={error}
        onRetry={refetch}
        onCategoryClick={handleCategoryClick}
      />

      <FeaturedProducts
        products={products}
        loading={loading}
        error={error}
        onRetry={refetch}
        onViewAll={handleShopClick}
        onProductClick={onProductClick}
        onAddToCart={handleAddToCart}
        onWishlistClick={handleWishlistClick}
        wishlistIds={wishlistIds}
        cartLoadingId={cartLoadingId}
        wishlistLoadingId={wishlistLoadingId}
      />

      <HowItWorks />

      <Newsletter onSubscribe={onSubscribe} />
    </main>
  );
}