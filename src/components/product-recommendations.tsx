"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import type { GetProductRecommendationsOutput } from "@/ai/flows/product-recommendations";
import { fetchRecommendationsAction } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PackageX } from "lucide-react";

export function ProductRecommendations({ product }: { product: Product }) {
  const [recs, setRecs] = useState<GetProductRecommendationsOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getRecs = async () => {
      setLoading(true);
      setError(false);
      const result = await fetchRecommendationsAction(product);
      if (result) {
        setRecs(result);
      } else {
        setError(true);
      }
      setLoading(false);
    };

    getRecs();
  }, [product]);

  return (
    <section>
      <h2 className="text-3xl font-headline font-bold mb-6 text-foreground/90">You might also like</h2>
      
      {loading && (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Skeleton className="h-40 rounded-lg" />
            <Skeleton className="h-40 rounded-lg" />
            <Skeleton className="h-40 rounded-lg" />
         </div>
      )}

      {error && !loading && (
        <Alert variant="destructive">
            <PackageX className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                Could not load recommendations at this time. Please try again later.
            </AlertDescription>
        </Alert>
      )}

      {!loading && !error && recs && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recs.recommendations.map((rec) => (
            <Card key={rec.name} className="flex flex-col bg-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="font-headline">{rec.name}</CardTitle>
                <CardDescription className="text-base text-muted-foreground">${rec.price.toFixed(2)}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm font-body text-foreground/80">{rec.reason}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
