import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
import type { Product } from "@/hooks/use-products";
import Link from "next/link";
const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n
  );

export default function ProductCard({ product }: { product: Product }) {
  const image = product.thumbnail || product.images?.[0];
  return (
    <Link
      href={`/products/${product.id}`}
      className="group focus:outline-none focus:ring-2 focus:ring-ring/50 rounded-lg"
    >
      <Card className="h-full transition-shadow group-hover:shadow-md p-0">
        <CardHeader className="p-0">
          <div className="relative block aspect-square w-full overflow-hidden rounded-t-lg bg-muted">
            {image ? (
              <Image
                src={image || "/placeholder.svg"}
                alt={product.title}
                className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]"
                fill
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                No image
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="line-clamp-1 text-pretty">
            {product.title}
          </CardTitle>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {product.description}
          </p>
          <p className="mt-3 font-medium">{formatCurrency(product.price)}</p>
          <span className="sr-only">View {product.title} details</span>
        </CardContent>
      </Card>
    </Link>
  );
}
