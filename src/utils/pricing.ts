export const getProductPrice = (price: number) => Math.round(price * 85);

export const getOldPrice = (currentPrice: number) =>
  Math.round(currentPrice * 1.8);

export const getDiscount = (currentPrice: number, oldPrice: number) =>
  Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
