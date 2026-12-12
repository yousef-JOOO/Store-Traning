export const hasDiscount = (p) =>
p.discountPrice != null && p.discountPrice < p.price;

export const getFinalPrice = (p) => (hasDiscount(p) ? p.discountPrice : p.price);

export const getDiscountPercent = (p) =>
hasDiscount(p) ? Math.round((1 - p.discountPrice / p.price) * 100) : 0;

export const getMainImage = (p) => p.images?.[0]?.url ?? "/placeholder.png";

export const isInStock = (p) => p.isActive && p.stock > 0;