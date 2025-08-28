'use server';

/**
 * @fileOverview Product recommendation AI agent.
 *
 * - getProductRecommendations - A function that handles the product recommendation process.
 * - GetProductRecommendationsInput - The input type for the getProductRecommendations function.
 * - GetProductRecommendationsOutput - The return type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetProductRecommendationsInputSchema = z.object({
  productName: z.string().describe('The name of the product being viewed.'),
  productDescription: z.string().describe('The description of the product.'),
  productCategory: z.string().describe('The category of the product.'),
  productPrice: z.number().describe('The price of the product.'),
});
export type GetProductRecommendationsInput = z.infer<typeof GetProductRecommendationsInputSchema>;

const GetProductRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      name: z.string().describe('The name of the recommended product.'),
      description: z.string().describe('A brief description of the recommended product.'),
      category: z.string().describe('The category of the recommended product.'),
      price: z.number().describe('The price of the recommended product.'),
      reason: z.string().describe('The reason why this product is recommended.'),
    })
  ).describe('An array of recommended products.'),
});
export type GetProductRecommendationsOutput = z.infer<typeof GetProductRecommendationsOutputSchema>;

export async function getProductRecommendations(input: GetProductRecommendationsInput): Promise<GetProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: GetProductRecommendationsInputSchema},
  output: {schema: GetProductRecommendationsOutputSchema},
  prompt: `You are a helpful AI assistant that provides product recommendations based on the product a user is currently viewing.

  Given the following product information, provide a list of 3 recommended products that are similar or related to the product.
  Explain why each product is recommended.

  Product Name: {{{productName}}}
  Description: {{{productDescription}}}
  Category: {{{productCategory}}}
  Price: {{{productPrice}}}

  Format your response as a JSON object with a 'recommendations' array. Each object in the array should have the following keys:
  - name: The name of the recommended product.
  - description: A brief description of the recommended product.
  - category: The category of the recommended product.
  - price: The price of the recommended product.
  - reason: The reason why this product is recommended.
  `,
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: GetProductRecommendationsInputSchema,
    outputSchema: GetProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
