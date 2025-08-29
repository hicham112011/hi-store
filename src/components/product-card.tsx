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
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 rounded-lg border-gray-200/80">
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
        <CardContent className="p-4 bg-white">
          <h3 className="text-lg font-headline font-semibold text-gray-800 mb-1 truncate">{product.name}</h3>
          <p className="text-base text-gray-600 font-medium">
            {product.price.toFixed(2)} درهم
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

interface ProductCardProps {
  product: Product;
}
