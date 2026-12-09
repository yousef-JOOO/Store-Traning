export function getCategories(products) {
  const categories = new Map();

  products.forEach((product) => {
    const category = product.category?.trim();

    if (!category) return;

    categories.set(category, (categories.get(category) || 0) + 1);
  });

  return Array.from(categories, ([name, count]) => ({
    name,
    count,
  }));
}

export function formatCategoryName(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function formatPrice(price) {
  return `EGP ${Number(price).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
}

export function getDiscountPercentage(price, discountPrice) {
  if (discountPrice == null || price <= 0 || discountPrice >= price) {
    return 0;
  }

  return Math.round(((price - discountPrice) / price) * 100);
}