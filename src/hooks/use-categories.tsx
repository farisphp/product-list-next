import useSWR from "swr";

export function useCategories() {
  return useSWR("https://dummyjson.com/products/categories");
}
