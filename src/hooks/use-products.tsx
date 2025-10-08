import useSWR from "swr";
import useSWRInfinite from "swr/infinite";

interface UseProduct {
  category: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  size: number;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  images: string[];
  thumbnail?: string;
  stock?: number;
  category?: string;
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export function useProducts({ category, sortBy, sortOrder, size }: UseProduct) {
  const baseUrl =
    category === "all"
      ? "https://dummyjson.com/products"
      : `https://dummyjson.com/products/category/${encodeURIComponent(
          category
        )}`;

  return useSWRInfinite<ProductsResponse>((pageIndex, previousPageData) => {
    if (previousPageData && !previousPageData.products.length) return null; // reached the end
    const params = new URLSearchParams({
      limit: size.toString(),
      skip: (size * pageIndex).toString(),
      sortBy,
      order: sortOrder,
    });
    const productsUrl = `${baseUrl}?${params.toString()}`;
    return productsUrl; // SWR key
  });
}

export function useProduct(id: number) {
  return useSWR<Product>(`https://dummyjson.com/products/${id}`);
}
