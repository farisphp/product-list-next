import { ProductList } from "@/components/product-list";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold text-pretty">Products</h1>
        <p className="text-muted-foreground">
          Browse products, filter by category, and sort by price.
        </p>
      </header>
      <ProductList />
    </main>
  );
}
