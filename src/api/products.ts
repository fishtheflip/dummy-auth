import { apiClient } from "./client";

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export const getProducts = async (limit = 12) => {
  const { data } = await apiClient.get<ProductsResponse>(`/products?limit=${limit}`);
  return data;
};
