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
      <h2 className="text-3xl font-headline font-bold mb-6 text-gray-800">قد يعجبك أيضاً</h2>
      
      {loading && (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Skeleton className="h-40 rounded-lg bg-gray-200" />
            <Skeleton className="h-40 rounded-lg bg-gray-200" />
            <Skeleton className="h-40 rounded-lg bg-gray-200" />
         </div>
      )}

      {error && !loading && (
        <Alert variant="destructive">
            <PackageX className="h-4 w-4" />
            <AlertTitle>خطأ</AlertTitle>
            <AlertDescription>
                تعذر تحميل التوصيات في هذا الوقت. يرجى المحاولة مرة أخرى في وقت لاحق.
            </AlertDescription>
        </Alert>
      )}

      {!loading && !error && recs && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recs.recommendations.map((rec) => (
            <Card key={rec.name} className="flex flex-col bg-white hover:shadow-lg transition-shadow rounded-lg border-gray-200/80">
              <CardHeader>
                <CardTitle className="font-headline text-gray-800">{rec.name}</CardTitle>
                <CardDescription className="text-base text-gray-600">{rec.price.toFixed(2)} درهم</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm font-body text-gray-700">{rec.reason}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
