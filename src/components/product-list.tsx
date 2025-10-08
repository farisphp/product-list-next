"use client";

import { useMemo, useState } from "react";
import ProductFilters from "@/components/product-filters";
import { useCategories } from "@/hooks/use-categories";
import { useProducts } from "@/hooks/use-products";
import ProductCard from "./product-card";
import { Button } from "./ui/button";

function normalizeCategories(input: unknown): string[] {
  if (Array.isArray(input)) {
    return input.map((c: any) =>
      typeof c === "string" ? c : c?.slug ?? c?.name ?? String(c)
    );
  }
  return [];
}

const PAGE_SIZE = 18;

export function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const {
    data: categoriesRaw,
    error: categoriesError,
    isLoading: categoriesLoading,
  } = useCategories();
  const categories = useMemo(() => {
    const list = normalizeCategories(categoriesRaw);
    return ["all", ...list];
  }, [categoriesRaw]);

  const {
    data: dataProducts,
    error: productsError,
    isLoading: productsLoading,
    size,
    setSize,
  } = useProducts({
    category: selectedCategory,
    sortBy: "price",
    sortOrder,
    size: PAGE_SIZE,
  });

  const hasError = categoriesError || productsError;

  return (
    <section className="space-y-6">
      <ProductFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        loadingCategories={categoriesLoading}
      />

      {hasError ? (
        <div
          role="alert"
          className="rounded-md border border-border p-4 text-destructive"
        >
          There was a problem loading products. Please try again.
        </div>
      ) : productsLoading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={`skeleton-${i}`}
              className="rounded-lg border border-border p-4"
            >
              <div className="h-40 w-full rounded-md bg-muted" />
              <div className="mt-3 h-5 w-3/4 rounded bg-muted" />
              <div className="mt-2 h-4 w-full rounded bg-muted" />
              <div className="mt-2 h-4 w-2/3 rounded bg-muted" />
              <div className="mt-4 h-5 w-24 rounded bg-muted" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {dataProducts?.map((products, _index) => {
              // `data` is an array of each page's API response.
              return products?.products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ));
            })}
          </div>
          <div className="flex items-center">
            <Button className="mx-auto" onClick={() => setSize(size + 1)}>
              Load more
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
