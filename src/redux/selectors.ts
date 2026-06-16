import { RootState } from "./store";
import { getProductPrice } from "../utils/pricing";

export const selectBagItems = (state: RootState) => state.bag.items;

export const selectBagCount = (state: RootState) =>
  state.bag.items.reduce((total, item) => total + item.quantity, 0);

export const selectBagTotal = (state: RootState) =>
  state.bag.items.reduce(
    (total, item) => total + getProductPrice(item.price) * item.quantity,
    0,
  );

export const selectActiveFilterCount = (state: RootState) => {
  const { categories, priceRange, sizes } = state.catalog;
  let count = categories.length + sizes.length;

  if (priceRange !== "all") {
    count += 1;
  }

  return count;
};
