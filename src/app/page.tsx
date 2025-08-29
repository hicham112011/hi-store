import { Header } from "@/components/header";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import type { Product } from "@/lib/types";

export default function Home() {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {categories.map((category) => (
            <section key={category} className="mb-16">
              <h2 className="text-4xl font-headline font-bold mb-8 text-center text-foreground">{category}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                {products
                  .filter((p) => p.category === category)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
