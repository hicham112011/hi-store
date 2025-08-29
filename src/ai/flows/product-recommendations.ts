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
  prompt: `أنت مساعد ذكاء اصطناعي مفيد يقدم توصيات بالمنتجات بناءً على المنتج الذي يشاهده المستخدم حاليًا.

  بالنظر إلى معلومات المنتج التالية، قدم قائمة من 3 منتجات موصى بها تكون مشابهة أو مرتبطة بالمنتج.
  اشرح سبب التوصية بكل منتج. يجب أن تكون جميع الردود باللغة العربية.

  اسم المنتج: {{{productName}}}
  الوصف: {{{productDescription}}}
  الفئة: {{{productCategory}}}
  السعر: {{{productPrice}}}

  نسق ردك ككائن JSON مع مصفوفة "recommendations". يجب أن يحتوي كل كائن في المصفوفة على المفاتيح التالية:
  - name: اسم المنتج الموصى به.
  - description: وصف موجز للمنتج الموصى به.
  - category: فئة المنتج الموصى به.
  - price: سعر المنتج الموصى به.
  - reason: سبب التوصية بهذا المنتج.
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
