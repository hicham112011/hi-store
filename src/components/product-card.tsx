import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg border-border/60">
        <div className="aspect-[3/4] overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={600}
            height={800}
            className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-105"
            data-ai-hint="product image"
          />
        </div>
        <CardContent className="p-4 bg-card">
          <h3 className="text-lg font-headline font-semibold text-foreground mb-1 truncate">{product.name}</h3>
          <p className="text-base text-muted-foreground font-medium">
            ${product.price.toFixed(2)}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

interface ProductCardProps {
  product: Product;
}
