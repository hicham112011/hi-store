import { notFound } from "next/navigation";
import Image from "next/image";
import { products } from "@/lib/data";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { ProductRecommendations } from "@/components/product-recommendations";
import Link from "next/link";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }
  
  const whatsappMessage = encodeURIComponent(`Hello! I'm interested in the product: ${product.name}`);
  // Replace with a real phone number
  const whatsappLink = `https://wa.me/1234567890?text=${whatsappMessage}`;


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="md:col-span-1">
            <Carousel className="w-full">
              <CarouselContent>
                {product.images.map((src, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-[3/4] overflow-hidden rounded-lg bg-white shadow-lg border">
                      <Image
                        src={src}
                        alt={`${product.name} - image ${index + 1}`}
                        width={600}
                        height={800}
                        className="object-cover w-full h-full"
                        data-ai-hint="product image"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </Carousel>
          </div>

          <div className="md:col-span-1 flex flex-col">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold font-headline text-foreground">
                {product.name}
              </h1>
              <p className="text-3xl font-light text-foreground/90">
                ${product.price.toFixed(2)}
              </p>
              <div className="text-lg font-body text-foreground/80 leading-relaxed space-y-4">
                <p>{product.description}</p>
              </div>
              <p className="text-sm text-muted-foreground">Category: {product.category}</p>
              <Button asChild size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                <Link href={whatsappLink} target="_blank">
                  <WhatsAppIcon className="w-5 h-5 mr-2 fill-current" />
                  Order on WhatsApp
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="mt-16 lg:mt-24">
            <ProductRecommendations product={product} />
        </div>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
    return products.map((product) => ({
      slug: product.slug,
    }));
}
