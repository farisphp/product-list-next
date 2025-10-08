import { ProductDetail } from "@/components/product-detail";
import Link from "next/link";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <nav className="mb-4">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:underline"
        >
          ← Back to products
        </Link>
      </nav>
      <ProductDetail id={Number(params.id)} />
    </main>
  );
}
