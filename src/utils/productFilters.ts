import { Product } from "../types/product";
import { PriceRange, SortOption } from "../redux/catalogSlice";
import { getProductPrice } from "./pricing";

export function filterProducts(
  products: Product[],
  categories: string[],
  priceRange: PriceRange,
): Product[] {
  let filtered = [...products];

  if (categories.length > 0) {
    filtered = filtered.filter((product) =>
      categories.includes(product.category),
    );
  }

  if (priceRange !== "all") {
    filtered = filtered.filter((product) => {
      const price = getProductPrice(product.price);

      switch (priceRange) {
        case "under500":
          return price < 500;
        case "500-1500":
          return price >= 500 && price <= 1500;
        case "1500-3000":
          return price > 1500 && price <= 3000;
        case "above3000":
          return price > 3000;
        default:
          return true;
      }
    });
  }

  return filtered;
}

export function sortProducts(
  products: Product[],
  sortBy: SortOption,
): Product[] {
  const sorted = [...products];

  switch (sortBy) {
    case "price_asc":
      return sorted.sort(
        (a, b) => getProductPrice(a.price) - getProductPrice(b.price),
      );
    case "price_desc":
      return sorted.sort(
        (a, b) => getProductPrice(b.price) - getProductPrice(a.price),
      );
    case "rating":
      return sorted.sort((a, b) => b.rating.rate - a.rating.rate);
    case "newest":
      return sorted.sort((a, b) => b.id - a.id);
    case "recommended":
    default:
      return sorted.sort((a, b) => b.rating.count - a.rating.count);
  }
}
