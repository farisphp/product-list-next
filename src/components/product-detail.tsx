"use client";

import { useProduct } from "@/hooks/use-products";
import { Badge } from "./ui/badge";
import { ImageCarousel } from "./image-carousel";
import { Spinner } from "./ui/spinner";
import { ProductNotFound } from "./product-not-found";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n
  );

export function ProductDetail({ id }: { id: number }) {
  const {
    data: product,
    error: productError,
    isLoading: productLoading,
  } = useProduct(id);

  const inStock = (product?.stock ?? 0) > 0;
  const images = product?.images?.length
    ? product.images
    : product?.thumbnail
    ? [product.thumbnail]
    : [];

  if (productLoading) return <Spinner />;

  if (!product || productError) {
    return <ProductNotFound />;
  }
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div>
        <ImageCarousel images={images} title={product.title} />
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-pretty">{product.title}</h1>
        <div className="flex items-center gap-3">
          <p className="text-xl font-medium">{formatCurrency(product.price)}</p>
          <Badge
            className={
              inStock
                ? "bg-secondary text-secondary-foreground"
                : "bg-destructive text-destructive-foreground"
            }
          >
            {inStock ? "In stock" : "Out of stock"}
          </Badge>
        </div>
        {product.category ? (
          <p className="text-sm text-muted-foreground">
            Category: {product.category}
          </p>
        ) : null}
        <p className="leading-relaxed">{product.description}</p>
      </div>
    </div>
  );
}
