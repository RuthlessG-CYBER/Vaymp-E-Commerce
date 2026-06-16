import axios from "axios";
import { Product } from "../types/product";

const BASE_URL = process.env.EXPO_PUBLIC_ENV_URL;

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await axios.get(`${BASE_URL}/products`);

  return response.data;
};
