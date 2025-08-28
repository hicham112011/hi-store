"use server";

import { getProductRecommendations } from "@/ai/flows/product-recommendations";
import type { Product } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export async function fetchRecommendationsAction(product: Product) {
  try {
    const recommendations = await getProductRecommendations({
      productName: product.name,
      productDescription: product.description,
      productCategory: product.category,
      productPrice: product.price,
    });
    return recommendations;
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    // In a real app, you'd want to handle this more gracefully,
    // maybe by returning an object with an error key.
    return null;
  }
}
