import type { Product } from './TProduct';

export type ProductsResponse = {
  products: Product[];
  totalPages: number;
};
